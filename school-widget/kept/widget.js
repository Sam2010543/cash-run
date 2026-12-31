// from parts.js, as they are
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const draw = (d, w, h, paint) => Path({ d, width: w, height: h, ...paint });
const line = (color, lineWidth = 2) => ({ stroke: color, lineWidth, lineCap: "round" });
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    round: (icon, label, action, args, o) => Button({ action, args, hidden: o?.hidden }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o, hidden: undefined })),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const onGrid = s => s.match(/[A-Z][^A-Z]*/g).map(c => [c[0], ...(c.slice(1).match(/[\d.]+/g) || []).map((v, i) => (c[0] === "A" && i > 2 ? +v : v / 20))]);   // a line on a grid of 20 x 20
const SKY_GLYPHS = { low: "M5 17.4C3.3 17.4 2 16.1 2 14.4C2 12.9 3.1 11.6 4.6 11.4C5.3 9.6 7 8.4 9 8.4C11.4 8.4 13.3 10.1 13.7 12.4C14.9 12.7 15.8 13.7 15.8 14.9C15.8 16.3 14.7 17.4 13.3 17.4Z", mid: "M5.6 15.6C3.7 15.6 2.2 14.1 2.2 12.2C2.2 10.5 3.5 9 5.2 8.8C6 6.4 7.9 4.6 10.2 4.6C12.9 4.6 15.1 6.8 15.5 9.6C16.9 9.9 17.8 11.2 17.8 12.6C17.8 14.3 16.6 15.6 15 15.6Z", high: "M5.6 12.4C3.7 12.4 2.2 10.9 2.2 9C2.2 7.3 3.5 5.8 5.2 5.6C6 3.6 7.9 2.2 10.2 2.2C12.9 2.2 15.1 4.2 15.5 6.8C16.9 7.1 17.8 8.2 17.8 9.6C17.8 11.2 16.6 12.4 15 12.4Z",
  sun: "M9.4 6.8C9.9 5.2 11.4 4.2 13 4.2C15.1 4.2 16.8 5.9 16.8 8C16.8 9.1 16.3 10.1 15.6 10.8C15.3 10.7 15.1 10.6 14.9 10.6C14 8.4 11.9 6.9 9.4 6.8Z", rays: "M13 1L13 2.2M17.9 3.1L17.1 3.9M20 8L18.8 8M8.1 3.1L8.9 3.9", moon: "M10.4 6.9C10.5 4.6 11.9 2.7 13.9 2C13.5 4.9 15.6 7.6 18.6 7.7C18.1 9.3 16.9 10.5 15.4 11C15.2 10.9 15.1 10.8 14.9 10.7C14.1 8.7 12.4 7.3 10.4 6.9Z",
  rain: "M6.4 14.6L5.4 17.8M10.4 14.6L9.4 17.8M14.4 14.6L13.4 17.8", drizzle: "M6 14.8L5.7 15.8M10 16.6L9.7 17.6M14 14.8L13.7 15.8", snow: "M6 15.2L6 15.3M10 15.2L10 15.3M14 15.2L14 15.3M8 17.8L8 17.9M12 17.8L12 17.9", fog: "M4 14.9L14 14.9M6 17.6L16 17.6", storm: "M10.8 13.2L7.6 16.6L9.8 16.6L9 19.4L12.6 15.6L10.2 15.6Z" };
