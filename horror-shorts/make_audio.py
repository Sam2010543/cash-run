"""Voice + sound design for one episode.

Usage: python3 make_audio.py <series> <episode>      e.g.  python3 make_audio.py elevator p1
Reads  series/<series>/config.py  (VOICES, optional MUSIC)  and  series/<series>/<episode>.py  (META, LINES)
Writes build/<series>_<episode>/timeline.json and audio.wav (stereo, 44.1 kHz)

Episode line fields:
  voice, text      spoken line; *word* marks a highlighted subtitle word
  say              optional different text for the voice (numbers, names the voice mispronounces)
  scene, p         scene name + params for the visuals
  pre, post        extra silence before / after (seconds; post defaults to 0.28)
  sfx              [(name, offset_from_line_start, gain, pan)]  pan -1..1 optional
  hum              True -> machine hum under the whole line
  hold             for lines without text: how long the scene stays
"""
import importlib.util, json, os, re, subprocess, sys, wave
import numpy as np

ROOT = os.path.dirname(os.path.abspath(__file__))
SR = 44100

# ---- voice colour presets (ffmpeg filter chains). A voice's "fx" may be a preset name or a raw chain.
FX = {
    # warm close narrator: low-end body, gentle compression, a hint of room
    "narrator": "bass=g=5:f=110,treble=g=1.5:f=6000,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,"
                "aecho=0.9:0.35:23|41:0.12|0.08,volume=1.5",
    "deep": "asetrate=24000*0.90,aresample=44100,atempo=1.07,bass=g=7:f=100,"
            "acompressor=threshold=-20dB:ratio=3,aecho=0.9:0.4:31|57:0.14|0.09,volume=1.6",
    "room": "bass=g=3:f=120,aecho=0.8:0.55:60|110:0.22|0.12,volume=1.4",
    "hall": "bass=g=3:f=120,aecho=0.8:0.7:120|230|340:0.3|0.2|0.1,volume=1.4",
    "intercom": "highpass=f=420,lowpass=f=3000,acrusher=bits=9:mix=0.3:mode=log,aecho=0.8:0.4:18:0.2,volume=2.2",
    "phone": "highpass=f=320,lowpass=f=3400,acompressor=threshold=-18dB:ratio=4,volume=1.9",
    "monster": "asetrate=24000*0.72,aresample=44100,atempo=1.12,bass=g=8:f=90,"
               "aecho=0.8:0.75:70|140|260:0.45|0.3|0.15,volume=2.0",
    "whisper": "highpass=f=180,treble=g=4:f=5000,aecho=0.8:0.8:90|180:0.4|0.25,volume=2.2",
    "robot": "afftfilt=real='hypot(re,im)*sin(0)':imag='hypot(re,im)*cos(0)':win_size=512:overlap=0.75,"
             "bass=g=3:f=150,aecho=0.8:0.5:12:0.3,volume=2.4",
}

_kokoro = None
def tts(text, voice, speed):
    global _kokoro
    if _kokoro is None:
        from kokoro_onnx import Kokoro
        _kokoro = Kokoro(f"{ROOT}/voices/kokoro-v1.0.onnx", f"{ROOT}/voices/voices-v1.0.bin")
    a, sr = _kokoro.create(text, voice=voice, speed=speed, lang="en-gb" if voice[0] == "b" else "en-us")
    return a.astype(np.float32), sr


def write_wav(path, a, sr):
    a = np.atleast_2d(a.T).T if a.ndim == 2 else a
    w = wave.open(path, "w"); w.setnchannels(1 if a.ndim == 1 else 2); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()

def load_wav(path):
    w = wave.open(path)
    a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    return a.reshape(-1, 2).mean(axis=1) if w.getnchannels() == 2 else a


