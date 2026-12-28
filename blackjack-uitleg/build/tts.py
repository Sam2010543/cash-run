"""Spreekt script.json in met Piper en schrijft timing.js + de audiotrack.
Gebruik: python3 build/tts.py <stem.onnx> <werkmap>"""
import json, re, sys, wave, os, subprocess
from piper import PiperVoice, SynthesisConfig
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
voice, work = PiperVoice.load(sys.argv[1]), sys.argv[2]
os.makedirs(work, exist_ok=True)
SAY = {"blackjack":"blekdjek","dealer":"dieler","push":"poesj","stand":"stend",
       "double down":"dubbel daun","insurance":"insjoerens","casino's":"kasinoos","casino":"kasino"}
NUM = {"eenentwintig":"21","zesentwintig":"26","vierentwintig":"24","zeventien":"17","zestien":"16",
       "dertien":"13","achttien":"18","vijftien euro":"€15","tien euro":"€10","elf punten":"11 punten",
       "drie tegen twee":"3 tegen 2","zes tegen vijf":"6 tegen 5","twee tegen één":"2 tegen 1"}
def rep(t, m):
    for k, v in m.items():
        t = re.sub(r'(?<!\w)'+re.escape(k)+r'(?!\w)', v, t, flags=re.I)
    return t
GAP, LEAD, TAIL = 0.35, 0.6, 0.9
t, scenes, parts = 0.0, [], []
def silence(d):
    global t
    if d > 0: parts.append(('sil', d)); t += d
for sc in json.load(open(os.path.join(here, 'script.json'))):
    s = {"id": sc["id"], "start": t, "cues": [], "subs": []}
    silence(LEAD)
    for i, text in enumerate(sc["segs"]):
        p = os.path.join(work, f'{sc["id"]}_{i}.wav')
        with wave.open(p, 'wb') as w: voice.synthesize_wav(rep(text, SAY), w, syn_config=SynthesisConfig(length_scale=0.87))
        with wave.open(p) as w: d = w.getnframes() / w.getframerate(); rate = w.getframerate()
        s["cues"].append(round(t, 3)); s["subs"].append({"t0": round(t, 3), "t1": round(t + d, 3), "text": rep(text, NUM)})
        parts.append(('wav', p)); t += d
        silence(GAP if i < len(sc["segs"]) - 1 else TAIL)
    s["end"] = round(t, 3); s["start"] = round(s["start"], 3); scenes.append(s)
json.dump({"total": round(t, 3), "scenes": scenes}, open(os.path.join(work, 'timing.json'), 'w'))
open(os.path.join(here, 'timing.js'), 'w').write('window.TIMING=' + json.dumps({"total": round(t, 3), "scenes": scenes}, ensure_ascii=False) + ';\n')
out = wave.open(os.path.join(work, 'audio.wav'), 'wb'); out.setnchannels(1); out.setsampwidth(2); out.setframerate(rate)
for kind, v in parts:
    if kind == 'sil': out.writeframes(b'\0\0' * int(round(v * rate)))
    else:
        with wave.open(v) as w: out.writeframes(w.readframes(w.getnframes()))
out.close(); print('totaal', round(t, 1), 's')
