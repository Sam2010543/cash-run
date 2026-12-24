"""Synthesises the voice lines, lays them on a timeline and mixes voice + sound design.

Usage: python3 make_audio.py episodes/<name>.py
Writes build/<name>/timeline.json and build/<name>/audio.wav
"""
import importlib.util, json, os, re, subprocess, sys, wave
import numpy as np

ROOT = os.path.dirname(os.path.abspath(__file__))
SR = 44100

VOICES = {
    # name: (piper model, length scale, ffmpeg filter chain)
    "narrator": ("en_US-ryan-high", 0.95, "acompressor=threshold=-18dB:ratio=3,volume=1.6"),
    "intercom": ("en_US-lessac-medium", 1.0,
                 "highpass=f=450,lowpass=f=2800,acrusher=bits=9:mix=0.35:mode=log,volume=2.2"),
    "man": ("en_US-lessac-medium", 1.0, "aecho=0.8:0.6:90:0.35,volume=1.5"),
    "creep": ("en_US-ryan-high", 1.3,
              "asetrate=22050*0.74,aresample=44100,atempo=1.08,aecho=0.8:0.7:70|140:0.45|0.25,volume=2.0"),
    "desk": ("en_US-amy-medium", 0.95, "highpass=f=200,volume=1.5"),
}


def load_wav(path):
    w = wave.open(path)
    a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    if w.getnchannels() == 2:
        a = a.reshape(-1, 2).mean(axis=1)
    return a


def synth(text, voice, out):
    model, ls, flt = VOICES[voice]
    raw = out + ".raw.wav"
    subprocess.run([sys.executable, "-m", "piper", "-m", f"{ROOT}/voices/{model}.onnx",
                    "--length-scale", str(ls), "-f", raw],
                   input=text.encode(), check=True, capture_output=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af",
                    flt + ",silenceremove=start_periods=1:start_threshold=-45dB",
                    "-ar", str(SR), "-ac", "1", out], check=True)
    os.remove(raw)
    a = load_wav(out)
    # trim trailing silence
    idx = np.nonzero(np.abs(a) > 0.01)[0]
    return a[: idx[-1] + int(0.08 * SR)] if len(idx) else a


_wm = None
def word_times(a, n_words):
    """Real word start times from the synthesised audio (None if the count does not match)."""
    global _wm
    try:
        from faster_whisper import WhisperModel
        import numpy as np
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
        plain = re.sub(r"[*]", "", w)
        if len(cur) == 3 or plain[-1] in ".,!?:" or sum(len(x) for x in cur) > 13:
            groups.append(cur); cur = []
    if cur:
        groups.append(cur)
    def weight(g):
        s = 0
        for w in g:
            p = re.sub(r"[*]", "", w)
            s += len(p) + 2 + (5 if p[-1] in ".!?" else 3 if p[-1] in ",:" else 0)
        return s
    total = sum(weight(g) for g in groups)
    if wt:
        out, k = [], 0
        for gi, g in enumerate(groups):
            s = start if gi == 0 else start + wt[k] - 0.04
            k += len(g)
            e = end if gi == len(groups) - 1 else start + wt[k] - 0.04
            out.append({"start": round(s, 3), "end": round(e, 3),
                        "words": [{"t": w.replace("*", ""), "hl": w.startswith("*")} for w in g]})
        return out
    out, t = [], start
    for g in groups:
        d = (end - start) * weight(g) / total
        out.append({"start": round(t, 3), "end": round(t + d, 3),
                    "words": [{"t": w.replace("*", ""), "hl": w.startswith("*")} for w in g]})
        t += d
    return out


# ---------- sound design (all synthesised, no external samples) ----------
def env(n, attack, decay):
    t = np.arange(n) / SR
    return np.minimum(t / attack, 1) * np.exp(-t / decay)

def thump(strength=1.0):
    n = int(1.2 * SR); t = np.arange(n) / SR
    f = 70 * np.exp(-t * 6) + 38
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.004, 0.25)
    s += np.random.randn(n) * env(n, 0.002, 0.04) * 0.5
    return s * strength

def crackle(dur=0.7):
    n = int(dur * SR)
    s = np.random.randn(n) * (np.random.rand(n) > 0.93) * 0.9
    s += np.random.randn(n) * 0.08
    return s * np.linspace(1, 0.2, n)

def ding():
    n = int(1.4 * SR); t = np.arange(n) / SR
    return (np.sin(2*np.pi*1318*t) + 0.5*np.sin(2*np.pi*1976*t)) * env(n, 0.003, 0.4) * 0.35