def synth(text, v, out):
    a, sr = tts(text, v["voice"], v.get("speed", 1.0))
    raw = out + ".raw.wav"; write_wav(raw, a, sr)
    fx = FX.get(v.get("fx", "narrator"), v.get("fx", "narrator"))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af", fx, "-ar", str(SR), "-ac", "1", out], check=True)
    os.remove(raw)
    a = load_wav(out)
    idx = np.nonzero(np.abs(a) > 0.012)[0]
    if not len(idx):
        return a
    return a[max(0, idx[0] - int(0.02 * SR)): idx[-1] + int(0.25 * SR)]   # keep the reverb tail


_wm = None
def word_times(a, n_words):
    """Word start times measured on the synthesised audio (None if the word count does not match)."""
    global _wm
    try:
        from faster_whisper import WhisperModel
        _wm = _wm or WhisperModel("small", device="cpu", compute_type="int8")
        idx = np.round(np.arange(0, len(a), SR / 16000)).astype(int); idx = idx[idx < len(a)]
        segs, _ = _wm.transcribe(a[idx].astype("float32"), language="en", word_timestamps=True)
        ws = [w for s in segs for w in s.words]
        return [w.start for w in ws] if len(ws) == n_words else None
    except Exception:
        return None


def chunks(text, start, end, wt=None):
    """Split a line in 1-3 word subtitle chunks (word times from the audio, else proportional)."""
    words = text.split()
    groups, cur = [], []
    for w in words:
        cur.append(w)
        plain = w.replace("*", "")
        if len(cur) == 3 or plain[-1] in ".,!?:" or sum(len(x) for x in cur) > 13:
            groups.append(cur); cur = []
    if cur:
        groups.append(cur)
    mk = lambda g: [{"t": w.replace("*", ""), "hl": w.startswith("*")} for w in g]
    if wt:
        out, k = [], 0
        for gi, g in enumerate(groups):
            s = start if gi == 0 else start + wt[k] - 0.04
            k += len(g)
            e = end if gi == len(groups) - 1 else start + wt[k] - 0.04
            out.append({"start": round(s, 3), "end": round(e, 3), "words": mk(g)})
        return out
    def weight(g):
        s = 0
        for w in g:
            p = w.replace("*", "")
            s += len(p) + 2 + (5 if p[-1] in ".!?" else 3 if p[-1] in ",:" else 0)
        return s
    total = sum(weight(g) for g in groups)
    out, t = [], start
    for g in groups:
        d = (end - start) * weight(g) / total
        out.append({"start": round(t, 3), "end": round(t + d, 3), "words": mk(g)}); t += d
    return out


# ---------- sound design: everything is synthesised here, no samples ----------
def env(n, attack, decay):
    t = np.arange(n) / SR
    return np.minimum(t / attack, 1) * np.exp(-t / decay)

def lowpass(x, k):
    return np.convolve(x, np.ones(k) / k, mode="same")

def thump():
    n = int(1.4 * SR); t = np.arange(n) / SR
    f = 80 * np.exp(-t * 7) + 36
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.004, 0.28)
    return s + lowpass(np.random.randn(n), 8) * env(n, 0.002, 0.05) * 0.8

def knock():
    n = int(0.9 * SR); out = np.zeros(n)
    for at in (0, 0.22, 0.44):
        m = int(0.2 * SR); t = np.arange(m) / SR
        k = (np.sin(2*np.pi*190*t) + 0.6*np.sin(2*np.pi*410*t)) * env(m, 0.002, 0.03)
        out[int(at*SR):int(at*SR)+m] += k
    return out * 0.8

def crackle(dur=0.7):
    n = int(dur * SR)
    s = np.random.randn(n) * (np.random.rand(n) > 0.94) * 0.9 + np.random.randn(n) * 0.06
    return s * np.linspace(1, 0.2, n)

def static(dur=1.2):
    n = int(dur * SR); t = np.arange(n) / SR
    return np.random.randn(n) * 0.18 * (0.6 + 0.4 * np.sin(2*np.pi*7*t)) * np.minimum(t/0.05, 1) * np.minimum((dur-t)/0.2, 1)

