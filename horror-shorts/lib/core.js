/* Shared engine: helpers, generic scenes, HUD, subtitles, frame render.
   A series adds its own art in series/<name>/scenes.js by filling:
     SC.<scene>(u, d, p, t, L) -> svg string   u = seconds since this scene started, d = scene length,
                                               p = params from the episode line, t = absolute time, L = line
     ART.<name>(t) -> svg string               art for one half of a `choice` scene (540 x 476 panel)
     THEME                                     colours (see defaults below)
     DEFS_EXTRA                                extra <defs> content (gradients, filters)
   Canvas is 540 x 960. Keep important art between y=170 and y=640: the HUD pill sits at y~118,
   subtitles at y~690, and the bottom ~200px is covered by app buttons on a phone.              */
const W=540,H=960;
let TL=null;
const SC={}, ART={};
let DEFS_EXTRA='';
const THEME={
  sub:{narrator:['#fff','#ffd23c']},      // per voice: [text colour, highlight colour]
  subDefault:['#fff','#ffd23c'],
  hudClock:['#0b0c10','#c8a24a','#ffe9a8'], // fill, stroke, text
  hudTimer:['#0b0c10','#ff4a3c','#ff5a4c'],
  accent:'#d81e1e', accent2:'#ffd23c', dark:'#07080d', pillBg:'#0b0c10',
  grade:null,                               // e.g. ['#1b3a6b',0.18] colour wash over every frame
  noHud:['timer','end']
};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const pop=x=>{x=clamp(x);return 1+Math.sin(x*Math.PI)*0.25*(1-x)-(1-x)**3};   // 0 -> overshoot -> 1
const rnd=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};    // stable pseudo random
const flick=(t,th=0.9)=>rnd(Math.floor(t*14))>th?0.35:1;                         // lamp flicker 0.35 / 1
const shake=(u,amp)=>`translate(${Math.sin(u*83)*amp},${Math.cos(u*97)*amp})`;
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

const DEFS=()=>`<defs>
<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
<filter id="blur"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="soft"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="glow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#000" flood-opacity=".55"/></filter>
${DEFS_EXTRA}</defs>`;

/* camera viewfinder overlay, dust motes: handy in any series */
const rec=t=>`<g fill="none" stroke="#fff" stroke-width="5" opacity=".85"><path d="M40 190V150H80M500 190V150H460M40 760V800H80M500 760V800H460"/></g><circle cx="62" cy="216" r="9" fill="#ff2b2b" opacity="${Math.sin(t*7)>0?1:.2}"/><text x="80" y="226" font-size="24" fill="#fff">REC</text>
 ${Array.from({length:24},(_,i)=>`<rect y="${i*40+((t*30)%40)}" width="540" height="2" fill="#fff" opacity=".05"/>`).join('')}`;
const motes=(t,n=22,col='#fff')=>Array.from({length:n},(_,i)=>`<circle cx="${(rnd(i)*540+Math.sin(t*.4+i)*20)}" cy="${((rnd(i+40)*960+t*(8+rnd(i+7)*14))%960)}" r="${1+rnd(i+9)*2.2}" fill="${col}" opacity="${.08+.14*rnd(i+3)}"/>`).join('');