def buzz(dur=0.5):
    n = int(dur * SR); t = np.arange(n) / SR
    return np.sign(np.sin(2*np.pi*150*t)) * 0.12 * (np.sin(2*np.pi*14*t) > -0.3)

def hum(dur):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sin(2*np.pi*(48 + 10*t/dur)*t) * 0.3 + np.random.randn(n) * 0.03
    return s * np.minimum(np.minimum(t/0.4, 1), np.minimum((dur-t)/0.4, 1))

def riser(dur=2.0):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 200 * (2 ** (t / dur * 2))
    return (np.sin(2*np.pi*np.cumsum(f)/SR) * 0.15 + np.random.randn(n) * 0.06) * (t/dur) ** 2

def beep():
    n = int(0.12 * SR); t = np.arange(n) / SR
    return np.sin(2*np.pi*880*t) * env(n, 0.002, 0.05) * 0.3

def scrape(dur=1.2):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.random.randn(n)
    s = np.convolve(s, np.ones(30)/30, mode="same") * 3
    return s * (0.5 + 0.5*np.sin(2*np.pi*9*t)) * np.minimum(t/0.1, 1) * np.minimum((dur-t)/0.2, 1) * 0.5

def drone(dur):
    n = int(dur * SR); t = np.arange(n) / SR
    s = (np.sin(2*np.pi*55*t) + np.sin(2*np.pi*55.7*t) + 0.5*np.sin(2*np.pi*82.4*t)
         + 0.3*np.sin(2*np.pi*110.3*t) * (0.5 + 0.5*np.sin(2*np.pi*0.13*t)))
    noise = np.cumsum(np.random.randn(n)); noise -= np.convolve(noise, np.ones(2000)/2000, "same")
    s = s * 0.05 + noise / (np.abs(noise).max() + 1e-9) * 0.03
    return s * np.minimum(t / 2, 1) * np.minimum((dur - t) / 1.5, 1)

def heartbeat(dur, bpm_from=70, bpm_to=120):
    out = np.zeros(int(dur * SR)); t = 0.0
    while t < dur - 1:
        for off, g in ((0, 1.0), (0.16, 0.7)):
            b = thump(0.22 * g)[: int(0.35 * SR)]
            i = int((t + off) * SR); out[i:i+len(b)] += b[: len(out) - i]
        t += 60 / (bpm_from + (bpm_to - bpm_from) * t / dur)
    return out

SFX = {"thump": thump, "crackle": crackle, "ding": ding, "buzz": buzz, "beep": beep,
       "riser": riser, "scrape": scrape}


def main(path):
    name = os.path.splitext(os.path.basename(path))[0]
    spec = importlib.util.spec_from_file_location("ep", path); ep = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(ep)
    out_dir = f"{ROOT}/build/{name}"; os.makedirs(out_dir + "/lines", exist_ok=True)
    np.random.seed(7)

    t = 0.4
    lines, placed, sfx = [], [], []
    aligned = 0
    for i, L in enumerate(ep.LINES):
        t += L.get("pre", 0.0)
        for s in L.get("sfx", []):               # (name, offset from line start, gain)
            sfx.append((s[0], t + s[1], s[2] if len(s) > 2 else 1.0))
        wt = None
        if L.get("text"):
            a = synth(re.sub(r"[*]", "", L.get("say", L["text"])), L["voice"], f"{out_dir}/lines/{i:02d}.wav")
            dur = len(a) / SR
            placed.append((t, a))
            if not L.get("say"):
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
            sfx.append(("hum", start, dur))
        t = hold_to
    total = t + 0.3

    mix = np.zeros(int(total * SR) + SR)
    def add(a, at, g=1.0):
        i = int(at * SR); a = a[: len(mix) - i]; mix[i:i+len(a)] += a * g
    for at, a in placed:
        add(a, at)
    for nm, at, g in sfx:
        add(hum(g) if nm == "hum" else SFX[nm](), at, 1.0 if nm == "hum" else g)
    add(drone(total), 0)
    hb = getattr(ep, "HEARTBEAT_FROM_LINE", None)
    if hb is not None:
        add(heartbeat(total - lines[hb]["start"]), lines[hb]["start"])
    mix = mix[: int(total * SR)]
    mix = np.tanh(mix * 1.1) * 0.95
    w = wave.open(f"{out_dir}/audio.wav", "w"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes()); w.close()

    json.dump({"duration": round(total, 3), "lines": lines, "meta": getattr(ep, "META", {})},
              open(f"{out_dir}/timeline.json", "w"), indent=1)
    print(f"{name}: {total:.1f}s, {len(lines)} lines, {aligned} word-aligned")


if __name__ == "__main__":
    main(sys.argv[1])
