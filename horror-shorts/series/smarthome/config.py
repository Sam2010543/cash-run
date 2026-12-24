# GOODNIGHT, HOLLY - voices and sound for the whole series
META = {"title": "GOODNIGHT, HOLLY", "clock": "9:41 PM"}
MUSIC = "pluck"
DRONE_ROOT = 61.7
VOICES = {
    "narrator": {"voice": "am_fenrir", "speed": 1.02, "fx": "bass=g=6:f=110,treble=g=2:f=6500,acompressor=threshold=-22dB:ratio=3.5:attack=5:release=120,"
                       "aecho=0.9:0.35:23|41:0.12|0.08,volume=3.6,alimiter=limit=0.85:level=disabled"},
    # Holly: sweet, slightly synthetic smart speaker
    "holly":    {"voice": "af_heart", "speed": 0.98, "fx": "afftfilt=real='hypot(re,im)*sin(0)':imag='hypot(re,im)*cos(0)':win_size=512:overlap=0.75,"
                       "bass=g=3:f=150,treble=g=2:f=7000,aecho=0.8:0.5:12:0.3,volume=5.6,alimiter=limit=0.85:level=disabled"},
    # Guest: low, slow toy whisper with a wobble
    "guest":    {"voice": "bm_lewis", "speed": 0.82,
                 "fx": "asetrate=24000*0.86,aresample=44100,atempo=1.1,highpass=f=140,treble=g=3:f=4500,"
                       "tremolo=f=6:d=0.4,aecho=0.8:0.8:85|170:0.4|0.25,volume=1.9,alimiter=limit=0.85:level=disabled"},
    "zoe":      {"voice": "af_sky", "speed": 0.9,
                 "fx": "asetrate=24000*1.2,aresample=44100,atempo=0.9,aecho=0.8:0.4:25:0.15,volume=3.6,alimiter=limit=0.85:level=disabled"},
}