/* ---------- generic scenes ---------- */
// rule: p.n (number), optional p.bg = name of a scene to show blurred behind
SC.rule=(u,d,p,t,L)=>{
  const s=pop(u*3.5);
  return `${p.bg&&SC[p.bg]?`<g filter="url(#blur)" opacity=".5">${SC[p.bg](u,d,p.bgp||{},t,L)}</g>`:''}<rect width="${W}" height="${H}" fill="${THEME.dark}" opacity=".72"/>
  <g transform="translate(270,400) rotate(-6) scale(${s})" filter="url(#shadow)"><rect x="-200" y="-80" width="400" height="160" rx="18" fill="${THEME.accent}" stroke="#fff" stroke-width="8"/><text y="30" text-anchor="middle" font-size="84" fill="#fff">RULE #${p.n}</text></g>`;
};
// choice: p.a, p.b labels; p.top, p.bottom = ART names; p.keys optional ['A','B']
SC.choice=(u,d,p,t)=>{
  const k=p.keys||['A','B'];
  const pill=(y,key,txt,a)=>{const w=Math.max(200,txt.length*21+110);return `<g transform="translate(270,${y}) scale(${pop(a)})" opacity="${clamp(a*4)}" filter="url(#shadow)"><rect x="${-w/2}" y="-34" width="${w}" height="68" rx="34" fill="${THEME.pillBg}" stroke="${THEME.accent2}" stroke-width="5"/><circle cx="${-w/2+36}" cy="0" r="22" fill="${THEME.accent2}"/><text x="${-w/2+36}" y="11" text-anchor="middle" font-size="30" fill="#111">${key}</text><text x="${-w/2+70}" y="12" font-size="${txt.length>16?26:31}" fill="#fff">${esc(txt)}</text></g>`};
  const a1=(u-d*.3)*2.5, a2=(u-d*.6)*2.5;
  return `<svg x="0" y="0" width="540" height="476" viewBox="0 0 540 476">${ART[p.top](t)}</svg>
  <svg x="0" y="484" width="540" height="476" viewBox="0 0 540 476">${ART[p.bottom](t)}</svg>
  <rect y="474" width="540" height="12" fill="#000"/>
  ${pill(400,k[0],p.a,a1)}${pill(880,k[1],p.b,a2)}`;
};
// timer: big countdown; p.bg optional blurred scene; p.glitch -> digits break up
SC.timer=(u,d,p,t,L)=>{
  const tm=TL.meta.timer, txt=p.glitch&&u>d*.35?(rnd(Math.floor(t*12))>.5?'-:--':'?:??'):mmss(TL.timerAt(t));
  return `<rect width="${W}" height="${H}" fill="${THEME.dark}"/>${p.bg&&SC[p.bg]?`<g filter="url(#blur)" opacity=".35">${SC[p.bg](u,d,p.bgp||{},t,L)}</g>`:''}
  <text x="270" y="360" text-anchor="middle" font-size="50" fill="#f3e9d2">${esc(p.label||tm.label)}</text>
  <g transform="${p.glitch&&u>d*.35?shake(u,6):''}"><text x="270" y="540" text-anchor="middle" font-size="${190*pop(u*2.5)}" fill="${THEME.hudTimer[2]}" filter="url(#glow)" style="font-family:'DejaVu Sans Mono',monospace">${txt}</text></g>`;
};
// end card: p.cta (default COMMENT A OR B), p.last=true for the final part
SC.end=(u,d,p,t)=>`<rect width="${W}" height="${H}" fill="${THEME.dark}"/>${motes(t,18)}
  <text x="270" y="390" text-anchor="middle" font-size="${TL.meta.title.length>14?44:58}" fill="#fff" opacity="${clamp(u*3)}">${esc(TL.meta.title)}</text>
  <g transform="translate(270,500) scale(${pop(u*2)})"><rect x="-150" y="-52" width="300" height="104" rx="52" fill="${THEME.accent}"/><text y="20" text-anchor="middle" font-size="54" fill="#fff">${p.last?'THE END':'PART '+(TL.meta.part+1)}</text></g>
  <text x="270" y="640" text-anchor="middle" font-size="34" fill="${THEME.accent2}" opacity="${clamp((u-.6)*3)}">${esc(p.cta||'COMMENT A OR B')}</text>`;
// chat: phone with a message thread. p.title, p.msgs=[{me:bool,text:[lines],at:seconds}], p.bars (0-3), p.buzz=true shakes at start
SC.chat=(u,d,p,t)=>{
  let y=292, out='';
  for(const m of p.msgs){const a=clamp((u-(m.at||0))*4), h=m.text.length*32+26, w=Math.min(300,Math.max(...m.text.map(l=>l.length))*13.5+44);
    out+=`<g opacity="${a}" transform="translate(0,${(1-ease(a))*20})"><rect x="${m.me?428-w:112}" y="${y}" width="${w}" height="${h}" rx="22" fill="${m.me?'#2f7df6':'#e9edf3'}"/>${m.text.map((l,i)=>`<text x="${(m.me?428-w:112)+20}" y="${y+38+i*32}" font-size="22" fill="${m.me?'#fff':'#111'}" style="font-weight:800">${esc(l)}</text>`).join('')}</g>`;
    y+=h+14}
  const bars=p.bars===undefined?3:p.bars;
  return `<rect width="${W}" height="${H}" fill="${THEME.dark}"/><ellipse cx="270" cy="480" rx="330" ry="420" fill="#3d6cff" opacity=".13"/>
  <g transform="translate(${p.buzz&&u<.4?Math.sin(u*90)*6:0},0) rotate(-3 270 480)" filter="url(#shadow)">
  <rect x="80" y="150" width="380" height="700" rx="46" fill="#0c0e14" stroke="#3b4254" stroke-width="6"/>
  <rect x="98" y="172" width="344" height="656" rx="30" fill="#f7f9fc"/>
  <path d="M98 264V202a30 30 0 0 1 30-30h284a30 30 0 0 1 30 30v62Z" fill="#dfe5ee"/>
  <rect x="220" y="182" width="100" height="22" rx="11" fill="#0c0e14"/>
  <text x="270" y="250" text-anchor="middle" font-size="26" fill="#111">${esc(p.title)}</text>
  ${[0,1,2].map(i=>`<rect x="${392+i*9}" y="${228-i*6}" width="6" height="${8+i*6}" fill="${i<bars?'#111':'#b9c0cc'}"/>`).join('')}
  ${out}</g>`;
};

