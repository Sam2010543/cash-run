# THE LAST BUS - part 2
META = {"part": 2, "timer": {"label": "END OF LINE", "from_line": 0, "to_line": 22, "from": 480, "to": 240}}
HEARTBEAT_FROM_LINE = 13
N, D, A, B, M = "narrator", "driver", "announce", "bus", "mom"
STARE = {"turn": True, "dark": True}
CHAT1 = {"title": "Mom", "bars": 1, "msgs": [{"me": True, "text": ["On the 13 bus.", "It won't stop!!"], "at": 1.2}]}
CHAT2 = {"title": "Mom", "bars": 1, "buzz": True, "msgs": [
    {"me": True, "text": ["On the 13 bus.", "It won't stop!!"]},
    {"text": ["Honey, there is", "no 13."], "at": 0.1},
    {"text": ["That line was", "cancelled in 1999."], "at": 1.8}]}
NICE = {"lines": ["NICE TRY", "LEO :)"], "col": "red", "type": True}
TAKE = {"lines": ["TAKE IT, LEO", "THEN YOU", "MAY GET OFF"], "col": "red", "type": True}

LINES = [
    dict(voice=N, scene="aisle", p=STARE, hum=True,
         text="You're on a night bus that skipped your stop. The sign knows your *name*."),
    dict(voice=N, scene="aisle", p=STARE, sfx=[("sting", 0.3, 0.5)],
         text="And every passenger is *staring* at you."),
    dict(voice=N, scene="button", p={"press": True}, sfx=[("buzz", 0.8, 0.9, -0.2)],
         text="You hit the stop button *again*."),
    dict(voice=N, scene="sign", p=NICE, sfx=[("glitch", 0.1, 0.6), ("beep", 1.2, 0.5)], post=0.4,
         text="The sign answers. Nice *try*."),
    dict(voice=N, scene="aisle", p={"turn": "back"}, sfx=[("creak", 0.25, 0.8, -0.3), ("thump", 0.5, 0.6, 0.3)], hum=True,
         text="Then every head snaps forward again. Like nothing *happened*."),
    dict(voice=N, scene="choice", p={"a": "TEXT MOM", "b": "SEARCH THE BUS", "top": "phone", "bottom": "oldmap"},
         text="Think, Leo. Text your mom, or *search* the bus?"),
    dict(voice=N, scene="chat", p=CHAT1, sfx=[("beep", 1.2, 0.8)],
         text="You text your mom. I'm on the thirteen. It won't *stop*."),
    dict(voice=M, scene="chat", p=CHAT2, sfx=[("buzz", -0.1, 1)], pre=0.2,
         text="Honey, there is no thirteen. That line was cancelled in *1999*.",
         say="Honey, there is no thirteen. That line was cancelled in nineteen ninety nine."),
    dict(voice=N, scene="leo", p={"ex": "shock"},
         text="Cancelled. Before you were even *born*."),
    dict(voice=N, scene="oldmap", sfx=[("creak", 0.3, 0.4, -0.4)],
         text="Behind the driver hangs a yellow map. Night route thirteen. *1999*.",
         say="Behind the driver hangs a yellow map. Night route thirteen. Nineteen ninety nine."),
    dict(voice=N, scene="oldmap", p={"cross": 3, "anim": True}, sfx=[("knock", 0.3, 0.5), ("knock", 1.4, 0.5), ("knock", 2.5, 0.5)],
         text="Starlight Cinema. Pixel Palace. Ferry Hall. Every stop is a place that's *gone*."),
    dict(voice=N, scene="leo", p={"ex": "think", "q": True},
         text="This bus isn't lost. It's still driving its *last night*."),
    dict(voice=N, scene="driver", hum=True,
         text="You tap the driver's shoulder. Please. Let me *off*."),
    dict(voice=D, scene="driver", p={"talk": True, "glow": True}, pre=0.25, post=0.4,
         text="Mind the step, madam! Lovely night."),
    dict(voice=N, scene="driver", p={"dark": True}, sfx=[("sting", 0.1, 0.4)],
         text="He isn't talking to you. He's talking to somebody from *1999*.",
         say="He isn't talking to you. He's talking to somebody from nineteen ninety nine."),
    dict(voice=N, scene="ticket", p={"stage": "print"}, sfx=[("static", 0.3, 0.5, 0.3), ("scrape", 0.4, 0.5, 0.3), ("ding", 1.7, 0.6, 0.3)],
         text="Then the ticket machine wakes up. And prints. All by *itself*."),
    dict(voice=N, scene="ticket", p={"stage": "out"},
         text="One way. Seat thirteen. Your *name*."),
    dict(voice=B, scene="sign", p=TAKE, sfx=[("crackle", 0.0, 0.4), ("glitch", 0.4, 0.4)], pre=0.3, post=0.4,
         text="Take your ticket, Leo. Then you may get off."),
    dict(voice=N, scene="stub", p={"old": True, "lines": ["ONE WAY", "1999", "SEAT 4"]},
         text="You look around. Every passenger is holding a ticket. *1999*.",
         say="You look around. Every passenger is holding a ticket. Nineteen ninety nine."),
    dict(voice=N, scene="stub", p={"lines": ["ONE WAY", "2016", "SEAT 12"], "phone": True, "cuff": "#1f8a86", "leg": "#2a3a5a", "leg2": "#1f2c48"}, sfx=[("sting", 1.6, 0.5)],
         text="Except the kid in the hoodie. His says *2016*. And he's holding a smartphone.",
         say="Except the kid in the hoodie. His says twenty sixteen. And he's holding a smartphone."),
    dict(voice=N, scene="aisle", p={"seat13": True, "dark": True}, sfx=[("riser", 0.5, 0.8)],
         text="He took the ticket. He never got off. And seat thirteen is still *empty*."),
    dict(voice=N, scene="rule", p={"n": 2, "bg": "ticket", "bgp": {"stage": "out"}}, sfx=[("sting", 0.0, 0.5)], post=0.4,
         text="Rule number two: never take a *ticket* from the last bus."),
    dict(voice=N, scene="timer", p={"bg": "aisle", "bgp": {"dark": True}}, sfx=[("riser", 0.4, 1)],
         text="*Four minutes* to the end of the line."),
    dict(voice=N, scene="choice", p={"a": "TAKE THE TICKET", "b": "LEAVE IT", "top": "ticket", "bottom": "leoScared"}, post=0.6,
         text="The doors only open for passengers. So. Take the ticket, or *leave* it?"),
    dict(scene="end", hold=2.4, sfx=[("sting", 0.0, 1.0)]),
]