const skyGlyph = (kind, font, cloud, sun, wet = cloud, night = false) => { const s = font * 1.2, fill = (k, c) => draw(onGrid(SKY_GLYPHS[k]), s, s, { fill: c }), rule = (k, c, w = 13) => draw(onGrid(SKY_GLYPHS[k]), s, s, line(c, s / w));   // the weather. kind: clear, partly, cloud, fog, drizzle, rain, snow, storm. cloud, sun, wet: colors
  return kind === "clear" ? Icon(night ? "moon" : "sun", { style: "fill", font, color: sun, label: kind }) : ZStack({ width: s, height: s, label: kind }, kind === "partly" ? [fill("low", cloud), fill(night ? "moon" : "sun", sun), night ? null : rule("rays", sun, 16)] : kind === "cloud" ? fill("mid", cloud) : [fill("high", cloud), kind === "storm" ? fill(kind, sun) : rule(kind, kind === "rain" || kind === "drizzle" ? wet : cloud, kind === "snow" ? 11 : 13)]); };
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;                                           // month: 1 to 12. dayAt(2026, 11, 31) is Dec 1
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };   // each format is made 1 time: to make one is slow
const dayOf = (when, zone) => {   // NaN when there is no date: null, "", a text that is no date. Guard it, and show a dash
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;   // a day already
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};   // 1e9 to 4e9 are the seconds of 2001 to 2096. As ms they would be 5 weeks of 1970
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };   // weekday: 0 is Sunday
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));   // the weekday and the date from 1 number: "Sat, Nov 14"
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

