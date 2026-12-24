# DON'T ANSWER THE RADIO - voices and sound for the whole series
META = {"title": "DON'T ANSWER THE RADIO", "clock": "3:12 AM"}
MUSIC = "lullaby"
DRONE_ROOT = 49.0
# walkie-talkie colour: narrow band, crushed, a little flutter and a short slap echo
RADIO = ("highpass=f=520,lowpass=f=2700,acrusher=bits=8:mix=0.38:mode=log,tremolo=f=37:d=0.25,"
         "acompressor=threshold=-22dB:ratio=6,aecho=0.8:0.5:22|160:0.22|0.12,volume=2.6")
# the copy: the same radio colour, but pitched a touch too low and too slow - almost right
COPY = "asetrate=24000*0.93,aresample=44100,atempo=1.03," + RADIO
VOICES = {
    "narrator":  {"voice": "bm_george", "speed": 0.98, "fx": "narrator"},
    "sam":       {"voice": "am_liam", "speed": 1.02, "fx": "room"},
    "nora":      {"voice": "af_sky", "speed": 0.95, "fx": "whisper"},
    "copy_sam":  {"voice": "am_liam", "speed": 0.9, "fx": COPY},
    "copy_nora": {"voice": "af_sky", "speed": 0.86, "fx": COPY},
}
