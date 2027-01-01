// Push-up challenge 2027: each day one more, day 1 = 1, day 365 = 365.
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const daysFrom = (first, n) => Array.from({ length: n }, (_, i) => first + i);
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const weekOf = (day, firstWeekday = 0) => daysFrom(day - (partsOf(day).weekday - firstWeekday + 7) % 7, 7);

const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    main: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ground, { height: 40, padding: { horizontal: 16 }, background: ink, ...o, hidden: undefined })),
    round: (icon, label, action, args, o) => Button({ action, args, hidden: o?.hidden }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o, hidden: undefined })),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };

const ACCENT = { light: "#C73A15", dark: "#FF6C47" };
const { t, second, main, round, hero, root, ground, well, ink } = system({ accent: ACCENT });
const APP = "https://sam2010543.github.io/cash-run/pushups/";   // a tap on the content opens the 365 app
const DAYS = 365, TOTAL = 66795, Y0 = dayAt(2027, 1, 1), NL = "nl-NL";
const nf = n => new Intl.NumberFormat(NL).format(n);
const info = ctx => {
  const today = dayOf(ctx.now, ctx.timeZone), raw = today - Y0 + 1, live = raw >= 1 && raw <= DAYS, n = Math.min(DAYS, Math.max(1, raw));
  const log = ctx.state.log ?? {}, done = live && !!log[n], upTo = raw > DAYS ? DAYS : done ? n : n - 1;
  return { today, live, n, log, done, made: upTo * (upTo + 1) / 2 };
};

widget = {
  layout: 2,
  initialState: { log: {} }, refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },   // the next day's count shows at midnight
  actions: {
    done(ctx) { const i = info(ctx); if (i.live) ctx.state.log = { ...i.log, [i.n]: 1 }; },
    undo(ctx) { const i = info(ctx), log = { ...i.log }; delete log[i.n]; ctx.state.log = log; },
  },
  render(ctx) {
    const f = ctx.family, { today, live, n, log, done, made } = info(ctx);
    const gap = Spacer({ minLength: 8 }), card = { ...root, spacing: 0, align: "leading" };
    const dayLine = (extra, font) => second("Dag " + n + " van 365" + (extra ? " · " + sayDay(today, NL) : ""), font);
    const top = (label, font, extra) => Link(APP, VStack({ align: "leading", spacing: 4 }, hero(label, n, font), dayLine(extra, font > 34 ? 15 : 13)));
    // One slot: the tick, or after it the state in words with undo.
    const slot = (h, margin, mark = true) => HStack({ height: h, maxWidth: "infinity", margin },
      done ? HStack({ spacing: 6, maxWidth: "infinity", padding: { leading: 4 } }, mark ? Icon("check-circle", { font: 17, style: "fill", color: ACCENT }) : null, t("Gedaan", 15, "semibold"), Spacer({ minLength: 0 }), round("arrow-bend-up-left", "Ongedaan maken", "undo"))
        : main("Vink af", "done", null, { height: h, maxWidth: "infinity", icon: "check", hidden: !live }));
    const row = (label, value) => HStack({ spacing: 8, maxWidth: "infinity" }, second(label, 13, { maxWidth: "infinity", frameAlign: "leading" }), t(value, 13, "semibold", { monospacedDigit: true }));
    if (f === "small") return VStack(card, top("Push-ups", 34), gap, slot(36, { horizontal: -4, bottom: -4 }, false));
    if (f === "medium") return HStack({ ...card, spacing: 20, align: "top" },
      VStack({ align: "leading", spacing: 0, width: 150, maxHeight: "infinity", frameAlign: "topLeading" }, top("Push-ups vandaag", 48)),
      VStack({ spacing: 0, ...FULL }, Link(APP, VStack({ spacing: 6, maxWidth: "infinity" }, row("Totaal", nf(made)), row("Nog", nf(TOTAL - made)))), gap, Progress({ value: n, total: DAYS, tint: ACCENT }), gap, slot(36, { trailing: -4, bottom: -4 })));

    const bar = VStack({ spacing: 6, maxWidth: "infinity" }, Progress({ value: n, total: DAYS, tint: ACCENT }),
      HStack({ maxWidth: "infinity" }, second("1 jan", 13), Spacer({ minLength: 8 }), second(Math.round(n / DAYS * 100) + "% van het jaar", 13)));
    // This week, Monday first: each day with its count. Done days are filled.
    const week = VStack({ align: "leading", spacing: 6, maxWidth: "infinity" }, second("Deze week", 13), HStack({ spacing: 0, maxWidth: "infinity" }, weekOf(today, 1).map((day, i) => {
      const d = day - Y0 + 1, ok = d >= 1 && d <= DAYS, did = ok && !!log[d], isToday = live && d === n;
      return [ZStack({ width: 34, height: 34, hidden: !ok, label: sayDay(day, NL, { weekday: "long" }) + ", " + (ok ? d : 0) + " push-ups" + (did ? ", gedaan" : "") },
          Circle({ fill: did ? ACCENT : well }), isToday && !did ? Circle({ stroke: ACCENT, lineWidth: 2, width: 32, height: 32 }) : null,
          did ? Icon("check", { font: 17, weight: "bold", color: ground }) : t(ok ? d : "", 13, "semibold")), i < 6 ? Spacer({ minLength: 0 }) : null];
    })));
    const rows = Link(APP, VStack({ spacing: 6, maxWidth: "infinity" }, row("Totaal tot nu", nf(made)), row("Nog te gaan", nf(TOTAL - made)), row("Morgen", n < DAYS ? nf(n + 1) + " push-ups" : "klaar")));
    const year = columns => VStack({ align: "leading", spacing: 6, maxWidth: "infinity" }, second("2027 in dagen", 13),
      Dots({ data: Array.from({ length: DAYS }, (_, i) => (log[i + 1] ? 1 : 0)), columns, gap: 0.3, color: ACCENT, today: live ? n - 1 : undefined, maxWidth: "infinity" }));
    const button = slot(44, { horizontal: -4, bottom: -4 });
    if (f === "extraWide") return HStack({ ...root, spacing: 32, align: "top" },
      VStack({ align: "leading", spacing: 0, ...FULL }, top("Push-ups vandaag", 48, true), gap, bar, gap, rows, gap, button),
      VStack({ align: "leading", spacing: 0, ...FULL }, week, gap, year(25)));
    return VStack(card, top("Push-ups vandaag", 48, true), gap, bar, gap, week, gap, rows, gap, f === "extraLarge" ? [year(31), gap] : null, button);
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => Gauge({ value: info(ctx).n, max: DAYS, valueLabel: String(info(ctx).n), label: "Push-ups", style: "circularCapacity" }),
    rectangular: ctx => VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text("Push-ups", { font: 15, weight: "semibold" }),
      Text(info(ctx).n + " vandaag" + (info(ctx).done ? " · gedaan" : ""), { font: 15, lineLimit: 1 }),
      Progress({ value: info(ctx).n, total: DAYS })),
    inline: ctx => Text(info(ctx).n + " push-ups vandaag"),
  },
  control: ctx => ({ title: "Vink af", value: info(ctx).done ? "Gedaan" : "Nog te doen", icon: "barbell", action: "done" }),
};
