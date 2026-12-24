# THE LAST BUS - voices and sound for the whole series
META = {"title": "THE LAST BUS", "clock": "1:07 AM"}
MUSIC = "pluck"
DRONE_ROOT = 49.0
VOICES = {
    "narrator": {"voice": "af_heart", "speed": 1.0, "fx": "narrator"},
    # cheerful old bus driver, always the same warm tone
    "driver":   {"voice": "bm_george", "speed": 0.95, "fx": "room"},
    # recorded stop announcements, thin speaker sound
    "announce": {"voice": "bf_emma", "speed": 0.9, "fx": "intercom"},
    # the same announcer once the bus starts talking to you
    "bus":      {"voice": "bf_emma", "speed": 0.78,
                 "fx": "asetrate=24000*0.86,aresample=44100,atempo=1.1,highpass=f=300,lowpass=f=3200,"
                       "acrusher=bits=8:mix=0.4:mode=log,aecho=0.8:0.6:40|90:0.35|0.2,volume=2.3"},
    "mom":      {"voice": "af_bella", "speed": 1.05, "fx": "phone"},
}