// The look: light purple, the tile of the lesson that is next in deep purple.
const { t, second, round, hero, ground, well, ink, gray, accent, root: base } = system({ ground: { light: "#E0C8FE", dark: "#2E1C41" }, well: { light: "#D5B2FF", dark: "#3F2956" }, ink: { light: "#261736", dark: "#F5EEFF" }, gray: { light: "#261736BF", dark: "#F5EEFFB8" }, accent: { light: "#5D258B", dark: "#D7B6FF" }, muted: { light: "#261736B8", dark: "#F5EEFF9E" } });
const SUN = { light: "#B4400A", dark: "#FFD15C" }, WET = { light: "#1D4ED8", dark: "#9AD8FF" }, LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const white = c => (c >= 71 && c <= 77) || c === 85 || c === 86;
const word = (c, day) => (c === 0 ? (day ? "Zonnig" : "Helder") : c <= 2 ? "Half bewolkt" : c === 3 ? "Bewolkt" : c <= 48 ? "Mist" : c <= 57 ? "Motregen" : c <= 67 ? "Regen" : c <= 77 ? "Sneeuw" : c <= 82 ? "Buien" : c <= 86 ? "Sneeuwbuien" : "Onweer");
const skyOf = (c, day, size = 17) => skyGlyph(c === 0 ? "clear" : c <= 2 ? "partly" : c === 3 ? "cloud" : c <= 48 ? "fog" : c <= 57 ? "drizzle" : white(c) ? "snow" : c >= 95 ? "storm" : "rain", size, ink, SUN, WET, !day);
const deg = v => Math.round(v) + "°", degC = (v, ctx) => deg(v) + (ctx.units.temperature === "fahrenheit" ? "F" : "C");
const cap = s => s.charAt(0).toUpperCase() + s.slice(1), mins = s => +s.slice(0, 2) * 60 + +s.slice(3, 5);
const clock = (now, zone) => mins(formatOf("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(now)));
// The lessons that are still to come, today first: off is the number of days from today.
const upcoming = ctx => { const all = ctx.state.lessons ?? [], today = dayOf(ctx.now, ctx.timeZone), m = clock(ctx.now, ctx.timeZone), out = [];
  for (let off = 0; off < 7 && out.length < 12; off++) { const wd = partsOf(today + off).weekday; for (const l of all) if (l.day === wd && (off > 0 || l.end > m)) out.push({ ...l, off, now: off === 0 && l.start <= m }); }
  return out.slice(0, 12); };
const sky = async ctx => { const s = ctx.state; let here;
  try { here = await location.current({ maxAge: 600, place: true }); } catch (e) { if (!s.w) throw e; s.w = null; s.place = ""; s.err = "location"; return; }
  const r = await fetch("https://api.open-meteo.com/v1/forecast?latitude=" + here.latitude.toFixed(2) + "&longitude=" + here.longitude.toFixed(2)
    + "&current=temperature_2m,weather_code,is_day&hourly=temperature_2m,weather_code,is_day,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,weather_code"
    + "&forecast_days=5&forecast_hours=24&timezone=auto&timeformat=unixtime&temperature_unit=" + ctx.units.temperature);
  if (!r.ok) throw new Error("HTTP " + r.status + " for forecast: " + (await r.text()).slice(0, 200));
  const d = await r.json();
  s.w = { at: ctx.now, zone: d.timezone, temp: d.current.temperature_2m, code: d.current.weather_code, day: d.current.is_day === 1,
    hours: d.hourly.time.map((x, i) => ({ at: x * 1000, temp: d.hourly.temperature_2m[i], code: d.hourly.weather_code[i], day: d.hourly.is_day[i] === 1, pop: d.hourly.precipitation_probability?.[i] ?? 0 })),
    days: d.daily.time.map((x, i) => ({ at: x * 1000, hi: d.daily.temperature_2m_max[i], lo: d.daily.temperature_2m_min[i], code: d.daily.weather_code[i] })) };
  s.place = here.place?.city ?? here.place?.name ?? ""; s.err = ""; };
const nextOf = ctx => { const l = upcoming(ctx)[0], w = ctx.state.w; return { l, w, meta: l ? (l.now ? "Tot " + l.e : (l.off ? sayDay(dayOf(ctx.now, ctx.timeZone) + l.off, "nl-NL", { weekday: "short" }) + " " : "") + l.s) + (l.room ? " · " + l.room : "") : "" }; };

widget = {
  layout: 2,
  initialState: { w: null, place: "", err: "", lessons: null, example: false, feedAt: "" },
  refreshMinutes: 30,
  async load(ctx) {
    const s = ctx.state, d = storage.get("data", null), ok = /^\d\d:\d\d$/, fresh = (d?.at ?? "") !== s.feedAt;
    s.lessons = (Array.isArray(d?.lessons) ? d.lessons : []).filter(l => l && l.day >= 1 && l.day <= 7 && ok.test(l.start) && ok.test(l.end) && typeof l.subject === "string").slice(0, 60)
      .map(l => ({ day: l.day % 7, hour: String(l.hour ?? "").slice(0, 2), s: l.start, e: l.end, start: mins(l.start), end: mins(l.end), subject: l.subject.slice(0, 22), room: String(l.room ?? "").slice(0, 7) })).sort((a, b) => a.day - b.day || a.start - b.start);
    s.example = d?.example === true; s.feedAt = d?.at ?? "";
    try { await sky(ctx); } catch (e) { if (!fresh) throw e; }   // a new timetable is kept, also when the weather fails once
  },
  actions: { async refresh(ctx) { await widget.load(ctx); } },
  leftOut: { small: ["refresh"] },
  timeline(ctx) {   // the list moves on when a lesson starts or ends
    const m = clock(ctx.now, ctx.timeZone), start = ctx.now - (ctx.now % 60000), marks = new Set();
    for (const l of upcoming(ctx)) if (l.off === 0) for (const x of [l.start, l.end]) { const at = start + (x - m) * 60000 + 1000; if (at > ctx.now) marks.add(at); }
    return [...marks].sort((a, b) => a - b).slice(0, 8).map(at => ({ at, state: {} })).concat(midnights(ctx.now));
  },
  lockScreen: {
    circular: ctx => { const { l } = nextOf(ctx); return VStack({ spacing: 0 }, Icon("book-open", { font: 15, label: "Volgende les" }), Text(l ? l.s : "–", { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => { const { l, w, meta } = nextOf(ctx); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text(l ? l.subject : "Geen les gepland", { font: 15, weight: "semibold", lineLimit: 1 }), Text(l ? meta : "Rooster", { font: 15, lineLimit: 1 }),
      Text(w ? degC(w.temp, ctx) + " " + word(w.code, w.day) : "Weer volgt", { font: 15, color: "secondary", lineLimit: 1 })); },
    inline: ctx => { const { l } = nextOf(ctx), tail = l ? " " + l.s + (l.room ? " " + l.room : "") : ""; return Text(l ? l.subject.slice(0, 24 - tail.length) + tail : "Geen les gepland"); },
  },
  extraWide: ctx => widget.render(ctx),
  render(ctx) {
    const f = ctx.family, W = ctx.width, H = ctx.height, s = ctx.state, w = s.w, list = upcoming(ctx), first = list[0];
    const small = f === "small", medium = f === "medium", wide = f === "extraWide", xl = f === "extraLarge", today = dayOf(ctx.now, ctx.timeZone);
    const short = off => sayDay(today + off, "nl-NL", { weekday: "short" }).replace(".", "");
    // The weather: between 2 loads the hour that has begun stands for "now".
    const at = w ? w.hours.filter(h => h.at <= ctx.now).pop() : null, live = at && ctx.now - at.at < 3600000 ? at : w, future = w ? w.hours.filter(h => h.at > ctx.now) : [];
    const hours = n => (future.length >= n ? future : w.hours).slice(0, n), day0 = w ? w.days.filter(d => d.at <= ctx.now).pop() ?? w.days[0] : null;
    const rain = w ? Math.max(0, ...hours(6).map(h => h.pop)) : 0, temp = w ? degC(live.temp, ctx) : "–", span = day0 ? deg(day0.hi) + " / " + deg(day0.lo) : "";
    const waits = ctx.loadError || s.err ? "Geen weer nu" : "Weer laden", name = w ? word(live.code, live.day) : waits;
    const again = round("arrow-clockwise", "Vernieuwen", "refresh", {}, { frameAlign: "topTrailing" });
    // The rows: a tile with the hour of the lesson leads each one.
    const title = s.example ? (small ? "Demo" : medium ? "Voorbeeld" : "Voorbeeldrooster") : !first ? "Rooster" : first.off === 0 ? "Vandaag" : first.off === 1 ? "Morgen" : cap(small ? short(first.off) : sayDay(today + first.off, "nl-NL", { weekday: "long" }));
    const named = s.example || !first ? 0 : first.off, pre = l => (l.off !== named ? cap(short(l.off)) + " " : "");
    const meta = l => pre(l) + (l.now ? "Tot " + l.e : l.s) + (l.room ? " · " + l.room : ""), span2 = l => pre(l) + (l.now ? "Nu, tot " + l.e : l.s + "–" + l.e);
    const chip = (l, on, size) => t(l.hour || "·", size > 30 ? 15 : 13, "bold", { color: on ? ground : ink, background: on ? accent : well, cornerRadius: size > 30 ? 10 : 8, width: size, height: size, border: on ? { color: ink, width: 2 } : undefined });
    const rowH = small ? H - 68 : medium ? Math.floor((H - 68) / 2) : wide ? Math.floor((H - 68) / 6) : xl ? Math.floor((H - 262) / 6) : Math.floor((H - 165) / 4);
    const row = (l, i) => small
      ? VStack({ align: "leading", spacing: 4, height: rowH, maxWidth: "infinity" }, t(l.subject, 15, "semibold", { ...LEFT, lineLimit: 2 }), second(meta(l), 13, LEFT), Spacer({ minLength: 0 }),
          HStack({ spacing: 4, maxWidth: "infinity" }, w ? skyOf(live.code, live.day, 17) : null, t(w ? temp : "", 13, "semibold"), Spacer({ minLength: 0 }), chip(l, i === 0, 28)))
      : HStack({ spacing: medium ? 10 : 12, height: rowH, maxWidth: "infinity" }, chip(l, i === 0, 36),
          VStack({ align: "leading", spacing: 4, ...LEFT }, t(l.subject, 13, "semibold", LEFT), second(medium ? meta(l) : span2(l), 13, LEFT)),
          medium ? null : t(l.room, 13, "semibold", { width: 60, frameAlign: "trailing" }));
    const lessons = first
      ? List({ id: "lessen", spacing: 0 }, Header({ height: 32, align: "center" }, t(title, small || medium ? 15 : 17, "semibold", { ...LEFT, minScale: 0.7 })), list.map(row))
      : VStack({ spacing: 8, ...FULL }, Icon("book-open", { font: 28, style: "duotone", color: accent, fill: well }), t("Geen rooster", 15, "semibold"), small ? second(w ? temp + " " + name : waits, 13) : null);
    if (small) return VStack({ ...base, design: "rounded", padding: { top: first ? 0 : 4, leading: 4, trailing: 4, bottom: 4 } }, lessons);
    if (medium) return HStack({ ...base, design: "rounded", padding: { top: 0, leading: 4, trailing: 4, bottom: 4 }, align: "top", spacing: 16 },
      VStack({ width: W - 164, maxHeight: "infinity", padding: { top: first ? 0 : 4 } }, lessons),
      VStack({ align: "leading", spacing: 0, width: 108, maxHeight: "infinity" }, HStack({ height: 32, maxWidth: "infinity" }, w ? skyOf(live.code, live.day, 24) : null, Spacer({ minLength: 0 }), round("arrow-clockwise", "Vernieuwen", "refresh", {}, { frameAlign: "trailing" })), Spacer({ minLength: 0 }),
        t(temp, 28, "bold", { accentable: true, contentTransition: "numericText" }), t(name, 15, "semibold", { minScale: 0.8 }), second(span, 13, { padding: { top: 6 } })));
    // Large and wider: the weather on top, with the next hours, then the lessons.
    const hour = ms => formatOf("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: w.zone ?? ctx.timeZone }).format(new Date(ms)) + "u";
    const col = (top, glyph, a, b) => VStack({ spacing: 4, width: 36 }, second(top, 13, { fixedSize: true }), ZStack({ height: 21 }, glyph), t(a, 13, "semibold", { fixedSize: true }), b == null ? null : second(b, 13, { fixedSize: true }));
    const strip = (n, o) => HStack({ spacing: 6, ...o }, w ? hours(n).map((h, i) => [i && o ? Spacer({ minLength: 0 }) : null, col(hour(h.at), skyOf(h.code, h.day), deg(h.temp))]) : null);
    const after = w ? w.days.filter(d => d.at >= day0.at) : [], days = (after.length >= 3 ? after : w?.days ?? []).slice(0, 5);
    const week = HStack({ spacing: 0, maxWidth: "infinity" }, days.map((d, i) => [i ? Spacer({ minLength: 0 }) : null, col(cap(formatOf("nl-NL", { weekday: "short", timeZone: w.zone ?? ctx.timeZone }).format(new Date(d.at + 43200000)).replace(".", "")), skyOf(d.code, true), deg(d.hi), deg(d.lo))]));
    const head = hero((s.place || "Hier").slice(0, 14), temp, 34), stale = w && ctx.now - w.at > 7200000;
    const info = stale ? HStack({ spacing: 4, ...LEFT }, second("Weer van", 15), Text({ date: w.at, style: "relative", font: 15, color: gray }))
      : second(w ? name + " · " + (rain >= 20 ? rain + "% kans op regen" : span) : waits, 15, LEFT);
    if (wide) return HStack({ ...base, design: "rounded", padding: { top: 0, leading: 4, trailing: 4, bottom: 4 }, align: "top", spacing: 32 },
      VStack({ width: (W - 72) / 2, maxHeight: "infinity", padding: { top: first ? 0 : 4 } }, lessons),
      VStack({ align: "leading", spacing: 6, width: (W - 72) / 2, maxHeight: "infinity" }, HStack({ align: "top", maxWidth: "infinity" }, VStack({ padding: { top: 4 } }, head), Spacer({ minLength: 0 }), round("arrow-clockwise", "Vernieuwen", "refresh", {}, { frameAlign: "trailing" })), info, Spacer({ minLength: 0 }), strip(6, { maxWidth: "infinity" }), Spacer({ minLength: 0 }), week));
    const top = VStack({ align: "leading", spacing: 6, height: 93, maxWidth: "infinity", frameAlign: "top" }, HStack({ align: "top", spacing: 8, maxWidth: "infinity" }, head, Spacer({ minLength: 0 }), strip(3), again), info);
    return VStack({ ...base, design: "rounded", spacing: 0 }, top, xl ? VStack({ height: 97, maxWidth: "infinity", frameAlign: "top" }, week) : null, lessons);
  },
};