def ding():
    n = int(1.6 * SR); t = np.arange(n) / SR
    return (np.sin(2*np.pi*1318*t) + 0.5*np.sin(2*np.pi*1976*t) + 0.2*np.sin(2*np.pi*2637*t)) * env(n, 0.003, 0.45) * 0.3

def chime():
    n = int(1.2 * SR); out = np.zeros(n)
    for i, f in enumerate((784, 988, 1175)):
        m = int(0.8 * SR); t = np.arange(m) / SR
        out[int(i*0.11*SR):int(i*0.11*SR)+m] += np.sin(2*np.pi*f*t) * env(m, 0.004, 0.25) * 0.25
    return out

def buzz(dur=0.55):
    n = int(dur * SR); t = np.arange(n) / SR
    return lowpass(np.sign(np.sin(2*np.pi*150*t)), 6) * 0.16 * (np.sin(2*np.pi*13*t) > -0.3)

def beep():
    n = int(0.12 * SR); t = np.arange(n) / SR
    return np.sin(2*np.pi*880*t) * env(n, 0.002, 0.05) * 0.3

def alarm(dur=1.6):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 700 + 250 * (np.sin(2*np.pi*2.5*t) > 0)
    return np.sin(2*np.pi*np.cumsum(f)/SR) * 0.2 * np.minimum((dur-t)/0.1, 1)

def riser(dur=2.2):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 180 * (2 ** (t / dur * 2.2))
    return (np.sin(2*np.pi*np.cumsum(f)/SR) * 0.14 + lowpass(np.random.randn(n), 4) * 0.1) * (t/dur) ** 2

def sting():
    n = int(1.8 * SR); t = np.arange(n) / SR
    s = sum(np.sin(2*np.pi*f*t) for f in (73.4, 77.8, 110, 155.6, 311.1)) / 5
    return s * env(n, 0.01, 0.6) * 0.9 + lowpass(np.random.randn(n), 3) * env(n, 0.002, 0.08) * 0.5

def scrape(dur=1.3):
    n = int(dur * SR); t = np.arange(n) / SR
    s = lowpass(np.random.randn(n), 30) * 3
    return s * (0.5 + 0.5*np.sin(2*np.pi*9*t)) * np.minimum(t/0.1, 1) * np.minimum((dur-t)/0.2, 1) * 0.5

def creak(dur=1.2):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 300 + 180 * np.sin(2*np.pi*0.7*t) + 30 * np.sin(2*np.pi*23*t)
    return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * 0.07 * np.minimum(t/0.1, 1) * np.minimum((dur-t)/0.3, 1)

def whoosh(dur=0.7):
    n = int(dur * SR); t = np.arange(n) / SR
    k = lowpass(np.random.randn(n), 12)
    return k * np.sin(np.pi * t / dur) ** 2 * 1.2

def steps(dur=1.6, rate=3.2):
    n = int(dur * SR); out = np.zeros(n); at = 0.0
    while at < dur - 0.2:
        m = int(0.15 * SR); t = np.arange(m) / SR
        out[int(at*SR):int(at*SR)+m] += (np.sin(2*np.pi*95*t) + lowpass(np.random.randn(m), 10)) * env(m, 0.002, 0.03) * 0.5
        at += 1 / rate
    return out

