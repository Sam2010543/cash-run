# Horror shorts

Generator for vertical (1080x1920) animated story videos: synthetic voices, word-by-word subtitles,
drawn SVG scenes, synthesised sound. One *series* = a folder with its own art, voices and episodes.

```
lib/core.js              shared engine: helpers, generic scenes, HUD pill, subtitles (do not put series art here)
make_audio.py            voices + sound design  -> build/<series>_<ep>/timeline.json, audio.wav
render.js                frames + encode        -> out/<series>_<ep>.mp4
series/<name>/config.py  META (title, clock), VOICES, MUSIC, DRONE_ROOT
series/<name>/scenes.js  THEME, DEFS_EXTRA, characters, SC.<scene>, ART.<panel>
series/<name>/p1.py ...  one episode each: META (part, timer), LINES
voices/                  Kokoro model files (not in git, see below)
```

## Build one episode
```
python3 make_audio.py <series> p1          # ~1 min
node render.js <series> p1 --sheet         # one still per line -> build/<series>_p1/sheet.jpg  (check this first)
node render.js <series> p1 --stills 3.5,12 # stills at given seconds
node render.js <series> p1                 # full video -> out/<series>_p1.mp4
```

## Setup in a fresh machine
```
npm install && pip install kokoro-onnx faster-whisper soundfile
cd voices && curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx \
          && curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
```

## Episode format (`series/<name>/pN.py`)
`LINES` is a list of dicts, played in order. See `series/elevator/p1.py` for a full example.

| field | meaning |
|---|---|
| `voice`, `text` | who speaks and what; `*word*` highlights that word in the subtitle |
| `say` | optional text for the voice when it differs from the subtitle (numbers, odd names) |
| `scene`, `p` | scene name in `SC` and its params |
| `pre`, `post` | extra silence before/after, seconds (`post` default 0.28) |
| `sfx` | `[(name, offset, gain, pan)]` - names: thump knock crackle static ding chime buzz beep alarm riser sting scrape creak whoosh steps glitch |
| `hum` | `True`: machine hum under the line |
| `hold` | for a line without text: seconds the scene stays |

Consecutive lines with the same `scene` and identical `p` share one continuous shot.
`META["timer"] = {label, from_line, to_line, from, to}` shows a countdown pill from line `from_line`
(seconds `from` -> `to`, reached at `to_line`); `dead_from_line` makes it glitch. Before that the pill shows `META["clock"]`.
`HEARTBEAT_FROM_LINE = n` adds a heartbeat from that line on.

## Voices (`config.py`)
`VOICES = {name: {"voice": <kokoro voice>, "speed": 1.0, "fx": <preset or ffmpeg chain>}}`
Kokoro English voices: af_heart af_bella af_nicole af_sarah af_sky af_nova af_kore af_aoede af_alloy af_jessica af_river,
am_michael am_fenrir am_puck am_eric am_liam am_echo am_adam am_onyx, bf_emma bf_alice bf_isabella bf_lily,
bm_george bm_fable bm_daniel bm_lewis.
fx presets: narrator deep room hall intercom phone monster whisper robot.
`MUSIC`: musicbox | lullaby | pluck | organ | None. `DRONE_ROOT`: pitch of the background drone in Hz.

## Scenes (`scenes.js`)
`SC.name = (u, d, p, t, L) => svgString` on a 540x960 canvas. `u` seconds since the shot started, `d` shot length,
`p` params, `t` absolute time. Generic scenes in core: `rule` `choice` `timer` `end` `chat`.
Helpers: `clamp ease pop rnd flick shake mmss esc rec(t) motes(t,n,col)`; filters `#blur #soft #glow #shadow`.
Layout: HUD pill at y~118, subtitles at y~690 (y~498 in `choice`); keep faces and key props between y=170 and y=640.