/* ---------- overlay: clock / timer pill + subtitles ---------- */
function hud(t,L){
  if(THEME.noHud.includes(L.scene)||(L.p&&L.p.nohud)) return '';
  const tm=TL.meta.timer, on=tm&&t>=TL.lines[tm.from_line].start;
  if(on){const dead=tm.dead_from_line!==undefined&&t>=TL.lines[tm.dead_from_line].start;
   const txt=dead?(rnd(Math.floor(t*10))>.5?'-:--':'?:??'):mmss(TL.timerAt(t)), c=THEME.hudTimer;
   const w=tm.label.length*17+150;
   return `<g transform="translate(270,118)"><rect x="${-w/2}" y="-26" width="${w}" height="52" rx="12" fill="${c[0]}" stroke="${c[1]}" stroke-width="3"/><text x="${-w/2+16}" y="9" font-size="24" fill="#fff">${esc(tm.label)}</text><text x="${w/2-16}" y="10" text-anchor="end" font-size="28" fill="${c[2]}" style="font-family:'DejaVu Sans Mono',monospace">${txt}</text></g>`}
  if(!TL.meta.clock) return '';
  const c=THEME.hudClock, w=TL.meta.clock.length*17+40;
  return `<g transform="translate(270,118)"><rect x="${-w/2}" y="-26" width="${w}" height="52" rx="12" fill="${c[0]}" stroke="${c[1]}" stroke-width="3"/><text y="10" text-anchor="middle" font-size="28" fill="${c[2]}" style="font-family:'DejaVu Sans Mono',monospace">${esc(TL.meta.clock)}</text></g>`;
}
function subs(t,L){
  const ch=L.chunks; if(!ch.length) return '';
  const c=ch.find(c=>t>=c.start&&t<c.end)||(t>=ch[ch.length-1].end?ch[ch.length-1]:null);
  if(!c) return '';
  const col=THEME.sub[L.voice]||THEME.subDefault;
  const txt=c.words.map(w=>w.t.toUpperCase()).join(' ');
  const fs=Math.min(58,Math.floor(500/(txt.length*0.74)));
  const sc=0.85+0.15*ease((t-c.start)/0.08);
  const sp=c.words.map(w=>`<tspan fill="${w.hl?col[1]:col[0]}">${esc(w.t.toUpperCase())} </tspan>`).join('');
  const y=L.scene==='choice'?498:(L.p&&L.p.subY)||690;
  return `<g transform="translate(270,${y}) scale(${sc})"><text text-anchor="middle" font-size="${fs}" stroke="#000" stroke-width="14" stroke-linejoin="round" fill="#000" xml:space="preserve">${esc(txt)}</text><text text-anchor="middle" font-size="${fs}" xml:space="preserve">${sp}</text></g>`;
}

window.setup=function(tl){
  TL=tl;
  // a scene's local clock keeps running across consecutive lines with the same scene + params
  let s0=0;
  tl.lines.forEach((L,i)=>{const P=tl.lines[i-1]; if(!P||P.scene!==L.scene||JSON.stringify(P.p)!==JSON.stringify(L.p)) s0=L.start; L.s0=s0});
  tl.lines.forEach((L,i)=>{let j=i; while(tl.lines[j+1]&&tl.lines[j+1].s0===L.s0) j++; L.e0=tl.lines[j].end});
  const tm=tl.meta.timer;
  tl.timerAt=t=>{if(!tm)return 0;const a=tl.lines[tm.from_line].start,b=tl.lines[Math.min(tm.to_line,tl.lines.length-1)].start;return Math.max(0,tm.from+(tm.to-tm.from)*clamp((t-a)/(b-a)))};
  for(const L of tl.lines) if(!SC[L.scene]) throw new Error('unknown scene: '+L.scene);
};
window.render=function(t){
  let L=TL.lines[0];
  for(const l of TL.lines) if(t>=l.start) L=l;
  const u=t-L.s0, d=L.e0-L.s0;
  const z=1+0.06*clamp(u/d);                    // slow push-in on every shot
  const cut=clamp(u/0.12);                      // tiny punch + flash on each cut
  const g=THEME.grade;
  document.getElementById('s').innerHTML=DEFS()+
   `<g transform="translate(270,480) scale(${z*(1.04-0.04*cut)}) translate(-270,-480)">${SC[L.scene](u,d,L.p||{},t,L)}</g>
    ${g?`<rect width="${W}" height="${H}" fill="${g[0]}" opacity="${g[1]}" style="mix-blend-mode:soft-light"/>`:''}
    <rect width="${W}" height="${H}" fill="url(#vig)"/>${hud(t,L)}${subs(t,L)}
    <rect width="${W}" height="${H}" fill="#fff" opacity="${(1-cut)*0.18}"/>`;
};