def glitch(dur=0.5):
    n = int(dur * SR); t = np.arange(n) / SR
    f = np.repeat(np.random.choice([220, 440, 880, 1760, 110], int(dur * 30) + 1), SR // 30)[:n]
    return np.sign(np.sin(2*np.pi*f*t)) * 0.15

def hum(dur):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sin(2*np.pi*(48 + 10*t/dur)*t) * 0.3 + np.sin(2*np.pi*(96 + 20*t/dur)*t) * 0.1 + np.random.randn(n) * 0.02
    return s * np.minimum(np.minimum(t/0.4, 1), np.minimum((dur-t)/0.4, 1))

def drone(dur, root=55.0):
    n = int(dur * SR); t = np.arange(n) / SR
    s = (np.sin(2*np.pi*root*t) + np.sin(2*np.pi*root*1.013*t) + 0.5*np.sin(2*np.pi*root*1.498*t)
         + 0.3*np.sin(2*np.pi*root*2.005*t) * (0.5 + 0.5*np.sin(2*np.pi*0.13*t)))
    noise = lowpass(np.random.randn(n), 400)
    s = s * 0.045 + noise / (np.abs(noise).max() + 1e-9) * 0.05
    return s * np.minimum(t / 2, 1) * np.minimum((dur - t) / 1.5, 1)

def heartbeat(dur, bpm_from=70, bpm_to=120):
    out = np.zeros(int(dur * SR)); t = 0.0
    while t < dur - 1:
        for off, g in ((0, 1.0), (0.16, 0.7)):
            b = thump()[: int(0.35 * SR)] * 0.2 * g
            i = int((t + off) * SR); out[i:i+len(b)] += b[: len(out) - i]
        t += 60 / (bpm_from + (bpm_to - bpm_from) * t / dur)
    return out

# little looping melodies: playful but off. notes are semitones above A3 (None = rest)
MELODIES = {
    "musicbox": ([0, 3, 7, 12, 11, 7, 3, None, 0, 3, 8, 12, 10, 8, 3, None], 0.42, "bell"),
    "lullaby": ([7, None, 3, 7, None, 3, 7, 10, 8, None, 5, 8, None, 5, 2, None], 0.5, "bell"),
    "pluck": ([0, None, 0, 6, None, 5, None, 0, None, 0, 6, None, 8, 5, None, None], 0.36, "pluck"),
    "organ": ([0, None, None, 1, None, None, 0, None, -2, None, None, 1, None, None, 0, None], 0.6, "organ"),
}
def music(dur, name):
    notes, step, tone = MELODIES[name]
    out = np.zeros(int(dur * SR)); i = 0; at = 1.0
    while at < dur - 2:
        s = notes[i % len(notes)]; i += 1
        if s is not None:
            f = 220 * 2 ** (s / 12) * (2 if tone == "bell" else 1)
            m = int(1.6 * SR); t = np.arange(m) / SR
            if tone == "bell":
                n = (np.sin(2*np.pi*f*t) + 0.4*np.sin(2*np.pi*f*2.76*t) * np.exp(-t*6)) * env(m, 0.003, 0.35)
            elif tone == "pluck":
                n = (np.sin(2*np.pi*f*t) + 0.5*np.sin(2*np.pi*f*2*t) + 0.25*np.sin(2*np.pi*f*3*t)) * env(m, 0.002, 0.18)
            else:
                n = (np.sin(2*np.pi*f*t) + 0.5*np.sin(2*np.pi*f*2*t) + 0.3*np.sin(2*np.pi*f*1.5*t)) * env(m, 0.08, 0.5)
            j = int(at * SR); n = n[: len(out) - j]; out[j:j+len(n)] += n * 0.09
        at += step
    return out

SFX = {"thump": thump, "knock": knock, "crackle": crackle, "static": static, "ding": ding, "chime": chime,
       "buzz": buzz, "beep": beep, "alarm": alarm, "riser": riser, "sting": sting, "scrape": scrape,
       "creak": creak, "whoosh": whoosh, "steps": steps, "glitch": glitch}


def reverb(x, seconds=1.6, mix=0.22):
    """Cheap room: convolve with decaying noise (FFT)."""
    n = int(seconds * SR); t = np.arange(n) / SR
    ir = np.random.randn(n) * np.exp(-t * 4.5); ir[: int(0.012 * SR)] = 0
    ir /= np.sqrt((ir ** 2).sum())
    size = 1 << int(np.ceil(np.log2(len(x) + n)))
    wet = np.fft.irfft(np.fft.rfft(x, size) * np.fft.rfft(ir, size), size)[: len(x)]
    return x + wet * mix


def main(series, episode):
    sdir = f"{ROOT}/series/{series}"
    def load(path, name):
        spec = importlib.util.spec_from_file_location(name, path); m = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(m); return m
    cfg = load(f"{sdir}/config.py", "cfg"); ep = load(f"{sdir}/{episode}.py", "ep")
    out_dir = f"{ROOT}/build/{series}_{episode}"; os.makedirs(out_dir + "/lines", exist_ok=True)
    np.random.seed(7)

    t = 0.4
    lines, voice_at, sfx, aligned = [], [], [], 0
    for i, L in enumerate(ep.LINES):
        t += L.get("pre", 0.0)
        for s in L.get("sfx", []):
            sfx.append((s[0], t + s[1], s[2] if len(s) > 2 else 1.0, s[3] if len(s) > 3 else 0.0))
        wt = None
        if L.get("text"):
            a = synth(L.get("say", L["text"]).replace("*", ""), cfg.VOICES[L["voice"]], f"{out_dir}/lines/{i:02d}.wav")
            dur = max(0.2, len(a) / SR - 0.22)
            voice_at.append((t, a))
            wt = word_times(a, len(L["text"].split()))
            aligned += wt is not None
        else:
            dur = L["hold"]
        start, end = t, t + dur
        hold_to = end + L.get("post", 0.28)
        lines.append({"start": round(start, 3), "end": round(hold_to, 3), "voice": L.get("voice", ""),
                      "scene": L["scene"], "p": L.get("p", {}),
                      "chunks": chunks(L["text"], start, end, wt) if L.get("text") else []})
        if L.get("hum"):
            sfx.append(("hum", start, dur, 0.0))
        t = hold_to
    total = t + 0.3
    N = int(total * SR) + 3 * SR

    def place(buf, a, at, g=1.0):
        i = max(0, int(at * SR)); a = a[: len(buf) - i]; buf[i:i+len(a)] += a * g

    voice = np.zeros(N)
    for at, a in voice_at:
        place(voice, a, at)
    fxL, fxR = np.zeros(N), np.zeros(N)
    for nm, at, g, pan in sfx:
        a = hum(g) if nm == "hum" else SFX[nm]() * g
        place(fxL, a, at, np.sqrt((1 - pan) / 2) * 1.4); place(fxR, a, at, np.sqrt((1 + pan) / 2) * 1.4)
    bed = drone(total, getattr(cfg, "DRONE_ROOT", 55.0))
    hb = getattr(ep, "HEARTBEAT_FROM_LINE", None)
    if hb is not None:
        place(bed, heartbeat(total - lines[hb]["start"]), lines[hb]["start"])
    mus = getattr(cfg, "MUSIC", None)
    if mus:
        place(bed, reverb(music(total, mus), 2.0, 0.5), 0)
    # duck everything under the voice a little
    duck = 1 - 0.45 * np.minimum(1, lowpass(np.abs(voice), 4000) * 12)
    L_ = reverb(fxL, 1.6, 0.25); R_ = reverb(fxR[::-1], 1.6, 0.25)[::-1] if False else reverb(fxR, 1.7, 0.25)
    bedN = np.zeros(N); bedN[: len(bed)] = bed[: N]
    wide = np.roll(bedN, int(0.011 * SR))
    left = voice + (L_ + bedN) * duck
    right = voice + (R_ + wide) * duck
    mix = np.stack([left, right], axis=1)[: int(total * SR)]
    mix = np.tanh(mix * 1.15) * 0.95
    write_wav(f"{out_dir}/audio.wav", mix, SR)

    meta = dict(getattr(cfg, "META", {})); meta.update(getattr(ep, "META", {}))
    json.dump({"duration": round(total, 3), "series": series, "lines": lines, "meta": meta},
              open(f"{out_dir}/timeline.json", "w"), indent=1)
    print(f"{series}_{episode}: {total:.1f}s, {len(lines)} lines, {aligned} word-aligned")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
