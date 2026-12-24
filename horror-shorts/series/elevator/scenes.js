/* THE ELEVATOR - art for all three parts */
Object.assign(THEME,{
  sub:{narrator:['#fff','#ffd23c'],intercom:['#8dffb5','#ffd23c'],man:['#8dffb5','#ffd23c'],creep:['#ff5a6e','#fff'],otis:['#ffb86b','#fff'],desk:['#8fd3ff','#ffd23c']},
  grade:['#27407a',0.35]
});
DEFS_EXTRA=`
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#566079"/><stop offset="1" stop-color="#1c2030"/></linearGradient>
<linearGradient id="steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f374a"/><stop offset=".35" stop-color="#66738f"/><stop offset=".55" stop-color="#4a5670"/><stop offset="1" stop-color="#2b3244"/></linearGradient>
<linearGradient id="side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#141824"/><stop offset="1" stop-color="#333b50"/></linearGradient>
<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232838"/><stop offset="1" stop-color="#0a0c12"/></linearGradient>
<linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b25"/><stop offset="1" stop-color="#3a235c"/></linearGradient>
<radialGradient id="glowY" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>
<radialGradient id="glowR" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff2b2b" stop-opacity=".9"/><stop offset="1" stop-color="#ff2b2b" stop-opacity="0"/></radialGradient>
<radialGradient id="glowB" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9fd8ff" stop-opacity=".8"/><stop offset="1" stop-color="#9fd8ff" stop-opacity="0"/></radialGradient>
<radialGradient id="hall" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="#28507a"/><stop offset=".6" stop-color="#0b1826"/><stop offset="1" stop-color="#020408"/></radialGradient>
<radialGradient id="skin" cx=".42" cy=".35" r=".8"><stop offset="0" stop-color="#ffd7b3"/><stop offset=".7" stop-color="#eeb48a"/><stop offset="1" stop-color="#c98a66"/></radialGradient>
<radialGradient id="skinO" cx=".42" cy=".35" r=".8"><stop offset="0" stop-color="#eec29c"/><stop offset=".7" stop-color="#cf9a72"/><stop offset="1" stop-color="#9c6b4c"/></radialGradient>
<radialGradient id="pale" cx=".45" cy=".3" r=".8"><stop offset="0" stop-color="#dfe7ea"/><stop offset=".7" stop-color="#b2bec4"/><stop offset="1" stop-color="#7d8a92"/></radialGradient>
<linearGradient id="hood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2cc4b8"/><stop offset=".6" stop-color="#18968d"/><stop offset="1" stop-color="#0c5f5a"/></linearGradient>
<linearGradient id="vest" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9a3c"/><stop offset="1" stop-color="#c44a08"/></linearGradient>
<linearGradient id="suit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4f7c"/><stop offset="1" stop-color="#16203a"/></linearGradient>
<radialGradient id="hat" cx=".4" cy=".2" r=".9"><stop offset="0" stop-color="#fff07a"/><stop offset=".6" stop-color="#ffcf2e"/><stop offset="1" stop-color="#c98f00"/></radialGradient>
<radialGradient id="shaft" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#15223a"/></radialGradient>
<linearGradient id="wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b4a2e"/><stop offset="1" stop-color="#2e1d10"/></linearGradient>
<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></linearGradient>`;

/* ================= characters (head centred on 0,0) ================= */
function mia(x,y,s,ex,o={}){
  const scared=ex==='scared', fake=ex==='fake', relief=ex==='relief';
  const ry=scared?24:fake?19:17, ir=scared?8:11, bl=o.blink?0.1:1, lx=o.look||0, ly=o.lookY||0;
  let mouth;
  if(scared) mouth=`<ellipse cx="0" cy="60" rx="12" ry="15" fill="#5a1d2a"/><ellipse cx="0" cy="67" rx="7" ry="5" fill="#d9697a"/>`;
  else if(fake) mouth=`<path d="M-40 48 Q0 92 40 48 Z" fill="#fff" stroke="#5a1d2a" stroke-width="5" stroke-linejoin="round"/><path d="M-32 58H32M-14 50V74M14 50V74M0 50V78" stroke="#c9c9c9" stroke-width="2"/>`;
  else if(relief) mouth=`<path d="M-22 54 Q0 76 22 54" fill="none" stroke="#7a2b3a" stroke-width="6" stroke-linecap="round"/>`;
  else mouth=`<path d="M-13 60 Q0 64 13 60" fill="none" stroke="#7a2b3a" stroke-width="6" stroke-linecap="round"/>`;
  const br=scared?[-10,-4]:fake?[-6,4]:relief?[-2,-2]:[0,0];
  const eye=sx=>`<ellipse cx="${sx*35}" cy="4" rx="20" ry="${relief?4:ry*bl}" fill="#fff"/>${relief||o.blink?'':`<circle cx="${sx*35+lx}" cy="${4+ly}" r="${ir}" fill="#7a4fe0"/><circle cx="${sx*35+lx}" cy="${4+ly}" r="${ir*.45}" fill="#111"/><circle cx="${sx*35+lx-3}" cy="${1+ly}" r="2.5" fill="#fff"/>`}
   <circle cx="${sx*35}" cy="4" r="30" fill="#bfe6ff" opacity=".12"/><circle cx="${sx*35}" cy="4" r="30" fill="none" stroke="#1b1b22" stroke-width="5"/><path d="M${sx*35-18} -14 q8 -8 18 -6" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>
   <path d="M${sx*18} ${-38+br[0]} L${sx*56} ${-36+br[1]}" stroke="#2a1b3d" stroke-width="7" stroke-linecap="round"/>`;
  const wave=o.wave?`<g transform="translate(146,214) rotate(${Math.sin(o.t*9)*12})"><path d="M0 0 L22 -130" stroke="url(#hood)" stroke-width="46" stroke-linecap="round"/><circle cx="26" cy="-160" r="26" fill="url(#skin)"/><path d="M12 -178V-202M24 -182V-210M36 -180V-206M46 -170V-190" stroke="#f2c29b" stroke-width="11" stroke-linecap="round"/></g>`:'';
  return `<g transform="translate(${x},${y}) scale(${s})">
  ${wave}
  <ellipse cx="0" cy="128" rx="92" ry="46" fill="#0c5f5a"/>
  <rect x="-150" y="430" width="300" height="420" fill="#149088"/><rect x="96" y="430" width="54" height="420" fill="#000" opacity=".18"/>
  <path d="M-150 440 C-152 250 -128 176 -62 152 L-30 138 H30 L62 152 C128 176 152 250 150 440Z" fill="url(#hood)"/>
  <path d="M40 150 L62 152 C128 176 152 250 150 440 H96 C110 300 96 210 40 150Z" fill="#000" opacity=".18"/>
  <path d="M-62 152 Q0 200 62 152 L48 128 H-48Z" fill="#0f7a73"/>
  <path d="M-70 360 Q0 340 70 360 L60 440 H-60Z" fill="#000" opacity=".12"/>
  <path d="M-20 168 V236 M20 168 V226" stroke="#eafffb" stroke-width="5" stroke-linecap="round"/><circle cx="-20" cy="240" r="5" fill="#eafffb"/><circle cx="20" cy="230" r="5" fill="#eafffb"/>
  <rect x="-24" y="80" width="48" height="66" fill="#d9a07a"/><path d="M-24 96 Q0 122 24 96 V84 H-24Z" fill="#000" opacity=".22"/>
  <circle cx="-82" cy="-98" r="38" fill="#2a1b3d"/><circle cx="82" cy="-98" r="38" fill="#2a1b3d"/><circle cx="-92" cy="-110" r="12" fill="#4a3168" opacity=".7"/><circle cx="72" cy="-110" r="12" fill="#4a3168" opacity=".7"/>
  <ellipse cx="0" cy="-14" rx="100" ry="106" fill="#2a1b3d"/>
  <ellipse cx="0" cy="12" rx="84" ry="96" fill="url(#skin)"/>
  <path d="M-84 -8 Q-70 -80 0 -78 Q70 -80 84 -8 Q40 -52 0 -48 Q-40 -52 -84 -8Z" fill="#2a1b3d"/><path d="M-50 -66 Q-10 -84 34 -70" stroke="#5a3d80" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>
  <ellipse cx="-54" cy="42" rx="14" ry="8" fill="#f09a8a" opacity=".6"/><ellipse cx="54" cy="42" rx="14" ry="8" fill="#f09a8a" opacity=".6"/>
  ${eye(-1)}${eye(1)}
  <path d="M-5 4 H5" stroke="#1b1b22" stroke-width="5"/>
  <path d="M-4 26 Q0 36 6 28" fill="none" stroke="#c98a66" stroke-width="4" stroke-linecap="round"/>
  ${mouth}
  ${fake||scared?`<path d="M74 -34 q10 16 0 22 q-10 -6 0 -22" fill="#bfe9ff"/>`:''}
  </g>`;
}
function man(x,y,s,o={}){
  const t=o.t||0, g=o.grin===undefined?1:o.grin;
  const wave=o.wave?`<g transform="translate(120,170) rotate(${-14+Math.sin(t*7)*16})"><path d="M0 0 L24 -140" stroke="url(#vest)" stroke-width="42" stroke-linecap="round"/><circle cx="28" cy="-168" r="27" fill="url(#pale)"/><path d="M12 -186V-218M26 -192V-228M40 -188V-222M52 -178V-202" stroke="#b9c4c9" stroke-width="11" stroke-linecap="round"/></g>`:'';
  return `<g transform="translate(${x},${y}) scale(${s})">
  ${wave}
  <rect x="-156" y="430" width="312" height="80" fill="#33415a"/><path d="M-134 430H-17L-10 510H-134Z M134 430H17L10 510H134Z" fill="#c9540c"/><rect x="-120" y="505" width="240" height="330" fill="#1d2638"/><rect x="-6" y="520" width="12" height="315" fill="#0e1422"/>
  <path d="M-156 440 C-158 260 -130 180 -62 150 H62 C130 180 158 260 156 440Z" fill="#33415a"/>
  <path d="M-134 440 Q-134 190 -54 154 L-16 440Z M134 440 Q134 190 54 154 L16 440Z" fill="url(#vest)"/>
  <path d="M-126 320 L-24 320 M126 320 L24 320" stroke="#e8ff5a" stroke-width="16"/><path d="M-126 328 L-24 328 M126 328 L24 328" stroke="#9fb300" stroke-width="4"/>
  <rect x="-22" y="74" width="44" height="84" fill="#97a3aa"/><path d="M-22 90 Q0 120 22 90 V76 H-22Z" fill="#000" opacity=".3"/>
  <ellipse cx="0" cy="0" rx="72" ry="98" fill="url(#pale)"/>
  <path d="M-72 -18 Q-76 -34 -70 -52 H70 Q76 -34 72 -18 Q0 26 -72 -18Z" fill="#0b0e16" opacity=".82"/>
  <circle cx="-30" cy="-20" r="10" fill="#fff" filter="url(#glow)"/><circle cx="30" cy="-20" r="10" fill="#fff" filter="url(#glow)"/>
  <circle cx="${-30+(o.look||0)}" cy="-20" r="3.5" fill="#111"/><circle cx="${30+(o.look||0)}" cy="-20" r="3.5" fill="#111"/>
  <path d="M${-56*g} 32 Q0 ${32+70*g} ${56*g} 32 Q0 ${32+18*g} ${-56*g} 32Z" fill="#fff" stroke="#22252e" stroke-width="5" stroke-linejoin="round"/>
  <path d="M-36 40V62M-18 44V70M0 46V74M18 44V70M36 40V62" stroke="#22252e" stroke-width="3" opacity="${g}"/>
  <path d="M-48 70 Q0 96 48 70" stroke="#000" stroke-width="10" fill="none" opacity=".12"/>
  <path d="M-88 -50 Q-86 -144 0 -146 Q86 -144 88 -50Z" fill="url(#hat)"/><path d="M-50 -128 Q-20 -142 10 -138" stroke="#fff" stroke-width="7" fill="none" opacity=".5" stroke-linecap="round"/>
  <rect x="-106" y="-58" width="212" height="18" rx="9" fill="#e0a800"/><rect x="-106" y="-44" width="212" height="6" rx="3" fill="#000" opacity=".25"/>
  <rect x="44" y="214" width="62" height="34" rx="4" fill="#fff"/><circle cx="60" cy="231" r="8" fill="#ffd23c"/><path d="M74 226H98M74 236H92" stroke="#555" stroke-width="4"/>
  </g>`;
}
// Otis: o.dark = unlit silhouette with glowing lenses (the "thing"), o.lamp = headlamp on
function otis(x,y,s,o={}){
  const D=o.dark, t=o.t||0;
  const c=D?{skin:'#121a2a',suit:'#0c111c',hair:'#1b2638',line:'#3d5a80',rim:'#4f79ad'}:{skin:'url(#skinO)',suit:'url(#suit)',hair:'#c9ced6',line:'#5a3a26',rim:'none'};
  const bl=rnd(Math.floor(t*3))>0.9?0.15:1;
  return `<g transform="translate(${x},${y}) scale(${s})">
  ${o.lamp?`<path d="M0 -92 L-260 520 H260Z" fill="url(#beam)" opacity=".5"/>`:''}
  <rect x="-160" y="430" width="320" height="420" fill="${D?'#0c111c':'#1b2743'}"/>
  <path d="M-160 440 C-162 250 -134 176 -66 150 H66 C134 176 162 250 160 440Z" fill="${c.suit}" stroke="${c.rim}" stroke-width="${D?3:0}"/>
  ${D?'':`<path d="M-40 150 L0 200 L40 150" fill="none" stroke="#0d1426" stroke-width="10"/><path d="M0 200 V440" stroke="#0d1426" stroke-width="5"/>
  <ellipse cx="-84" cy="268" rx="46" ry="24" fill="#f4efe2" stroke="#b4402c" stroke-width="4"/><text x="-84" y="278" text-anchor="middle" font-size="26" fill="#b4402c">OTIS</text>
  <path d="M60 250 q30 30 10 70 M-120 360 q40 -10 60 20" stroke="#000" stroke-width="14" fill="none" opacity=".25" stroke-linecap="round"/>`}
  <rect x="-24" y="74" width="48" height="84" fill="${D?c.skin:'#b98660'}"/>
  <ellipse cx="0" cy="0" rx="78" ry="94" fill="${c.skin}" stroke="${c.rim}" stroke-width="${D?3:0}"/>
  ${D?'':`<path d="M-60 -30 q20 14 12 34 M40 44 q22 -6 26 14" stroke="#2b2118" stroke-width="12" fill="none" opacity=".35" stroke-linecap="round"/>`}
  <path d="M-80 -30 Q-88 -108 0 -110 Q88 -108 80 -30 Q40 -70 0 -68 Q-40 -70 -80 -30Z" fill="${c.hair}"/>
  <rect x="-84" y="-66" width="168" height="20" rx="6" fill="${D?'#0c111c':'#222a3c'}"/>
  <circle cx="0" cy="-78" r="22" fill="${D?'#1b2638':'#3b4254'}" stroke="${D?c.rim:'#111'}" stroke-width="4"/><circle cx="0" cy="-78" r="13" fill="${o.lamp?'#fffbe0':'#566079'}" ${o.lamp?'filter="url(#glow)"':''}/>
  ${[-1,1].map(sx=>`<circle cx="${sx*34}" cy="-4" r="28" fill="${D?'#f4fbff':'#cfe6f5'}" ${D?'filter="url(#glow)"':'opacity=".9"'}/>
   ${D?`<ellipse cx="${sx*34}" cy="-2" rx="6" ry="${7*bl}" fill="#000"/>`:`<ellipse cx="${sx*34}" cy="-2" rx="13" ry="${13*bl}" fill="#fff"/><circle cx="${sx*34+(o.look||0)}" cy="-2" r="7" fill="#4a6a8a"/><circle cx="${sx*34+(o.look||0)}" cy="-2" r="3" fill="#111"/><path d="M${sx*34-16} -18 q8 -8 18 -6" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`}
   <circle cx="${sx*34}" cy="-4" r="28" fill="none" stroke="${D?'#0a0d14':'#2a2a2a'}" stroke-width="7"/>
   ${D?'':`<path d="M${sx*14} -46 L${sx*58} -42" stroke="#aeb4be" stroke-width="9" stroke-linecap="round"/><path d="M${sx*62} 2 q${sx*10} 4 ${sx*14} 0 M${sx*62} 10 q${sx*10} 6 ${sx*16} 4" stroke="#8a5f44" stroke-width="2.5" fill="none"/>`}`).join('')}
  <path d="M-6 -4 H6" stroke="${D?'#0a0d14':'#2a2a2a'}" stroke-width="7"/>
  <path d="M-44 52 Q0 ${D?100:88} 44 52 Q0 66 -44 52Z" fill="#fff" stroke="${D?'#0a0d14':'#5a3a26'}" stroke-width="4"/><path d="M-26 58V72M-9 60V78M9 60V78M26 58V72" stroke="${D?'#0a0d14':'#b8b8b8'}" stroke-width="2.5"/>
  ${D?'':`<path d="M-52 46 Q-26 26 0 40 Q26 26 52 46 Q26 54 0 48 Q-26 54 -52 46Z" fill="#d5dae2" stroke="#9ea5b0" stroke-width="2"/>`}
  </g>`;
}

/* ================= sets ================= */
function liftBg(t,o={}){
  const l=o.dark?0.25:flick(t,o.stop?0.7:0.95);
  return `<rect width="${W}" height="${H}" fill="#0c0e15"/>
  <path d="M0 0H540V80L460 150H80L0 80Z" fill="#10131c"/>
  <path d="M0 80 80 150V720L0 900Z" fill="url(#side)"/><path d="M540 80 460 150V720L540 900Z" fill="url(#side)" transform="translate(540,0) scale(-1,1)"/>
  <rect x="80" y="150" width="380" height="570" fill="url(#steel)"/>
  <path d="M206 150V720M334 150V720" stroke="#1d2332" stroke-width="5"/><path d="M210 150V720M338 150V720" stroke="#7b88a6" stroke-width="2" opacity=".5"/>
  <path d="M80 720H460L540 900V960H0V900Z" fill="url(#floor)"/><path d="M80 720H460L500 810H40Z" fill="#fff" opacity="${l*.05}"/>
  <rect x="80" y="500" width="380" height="14" rx="7" fill="#c2cce0"/><rect x="80" y="514" width="380" height="8" fill="#000" opacity=".3"/>
  <path d="M0 592 80 506v14L0 610Z M540 592 460 506v14L540 610Z" fill="#aab4c8"/>
  <rect x="150" y="60" width="240" height="24" rx="6" fill="#fffbe0" opacity="${l}"/><path d="M150 84 L60 720 H480 L390 84Z" fill="url(#beam)" opacity="${l*.35}"/>
  <rect x="216" y="176" width="108" height="50" rx="8" fill="#07080b" stroke="#1d2332" stroke-width="3"/>
  <text x="270" y="214" text-anchor="middle" font-size="36" fill="#ff5a3c" filter="url(#glow)" opacity="${o.stop?flick(t,0.5):1}">${o.floor||'6'}</text>
  <g transform="translate(436,166)"><path d="M-22 0H22L14 22H-14Z" fill="#090a0e"/><circle cy="26" r="15" fill="#1c1f29"/><circle cy="28" r="7" fill="#050608"/><circle cx="12" cy="8" r="4" fill="#ff2b2b" opacity="${Math.sin(t*6)>0?1:.25}"/></g>
  <path d="M474 430 510 440V610L474 590Z" fill="#141824"/>${[0,1,2,3,4].map(i=>`<circle cx="492" cy="${460+i*28}" r="7" fill="#59627a"/>`).join('')}
  ${motes(t,14)}`;
}
function hallBg(t,o={}){
  const lf=flick(t,.55);
  return `<rect width="${W}" height="${H}" fill="url(#hall)"/>
  <path d="M0 60 L210 330V620L0 960Z" fill="#0c1a2b"/><path d="M540 60 L330 330V620L540 960Z" fill="#081421"/>
  <path d="M210 330H330V620H210Z" fill="#030609"/>
  <path d="M0 960 L210 620H330L540 960Z" fill="#102236"/><path d="M150 960 L240 620H300L390 960Z" fill="#7ec8ff" opacity="${lf*.07}"/>
  <path d="M0 60 L210 330H330L540 60Z" fill="#060d16"/>
  ${[0,1,2].map(i=>{const k=1-i*.3;return `<rect x="${270-34*k}" y="${250-i*-26+ (i*10)}" width="${68*k}" height="${10*k}" fill="#bfe6ff" opacity="${(i===0?lf:flick(t+i,.7))*.8}"/>`}).join('')}
  <ellipse cx="270" cy="400" rx="130" ry="110" fill="url(#glowB)" opacity="${lf*.25}"/>
  ${[0,1,2].map(i=>`<path d="M${40+i*62} ${250+i*40}v${520-i*150}l${34-i*8} ${-30+i*8}v${-440+i*130}Z" fill="#132a42"/><path d="M${500-i*62} ${250+i*40}v${520-i*150}l${-34+i*8} ${-30+i*8}v${-440+i*130}Z" fill="#0e2136"/>`).join('')}
  ${o.exit?`<g transform="translate(270,318)"><rect x="-26" y="-10" width="52" height="20" rx="3" fill="#0f3" opacity=".9" filter="url(#glow)"/><text y="6" text-anchor="middle" font-size="13" fill="#031">EXIT</text></g>`:''}
  ${motes(t,16,'#9fd8ff')}`;
}
// looking up/down a lift shaft: receding frames + cables
function tunnel(cx,cy,t,n=6){
  let s=`<rect x="-20" y="-20" width="580" height="1000" fill="url(#shaft)"/>`;
  for(let i=0;i<n;i++){const k=1/(1+i*.75), w=560*k, h=760*k; s+=`<rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" fill="none" stroke="#35507a" stroke-width="${7*k}" opacity="${.9-i*.12}"/>`;
    s+=`<rect x="${cx+w/2-26*k}" y="${cy-8*k}" width="${12*k}" height="${16*k}" fill="#ff5a3c" opacity="${.7*k+.1}"/>`}
  return s+`<path d="M${cx-90} -20 L${cx-6} ${cy} M${cx+90} -20 L${cx+6} ${cy} M${cx-120} 980 L${cx-4} ${cy}" stroke="#0a0f1a" stroke-width="6"/><circle cx="${cx}" cy="${cy}" r="60" fill="url(#glowR)" opacity="${.25+.1*Math.sin(t*3)}"/>`;
}
function hand(x,y,rot,skin='url(#skin)',sleeve='url(#hood)'){ // pointing hand coming from the lower right
  return `<g transform="translate(${x},${y}) rotate(${rot})" filter="url(#shadow)"><path d="M70 120 L190 330" stroke="${sleeve}" stroke-width="84" stroke-linecap="round"/><ellipse cx="52" cy="92" rx="44" ry="50" fill="${skin}"/><path d="M26 66 L4 10" stroke="${skin}" stroke-width="28" stroke-linecap="round"/><ellipse cx="2" cy="6" rx="9" ry="7" fill="#fff" opacity=".45"/><path d="M40 60 q20 -10 40 4 M34 84 q24 -8 46 6" stroke="#000" stroke-width="3" fill="none" opacity=".2"/></g>`;
}
const fingers=(x,y,dir,col='#aab6bc',n=4)=>Array.from({length:n},(_,i)=>`<path d="M${x} ${y+i*30} h${dir*34}" stroke="${col}" stroke-width="20" stroke-linecap="round"/><path d="M${x+dir*20} ${y+i*30-5} h${dir*10}" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>`).join('');

/* ================= scenes ================= */
// lift: p.ex neutral|relief|scared|fake, p.stop jolt, p.wave, p.rec
SC.lift=(u,d,p,t)=>{
  const sh=p.stop&&u>0.9?Math.max(0,1-(u-0.9)*3)*8:0;
  return `<g transform="${shake(u,sh)}">${liftBg(t,p)}<ellipse cx="270" cy="800" rx="170" ry="26" fill="#000" opacity=".45"/>${mia(270,430,.86,p.ex,{t:u,wave:p.wave,blink:rnd(Math.floor(t*2.5))>0.88,lookY:p.ex==='scared'?-4:0})}</g>${p.rec?rec(t):''}`;
};
// tower: p.police adds police lights
SC.tower=(u,d,p,t)=>{
  let win='';
  for(let r=0;r<13;r++)for(let c=0;c<5;c++){ if(c===2)continue; const lit=rnd(r*7+c)>0.93; win+=`<rect x="${132+c*58}" y="${190+r*56}" width="40" height="36" fill="${lit?'#ffd98a':'#10162e'}" opacity="${lit?flick(t+r,.8):1}"/><rect x="${132+c*58}" y="${190+r*56}" width="40" height="5" fill="#fff" opacity=".05"/>`}
  const cy=p.police?190+12*56:190+6*56+14, fl=Math.sin(t*9)>0;
  return `<rect width="${W}" height="${H}" fill="url(#night)"/>
  <circle cx="430" cy="130" r="80" fill="#f3f0d8" opacity=".08"/><circle cx="430" cy="130" r="46" fill="#f3f0d8"/><circle cx="448" cy="118" r="40" fill="#0b0f2c"/>
  ${Array.from({length:40},(_,i)=>`<circle cx="${rnd(i)*540}" cy="${rnd(i+50)*500}" r="${1+rnd(i+9)*1.5}" fill="#fff" opacity="${.3+.5*Math.abs(Math.sin(t*2+i))}"/>`).join('')}
  <path d="M-20 960V620h60v-80h50v80h30V960Z M430 960V560h50v-50h40v50h40V960Z" fill="#11163a"/>
  <rect x="110" y="160" width="320" height="820" fill="#232a4a"/><path d="M430 160 470 190V980H430Z" fill="#151a33"/><rect x="100" y="150" width="340" height="16" fill="#394272"/>
  ${win}
  <rect x="248" y="170" width="44" height="800" fill="#080b1c"/><path d="M270 170V${cy}" stroke="#55608f" stroke-width="2"/>
  <rect x="250" y="${cy}" width="40" height="44" rx="3" fill="#ffe9a0" opacity="${flick(t,.6)}"/><circle cx="270" cy="${cy+22}" r="70" fill="url(#glowY)" opacity=".55"/>
  ${p.police?'':`<circle cx="270" cy="${cy+18}" r="6" fill="#2a1b3d"/><rect x="264" y="${cy+24}" width="12" height="16" rx="4" fill="#1fa39a"/>`}
  <path d="M0 920H540V960H0Z" fill="#05060d"/>
  ${p.police?`<rect width="${W}" height="${H}" fill="${fl?'#ff2b2b':'#2b6bff'}" opacity=".16"/>${[90,330].map((x,i)=>`<g transform="translate(${x},880)"><rect width="120" height="34" rx="8" fill="#e9edf3"/><rect x="24" y="-22" width="70" height="24" rx="8" fill="#1b2440"/><rect x="46" y="-32" width="26" height="10" rx="3" fill="${fl^i?'#ff2b2b':'#2b6bff'}" filter="url(#glow)"/><circle cx="26" cy="36" r="11" fill="#111"/><circle cx="94" cy="36" r="11" fill="#111"/></g>`).join('')}`:''}`;
};
// speaker: p.talk, p.dark (question mark)
SC.speaker=(u,d,p,t)=>{
  let dots='';
  for(let r=-4;r<=4;r++)for(let c=-4;c<=4;c++) if(r*r+c*c<=18) dots+=`<circle cx="${270+c*22}" cy="${400+r*22}" r="6" fill="#07080c"/><circle cx="${272+c*22}" cy="${402+r*22}" r="6" fill="none" stroke="#7b88a6" stroke-width="1" opacity=".4"/>`;
  const w=p.talk?[0,1,2].map(i=>{const ph=((u*1.6+i/3)%1);return `<circle cx="270" cy="400" r="${130+ph*150}" fill="none" stroke="#7dffb0" stroke-width="6" opacity="${(1-ph)*.7}"/>`}).join(''):'';
  return `<rect width="${W}" height="${H}" fill="url(#steel)"/><rect width="${W}" height="${H}" fill="url(#wall)" opacity=".5"/>${w}
  <g transform="translate(${p.talk?Math.sin(u*40)*2:0},0)" filter="url(#shadow)"><rect x="110" y="230" width="320" height="520" rx="26" fill="#252b3a" stroke="#0e1118" stroke-width="6"/><rect x="118" y="238" width="304" height="10" rx="5" fill="#fff" opacity=".08"/>
  <circle cx="270" cy="400" r="120" fill="#11141c"/><circle cx="270" cy="400" r="112" fill="#39415a"/>${dots}
  <circle cx="160" cy="275" r="9" fill="${p.talk?'#3cff8f':'#39414f'}" ${p.talk?'filter="url(#glow)"':''}/>
  <text x="270" y="580" text-anchor="middle" font-size="24" fill="#aab4c8">EMERGENCY</text>
  <g transform="rotate(-4 270 660)"><rect x="150" y="620" width="240" height="84" rx="6" fill="#ffd23c"/><path d="M168 648H372M168 668H340M168 686H300" stroke="#8a6a00" stroke-width="7"/></g>
  ${[[130,250],[410,250],[130,730],[410,730]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="7" fill="#0b0d13"/>`).join('')}</g>
  ${p.dark?`<rect width="${W}" height="${H}" fill="#000" opacity="${.4+.15*Math.sin(u*3)}"/><text x="410" y="330" text-anchor="middle" font-size="130" fill="#ff3b3b" filter="url(#glow)" opacity="${clamp((u-d*.55)*3)}" transform="rotate(${Math.sin(u*3)*6} 410 290)">?</text>`:''}`;
};
SC.sign=(u,d,p,t)=>{
  const z=p.zoom?1.06+0.06*ease(u/d):1;
  return `<rect width="${W}" height="${H}" fill="url(#steel)"/><rect width="${W}" height="${H}" fill="url(#wall)" opacity=".5"/>
  <g transform="translate(270,470) scale(${z}) rotate(-4) translate(-270,-470)" filter="url(#shadow)">
  <rect x="50" y="300" width="440" height="330" rx="14" fill="#ffd23c" stroke="#111" stroke-width="8"/><path d="M50 300h440v60H50Z" fill="#fff" opacity=".12"/>
  <path d="M270 322 L310 392 H230Z" fill="#111"/><text x="270" y="384" text-anchor="middle" font-size="44" fill="#ffd23c">!</text>
  <text x="270" y="446" text-anchor="middle" font-size="30" fill="#111">EMERGENCY SPEAKER</text>
  <text x="270" y="510" text-anchor="middle" font-size="52" fill="#d81e1e">OUT OF SERVICE</text>
  <text x="270" y="580" text-anchor="middle" font-size="40" fill="#111" style="font-weight:800;font-style:italic" opacity="${p.zoom?clamp((u-.6)*4):.9}">since MARCH</text>
  ${p.zoom?`<ellipse cx="270" cy="566" rx="${170*ease((u-.9)*2.5)}" ry="34" fill="none" stroke="#d81e1e" stroke-width="7"/>`:''}
  <path d="M440 300 l50 0 0 50Z" fill="#b89200"/></g>`;
};
// roof: looking up at the ceiling hatch. p.stage thump|peek|open|reach
SC.roof=(u,d,p,t)=>{
  const st=p.stage, th=st==='thump'?Math.max(0,1-Math.abs(u-.3)*3)*14:st==='open'&&u>1.6?Math.max(0,1-(u-1.6)*3)*10:0;
  const peek=st==='peek'?ease(u*1.5):0, open=st==='open'?ease(u/1.4):st==='reach'?1:0;
  let dust='';
  for(let i=0;i<26;i++){const a=u-(st==='thump'?.3:.1)-rnd(i)*.3; if(a>0&&a<2.2) dust+=`<circle cx="${170+rnd(i+3)*200}" cy="${330+a*a*220+rnd(i)*80}" r="${2+rnd(i+8)*3}" fill="#cfd6e4" opacity="${.7-a*.3}"/>`}
  const inside=(peek>0||open>0)?`<svg x="170" y="350" width="200" height="200" viewBox="170 350 200 200">${tunnel(270,450,t,5)}
    ${st==='reach'?otis(248,440,.6,{t,lamp:true}):`<g transform="translate(${peek?-70+peek*40:0},${(1-Math.max(peek,open))*-90})">${otis(270,452,.6,{t,dark:true})}</g>`}</svg>`:'';
  const lid=open>0?`<path d="M370 350 L${370+110*open} ${350-34*open} V${550+34*open} L370 550Z" fill="url(#steel)" stroke="#0e1118" stroke-width="5"/><path d="M370 350 L${370+110*open} ${350-34*open}" stroke="#aab4c8" stroke-width="3" opacity=".6"/>`
    :`<rect x="${170+peek*74}" y="350" width="200" height="200" fill="#3a445c" stroke="#0e1118" stroke-width="6"/><rect x="${170+peek*74}" y="350" width="12" height="200" fill="#0a0c12"/><rect x="${254+peek*74}" y="432" width="36" height="38" rx="6" fill="#1b202c"/>`;
  return `<g transform="${shake(u,th)}">
  <rect x="-20" y="-20" width="580" height="1000" fill="#10131c"/>
  <path d="M0 0 100 150V760L0 960Z" fill="url(#side)"/><path d="M540 0 440 150V760L540 960Z" fill="#1b2030"/>
  <path d="M0 0 100 150H440L540 0Z" fill="#161a26"/><path d="M0 960 100 760H440L540 960Z" fill="#0c0e15"/>
  <rect x="100" y="150" width="340" height="610" fill="#2a3144"/><rect x="100" y="150" width="340" height="610" fill="url(#steel)" opacity=".35"/>
  <path d="M100 350H440M100 550H440M213 150V760M327 150V760" stroke="#161b27" stroke-width="5"/>
  <rect x="120" y="170" width="74" height="160" rx="6" fill="#fffbe0" opacity="${flick(t,.6)*.85}"/><rect x="346" y="580" width="74" height="160" rx="6" fill="#fffbe0" opacity="${flick(t+3,.6)*.85}"/>
  <ellipse cx="157" cy="250" rx="110" ry="140" fill="url(#glowY)" opacity="${flick(t,.6)*.25}"/>
  <rect x="160" y="340" width="220" height="220" fill="#07080c"/>
  ${inside}
  <rect x="170" y="350" width="200" height="200" fill="none" stroke="#000" stroke-width="10" opacity=".5"/>
  ${lid}
  ${st==='thump'&&u>.3?`<path d="M270 455 l-40 -30 M270 455 l46 -22 M270 455 l10 50 M270 455 l-52 26" stroke="#0e1118" stroke-width="4" opacity=".8"/><ellipse cx="270" cy="455" rx="60" ry="46" fill="#000" opacity=".25"/>`:''}
  ${open>0.5&&st!=='reach'?fingers(176,392,1,'#3d5a80')+fingers(364,402,-1,'#3d5a80',3):''}
  ${st==='reach'?`<g transform="translate(${348+Math.sin(u*2)*6},${590+Math.max(0,1-u)*-120})" filter="url(#shadow)"><path d="M-20 -120 L0 40" stroke="url(#suit)" stroke-width="70" stroke-linecap="round"/><ellipse cx="0" cy="80" rx="52" ry="50" fill="url(#skinO)"/><path d="M-34 110v56M-12 120v64M12 120v62M34 110v52" stroke="#cf9a72" stroke-width="20" stroke-linecap="round"/></g>`:''}
  ${dust}</g>`;
};
SC.camera=(u,d,p,t)=>{
  const z=1+0.5*ease(u/d), on=Math.sin(t*6)>0;
  return `<rect width="${W}" height="${H}" fill="url(#steel)"/><rect width="${W}" height="${H}" fill="#0e1118" opacity=".55"/><path d="M0 0H540V300L270 420 0 300Z" fill="#0c0e15"/><path d="M0 300 270 420V960H0Z" fill="#000" opacity=".25"/>
  <g transform="translate(270,440) scale(${z}) translate(-270,-440)" filter="url(#shadow)">
  <path d="M190 330H350L330 380H210Z" fill="#090a0e"/>
  <circle cx="270" cy="450" r="92" fill="#1c1f29" stroke="#090a0e" stroke-width="6"/><path d="M200 420 a80 80 0 0 1 90 -56" stroke="#fff" stroke-width="6" fill="none" opacity=".15" stroke-linecap="round"/>
  <circle cx="270" cy="462" r="52" fill="#06070a"/><circle cx="270" cy="462" r="30" fill="#131a2c"/><circle cx="258" cy="450" r="9" fill="#5b7bd1" opacity=".7"/>
  ${u>d*.45?`<g transform="translate(270,468) scale(.22)">${otis(0,0,1,{t,dark:true})}</g>`:''}
  <circle cx="330" cy="392" r="60" fill="url(#glowR)" opacity="${on?.9:.1}"/><circle cx="330" cy="392" r="10" fill="${on?'#ff2b2b':'#5a1010'}"/>
  </g>`;
};
SC.badge=(u,d,p,t)=>{
  const sw=Math.sin(u*2)*4, k=1-ease((u-.8)*2);
  return `<rect width="${W}" height="${H}" fill="url(#hood)"/><rect width="${W}" height="${H}" fill="#000" opacity=".3"/>
  <g transform="rotate(${sw} 270 0)" filter="url(#shadow)"><path d="M200 -20 L262 330 M340 -20 L278 330" stroke="#ff4fa3" stroke-width="14"/>
  <rect x="120" y="320" width="300" height="400" rx="20" fill="#fff" stroke="#d9dee8" stroke-width="6"/><rect x="240" y="334" width="60" height="16" rx="8" fill="#b9c0cc"/>
  <svg x="150" y="372" width="110" height="130" viewBox="-130 -150 260 307"><rect x="-130" y="-150" width="260" height="307" fill="#cfe9ff"/>${mia(0,0,1,'neutral',{})}</svg>
  <text x="280" y="420" font-size="22" fill="#8792a6">NORTHGATE</text><text x="280" y="448" font-size="22" fill="#8792a6">TOWER</text>
  <text x="270" y="600" text-anchor="middle" font-size="104" fill="#111">MIA</text>
  <rect x="180" y="630" width="180" height="50" rx="25" fill="#ff4fa3"/><text x="270" y="666" text-anchor="middle" font-size="30" fill="#fff">INTERN</text>
  <path d="M120 320 L300 320 L160 720 H120Z" fill="#fff" opacity=".25"/></g>
  <rect x="${150-30*k}" y="${510-30*k}" width="${240+60*k}" height="${110+60*k}" fill="none" stroke="#ff2b2b" stroke-width="5" opacity="${clamp((u-.8)*3)}"/>
  ${rec(t)}`;
};
SC.buttons=(u,d,p,t)=>{
  let s='';
  for(let i=0;i<10;i++){const c=i%2,r=Math.floor(i/2),on=u>1.1+i*0.2;
   s+=`<circle cx="${190+c*160}" cy="${254+r*120}" r="50" fill="#0b0d13"/><circle cx="${190+c*160}" cy="${250+r*120}" r="46" fill="${on?'#ffd23c':'#2a3040'}" stroke="#0e1118" stroke-width="6" ${on?'filter="url(#glow)"':''}/><path d="M${160+c*160} ${232+r*120} a34 34 0 0 1 40 -22" stroke="#fff" stroke-width="5" fill="none" opacity=".25" stroke-linecap="round"/><text x="${190+c*160}" y="${266+r*120}" text-anchor="middle" font-size="42" fill="${on?'#111':'#aab4c8'}">${10-i}</text>`}
  const k=clamp(Math.floor((u-1.1)/0.2),0,9),fx=190+(k%2)*160,fy=250+Math.floor(k/2)*120;
  const tap=u>1.0?Math.abs(Math.sin((u-1.1)/0.2*Math.PI))*18:50;
  return `<rect width="${W}" height="${H}" fill="url(#steel)"/><rect width="${W}" height="${H}" fill="url(#wall)" opacity=".5"/><rect x="100" y="150" width="340" height="680" rx="24" fill="#171b26" stroke="#0e1118" stroke-width="6" filter="url(#shadow)"/>${s}
  ${hand(fx,fy+tap,0)}`;
};
SC.display=(u,d,p,t,L)=>{
  const ch=L.chunks, n=ch.length; let fl=p.from||6;
  (p.seq||[5,4,3]).forEach((f,i,a)=>{ if(t>=ch[n-a.length+i].start) fl=f });
  const mv=t>=ch[Math.max(0,n-6)].start, sh=mv?5:0;
  return `<g transform="${shake(u,sh)}"><rect x="-20" y="-20" width="580" height="1000" fill="url(#steel)"/><rect x="-20" y="-20" width="580" height="1000" fill="url(#wall)" opacity=".5"/>
  <rect x="70" y="240" width="400" height="460" rx="30" fill="#050609" stroke="#0e1118" stroke-width="8" filter="url(#shadow)"/>
  <text x="270" y="560" text-anchor="middle" font-size="300" fill="#ff5a3c" filter="url(#glow)">${fl}</text>
  ${mv?`<path d="M270 ${640+((u*90)%30)} l-34 -34 h68Z" fill="#ff5a3c" filter="url(#glow)"/>`:''}
  ${Array.from({length:14},(_,i)=>`<rect x="70" y="${250+i*32+((u*60)%32)*(mv?1:0)}" width="400" height="3" fill="#000" opacity=".35"/>`).join('')}
  <path d="M90 260 h360 v60 Q270 290 90 330Z" fill="#fff" opacity=".05"/></g>`;
};
// doors: seen from inside the lift. p.stage open (doors slide open) | man (man far away, waving)
SC.doors=(u,d,p,t)=>{
  const o=p.stage==='open'?ease((u-.3)/1.4):1, dx=o*232, mn=p.stage==='man';
  return `${hallBg(t)}
  ${mn?`<ellipse cx="270" cy="${640+60*ease(u/d)}" rx="${50+20*ease(u/d)}" ry="10" fill="#000" opacity=".5"/>`+man(270,470,0.3+0.1*ease(u/d),{t,wave:true}):''}
  <rect x="${-dx}" y="100" width="270" height="860" fill="url(#steel)" stroke="#0e1118" stroke-width="5"/><rect x="${270+dx}" y="100" width="270" height="860" fill="url(#steel)" stroke="#0e1118" stroke-width="5"/>
  <rect width="540" height="100" fill="#141824"/><rect y="94" width="540" height="10" fill="#000" opacity=".5"/><rect x="216" y="26" width="108" height="50" rx="8" fill="#07080b"/><text x="270" y="64" text-anchor="middle" font-size="36" fill="#ff5a3c" filter="url(#glow)">3</text>`;
};
// manclose: p.dark = menacing push-in
SC.manclose=(u,d,p,t)=>{
  const z=p.dark?1.45+.25*ease(u/d):1.1+.1*ease(u/d);
  return `${hallBg(t)}<g transform="translate(270,${p.dark?450:470}) scale(${z})" filter="url(#shadow)">${man(0,0,1,{t,wave:!p.dark})}</g>
  ${p.dark?`<rect width="${W}" height="${H}" fill="#400" opacity="${.3+.1*Math.sin(u*8)}"/>`:''}`;
};
/* ---- part 2 ---- */
// hallwalk: following the man down the hallway (back view)
SC.hallwalk=(u,d,p,t)=>{
  const b=Math.sin(u*6)*6;
  return `${hallBg(t,{exit:true})}<g transform="translate(270,${470+b}) scale(.78)" filter="url(#shadow)">
  <path d="M-156 440 C-158 260 -130 180 -62 150 H62 C130 180 158 260 156 440Z" fill="url(#vest)"/>
  <path d="M-120 200 L120 420 M120 200 L-120 420" stroke="#e8ff5a" stroke-width="18"/>
  <rect x="50" y="330" width="70" height="86" rx="8" fill="#b5450a" stroke="#7a2c00" stroke-width="4"/>
  <rect x="-22" y="74" width="44" height="84" fill="#8a969d"/><ellipse cx="0" cy="0" rx="72" ry="98" fill="#9aa6ad"/>
  <path d="M-88 -30 Q-86 -144 0 -146 Q86 -144 88 -30Z" fill="url(#hat)"/><path d="M0 -146V-30" stroke="#c98f00" stroke-width="8"/></g>`;
};
// pocket: his pocket lights up. p.n = how many buzzes so far
SC.pocket=(u,d,p,t)=>{
  const on=u>0.25, j=on?Math.sin(u*90)*5:0;
  return `<rect width="${W}" height="${H}" fill="url(#vest)"/><path d="M-40 250 L600 560 M-40 320 L600 630" stroke="#e8ff5a" stroke-width="40" opacity=".9"/><rect width="${W}" height="${H}" fill="#000" opacity=".45"/>
  <g transform="translate(${j},0)" filter="url(#shadow)"><rect x="140" y="300" width="260" height="330" rx="18" fill="#b5450a" stroke="#6b2600" stroke-width="7"/><path d="M140 350H400" stroke="#6b2600" stroke-width="5" stroke-dasharray="14 10"/>
  <rect x="200" y="${on?330:350}" width="140" height="250" rx="16" fill="${on?'#eaf4ff':'#7a3206'}" opacity="${on?.95:.5}" ${on?'filter="url(#glow)"':''}/>
  ${on?`<rect x="216" y="400" width="108" height="48" rx="12" fill="#2f7df6"/><text x="270" y="390" text-anchor="middle" font-size="20" fill="#111">Front Desk</text><path d="M228 424H312" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`:''}
  <rect x="140" y="350" width="260" height="280" rx="18" fill="#b5450a" opacity="${on?.35:.85}"/></g>
  ${on?[0,1,2].map(i=>`<path d="M${120-i*22} ${380+i*30} q-14 40 0 80 M${420+i*22} ${380+i*30} q14 40 0 80" stroke="#fff" stroke-width="6" fill="none" opacity="${.7-i*.2}" stroke-linecap="round"/>`).join(''):''}`;
};
// run: sprinting back to the open lift
SC.run=(u,d,p,t)=>{
  const z=1+1.1*ease(u/d);
  return `<g transform="translate(270,470) scale(${z}) ${shake(u,3)} translate(-270,-470)">${hallBg(t)}
  <rect x="196" y="310" width="148" height="320" fill="#fff3c2"/><rect x="196" y="310" width="148" height="320" fill="url(#steel)" opacity=".55"/><rect x="232" y="322" width="76" height="12" rx="4" fill="#fffbe0" filter="url(#glow)"/>
  <rect x="186" y="300" width="14" height="340" fill="#39415a"/><rect x="340" y="300" width="14" height="340" fill="#39415a"/><rect x="186" y="292" width="168" height="14" fill="#39415a"/>
  <ellipse cx="270" cy="470" rx="150" ry="220" fill="url(#glowY)" opacity=".3"/></g>
  ${Array.from({length:10},(_,i)=>`<path d="M${rnd(i)*540} ${rnd(i+5)*960} l${(rnd(i)-.5)*160} ${(rnd(i+5)-.5)*200}" stroke="#fff" stroke-width="3" opacity="${.12*((u*4+i)%1)}"/>`).join('')}`;
};
SC.closebtn=(u,d,p,t)=>{
  const n=Math.floor(Math.max(0,u-1.2)/0.5), tap=u>1.0?Math.abs(Math.sin((u-1.2)/0.5*Math.PI))*26:60, lit=tap<10;
  return `<rect width="${W}" height="${H}" fill="url(#steel)"/><rect width="${W}" height="${H}" fill="url(#wall)" opacity=".5"/><rect x="90" y="240" width="360" height="300" rx="24" fill="#171b26" stroke="#0e1118" stroke-width="6" filter="url(#shadow)"/>
  <circle cx="180" cy="390" r="62" fill="#2a3040" stroke="#0e1118" stroke-width="6"/><path d="M168 390 l-30 -22 v44Z M192 390 l30 -22 v44Z" fill="#aab4c8"/>
  <circle cx="360" cy="390" r="62" fill="${lit?'#ff5a3c':'#2a3040'}" stroke="#0e1118" stroke-width="6" ${lit?'filter="url(#glow)"':''}/><path d="M352 390 l-30 -22 v44Z M368 390 l30 -22 v44Z" fill="${lit?'#fff':'#aab4c8'}" transform="rotate(180 360 390)"/>
  <text x="180" y="500" text-anchor="middle" font-size="22" fill="#8792a6">OPEN</text><text x="360" y="500" text-anchor="middle" font-size="22" fill="#ffd23c">CLOSE</text>
  ${hand(362,394+tap,0)}`;
};
// doorgap: lift doors nearly shut. p.stage closing | fingers | pry
SC.doorgap=(u,d,p,t)=>{
  const st=p.stage, g=st==='closing'?230-200*ease(u/d):st==='fingers'?28:28+110*ease(u/d);
  const ms=st==='closing'?0.35+0.75*ease(u/d):st==='fingers'?1.15:1.2;
  return `<g transform="${st==='pry'?shake(u,3):''}">${hallBg(t)}
  <g transform="translate(${st==='closing'?270:st==='fingers'?300:270},${430}) scale(${ms})">${man(0,0,1,{t,look:st==='fingers'?-4:0})}</g>
  <rect width="${W}" height="${H}" fill="#000" opacity=".3"/>
  <rect x="${-270-g/2+270}" y="100" width="270" height="860" fill="url(#steel)" stroke="#0e1118" stroke-width="5"/><rect x="${270+g/2}" y="100" width="270" height="860" fill="url(#steel)" stroke="#0e1118" stroke-width="5"/>
  <rect x="${270-g/2-14}" y="100" width="14" height="860" fill="#0e1118"/><rect x="${270+g/2}" y="100" width="14" height="860" fill="#0e1118"/>
  ${st!=='closing'?fingers(270+g/2-6,420,1,'#b9c4c9')+(st==='pry'?fingers(270-g/2+6,470,-1,'#b9c4c9'):''):''}
  <rect width="540" height="100" fill="#141824"/><rect x="216" y="26" width="108" height="50" rx="8" fill="#07080b"/><text x="270" y="64" text-anchor="middle" font-size="36" fill="#ff5a3c" filter="url(#glow)">3</text></g>`;
};
// landed: the thing drops into the lift next to you. p.lamp = headlamp on (it's Otis)
SC.landed=(u,d,p,t)=>{
  const sh=u<.6?(1-u/.6)*12:0, dy=u<.25?-(1-u/.25)*500:0, lit=p.lamp&&u>.5;
  let dust=''; for(let i=0;i<24;i++){const a=u-rnd(i)*.4; if(a>0&&a<2.5) dust+=`<circle cx="${250+rnd(i+3)*240}" cy="${140+a*a*130+rnd(i)*120}" r="${2+rnd(i+8)*3}" fill="#cfd6e4" opacity="${.7-a*.28}"/>`}
  return `<g transform="${shake(u,sh)}">${liftBg(t,{dark:!lit})}
  ${mia(150,470,.6,'scared',{look:6,t:u})}
  <g transform="translate(0,${dy})" filter="url(#shadow)">${otis(380,400,.78,{t,dark:!lit,lamp:lit,look:-4})}</g>
  <rect width="${W}" height="${H}" fill="#000" opacity="${lit?0:.25}"/>${dust}</g>`;
};
/* ---- part 3 ---- */
SC.otis=(u,d,p,t)=>`<rect width="${W}" height="${H}" fill="url(#steel)"/><rect width="${W}" height="${H}" fill="#0b0d14" opacity=".7"/><ellipse cx="270" cy="380" rx="300" ry="340" fill="url(#glowY)" opacity=".35"/>
  <g transform="translate(270,440) scale(${1.05+.08*ease(u/d)})" filter="url(#shadow)">${otis(0,0,1,{t,lamp:true})}</g>${motes(t,20,'#fff3b0')}`;
// monitors: CCTV wall. p.badge = last screen shows Mia's badge
SC.monitors=(u,d,p,t)=>{
  const lab=['MON 23:52','TUE 23:51','WED 23:55','TONIGHT'];
  return `<rect width="${W}" height="${H}" fill="#06080d"/>${lab.map((l,i)=>{const x=62+(i%2)*218,y=180+Math.floor(i/2)*226,a=clamp((u-i*.35)*4);
   const inner=i===3&&p.badge?`<rect width="540" height="560" fill="#178a82"/><rect x="150" y="120" width="240" height="320" rx="16" fill="#fff"/><text x="270" y="330" text-anchor="middle" font-size="90" fill="#111">MIA</text>`
     :`<rect width="540" height="560" fill="url(#steel)"/>${i===3?mia(270,300,.7,'neutral',{}):man(270,280,.7,{t:t+i,grin:1})}`;
   return `<g opacity="${a}"><rect x="${x-8}" y="${y-8}" width="214" height="214" rx="10" fill="#1c2130"/><svg x="${x}" y="${y}" width="198" height="198" viewBox="0 0 540 560" preserveAspectRatio="xMidYMid slice">${inner}<rect width="540" height="560" fill="${i===3?'#3cff8f':'#7ec8ff'}" opacity=".18"/>${Array.from({length:14},(_,k)=>`<rect y="${k*40+((t*50)%40)}" width="540" height="6" fill="#000" opacity=".25"/>`).join('')}</svg>
   <rect x="${x+8}" y="${y+162}" width="${l.length*11+16}" height="26" fill="#000" opacity=".7"/><text x="${x+16}" y="${y+181}" font-size="17" fill="${i===3?'#3cff8f':'#fff'}" style="font-family:'DejaVu Sans Mono',monospace">${l}</text>
   <circle cx="${x+182}" cy="${y+16}" r="6" fill="#ff2b2b" opacity="${Math.sin(t*6+i)>0?1:.2}"/></g>`}).join('')}`;
};
// shafttop: on the lift roof in the shaft, phone finds signal
SC.shafttop=(u,d,p,t)=>`<rect width="${W}" height="${H}" fill="#0a1220"/>
  ${Array.from({length:9},(_,i)=>`<rect x="0" y="${i*110-((t*0)%110)}" width="540" height="4" fill="#1d2c47"/>`).join('')}
  ${[60,110,430,480].map(x=>`<rect x="${x}" y="0" width="7" height="760" fill="#05080f"/>`).join('')}
  <rect x="236" y="0" width="12" height="700" fill="#2a3b5c"/><rect x="292" y="0" width="12" height="700" fill="#2a3b5c"/>${Array.from({length:9},(_,i)=>`<rect x="236" y="${30+i*76}" width="68" height="9" fill="#2a3b5c"/>`).join('')}
  <circle cx="270" cy="150" r="130" fill="url(#glowR)" opacity="${.25+.1*Math.sin(t*3)}"/>
  <path d="M0 760H540V960H0Z" fill="#232a3b"/><path d="M0 760H540V776H0Z" fill="#4a5670"/>
  ${mia(150,520,.56,'scared',{look:5,t:u})}${otis(400,500,.6,{t,lamp:true,look:-4})}
  <g transform="translate(236,596) rotate(-8)" filter="url(#glow)"><rect width="64" height="112" rx="10" fill="#eaf4ff"/><rect x="14" y="20" width="6" height="10" fill="#111"/><rect x="24" y="14" width="6" height="16" fill="${u>1.2?'#111':'#b9c0cc'}"/><rect x="34" y="8" width="6" height="22" fill="#b9c0cc"/></g>`;
// dial: p.stage calling | connected
SC.dial=(u,d,p,t)=>{
  const con=p.stage==='connected';
  return `<rect width="${W}" height="${H}" fill="#07080d"/><ellipse cx="270" cy="480" rx="330" ry="420" fill="${con?'#3cff8f':'#ff4a3c'}" opacity=".1"/>
  <g transform="rotate(-3 270 480)" filter="url(#shadow)"><rect x="80" y="150" width="380" height="700" rx="46" fill="#0c0e14" stroke="#3b4254" stroke-width="6"/><rect x="98" y="172" width="344" height="656" rx="30" fill="#111827"/>
  <rect x="220" y="182" width="100" height="22" rx="11" fill="#0c0e14"/>
  ${[0,1,2].map(i=>{const ph=(u*.8+i/3)%1;return con?'':`<circle cx="270" cy="360" r="${50+ph*90}" fill="none" stroke="#ff4a3c" stroke-width="4" opacity="${1-ph}"/>`}).join('')}
  <circle cx="270" cy="360" r="50" fill="${con?'#1faa59':'#d81e1e'}"/><path d="M270 334v52M244 360h52" stroke="#fff" stroke-width="14"/>
  <text x="270" y="510" text-anchor="middle" font-size="96" fill="#fff">911</text>
  <text x="270" y="562" text-anchor="middle" font-size="26" fill="${con?'#3cff8f':'#aab4c8'}">${con?'CONNECTED  00:'+String(Math.floor(u)+1).padStart(2,'0'):'calling'+'.'.repeat(1+Math.floor(u*3)%3)}</text>
  ${con?Array.from({length:22},(_,i)=>`<rect x="${130+i*13}" y="${640-Math.abs(Math.sin(t*9+i*1.7))*34}" width="7" height="${Math.abs(Math.sin(t*9+i*1.7))*68+4}" rx="3" fill="#3cff8f"/>`).join(''):''}
  <circle cx="270" cy="748" r="40" fill="#d81e1e"/><path d="M248 748 q22 -18 44 0" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/></g>`;
};
// hatchdown: looking down at the hatch from the lift roof, he climbs up
SC.hatchdown=(u,d,p,t)=>{
  const up=ease(u/d);
  return `<rect width="${W}" height="${H}" fill="#1b2130"/><rect width="${W}" height="${H}" fill="url(#steel)" opacity=".3"/>
  <path d="M0 200H540M0 700H540M90 0V960M450 0V960" stroke="#0e1118" stroke-width="6"/>${[[60,160],[480,160],[60,740],[480,740]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="9" fill="#0b0d13"/>`).join('')}
  <rect x="120" y="270" width="300" height="340" fill="#07080c"/>
  <svg x="130" y="280" width="280" height="320" viewBox="130 280 280 320"><rect x="130" y="280" width="280" height="320" fill="#ffe9a0"/><rect x="130" y="280" width="280" height="320" fill="url(#steel)" opacity=".5"/>
  <g transform="translate(270,${760-up*300})">${man(0,0,.95,{t})}</g></svg>
  <rect x="130" y="280" width="280" height="320" fill="none" stroke="#000" stroke-width="12" opacity=".5"/>
  <ellipse cx="270" cy="440" rx="240" ry="260" fill="url(#glowY)" opacity=".25"/>
  ${up>.45?[0,1,2,3].map(i=>`<path d="M${156+i*30} 300 v-34" stroke="#b9c4c9" stroke-width="20" stroke-linecap="round"/>`).join(''):''}
  <path d="M410 270 L520 240 V640 L410 610Z" fill="url(#steel)" stroke="#0e1118" stroke-width="5"/>`;
};
// lever: Otis turns the service key
SC.lever=(u,d,p,t)=>{
  const a=ease((u-.8)/.6)*90, on=a>60;
  return `<rect width="${W}" height="${H}" fill="#0a1220"/><rect x="90" y="210" width="360" height="470" rx="16" fill="#c9a227" stroke="#111" stroke-width="8" filter="url(#shadow)"/>
  ${Array.from({length:8},(_,i)=>`<path d="M${90+i*52} 210 l40 0 -40 46Z" fill="#111"/>`).join('')}
  <text x="270" y="320" text-anchor="middle" font-size="40" fill="#111">SERVICE MODE</text>
  <circle cx="270" cy="460" r="90" fill="#2a3040" stroke="#111" stroke-width="8"/>
  <g transform="rotate(${a} 270 460)"><rect x="250" y="380" width="40" height="160" rx="12" fill="#aab4c8" stroke="#111" stroke-width="5"/><circle cx="270" cy="400" r="12" fill="#111"/></g>
  <circle cx="160" cy="620" r="18" fill="${on?'#3a1010':'#3cff8f'}" ${on?'':'filter="url(#glow)"'}/><circle cx="380" cy="620" r="18" fill="${on?'#ff2b2b':'#3a1010'}" ${on?'filter="url(#glow)"':''}/>
  <text x="160" y="664" text-anchor="middle" font-size="18" fill="#111">NORMAL</text><text x="380" y="664" text-anchor="middle" font-size="18" fill="#111">LOCKED</text>
  <g transform="translate(350,560) rotate(${a*.15})" filter="url(#shadow)"><path d="M60 60 L260 330" stroke="url(#suit)" stroke-width="90" stroke-linecap="round"/><ellipse cx="30" cy="30" rx="56" ry="50" fill="url(#skinO)"/><path d="M-10 0 q20 -30 60 -20" stroke="#9c6b4c" stroke-width="5" fill="none"/></g>`;
};
// sink: from the ladder, the lift drops away below with him inside
SC.sink=(u,d,p,t)=>{
  const k=1-0.72*ease(u/d);
  return `${tunnel(270,470,t,7)}
  ${Array.from({length:6},(_,i)=>{const y=((u*260+i*170)%1020)-30;return `<text x="${40}" y="${y}" font-size="34" fill="#35507a">${3-(Math.floor((u*260+i*170)/1020)+i)%3}</text>`}).join('')}
  <g transform="translate(270,470) scale(${k}) translate(-270,-470)" filter="url(#shadow)"><rect x="60" y="180" width="420" height="580" fill="#232a3b" stroke="#0e1118" stroke-width="8"/><path d="M60 180H480M60 470H480M270 180V760" stroke="#0e1118" stroke-width="5" opacity=".6"/>
  <rect x="170" y="350" width="200" height="220" fill="#ffe9a0"/><svg x="170" y="350" width="200" height="220" viewBox="170 350 200 220"><g transform="translate(270,${470+Math.sin(u*14)*6})">${man(0,0,.72,{t,grin:.4})}</g></svg>
  <rect x="170" y="350" width="200" height="220" fill="none" stroke="#000" stroke-width="10" opacity=".5"/></g>
  <rect x="440" y="0" width="14" height="960" fill="#2a3b5c"/><rect x="500" y="0" width="14" height="960" fill="#2a3b5c"/>${Array.from({length:10},(_,i)=>`<rect x="440" y="${i*100+20}" width="74" height="10" fill="#2a3b5c"/>`).join('')}`;
};
// caught: police open the lift, he is still pressing buttons
SC.caught=(u,d,p,t)=>{
  const fl=Math.sin(t*9)>0;
  return `${liftBg(t,{floor:'B'})}<ellipse cx="270" cy="800" rx="170" ry="26" fill="#000" opacity=".45"/><g transform="translate(270,${440+Math.sin(u*20)*2})">${man(0,0,.84,{t,grin:.25,look:Math.sin(u*5)*4})}</g>
  <rect width="${W}" height="${H}" fill="${fl?'#ff2b2b':'#2b6bff'}" opacity=".22"/>
  <rect x="-10" y="100" width="70" height="860" fill="url(#steel)" stroke="#0e1118" stroke-width="5"/><rect x="480" y="100" width="70" height="860" fill="url(#steel)" stroke="#0e1118" stroke-width="5"/>`;
};
// plaque: the photo in the lobby. p.zoom = read the brass plate
SC.plaque=(u,d,p,t)=>{
  const z=p.zoom?1+.55*ease(u/1.2):1, cy=p.zoom?620:470;
  return `<g transform="translate(270,${cy-(p.zoom?190*ease(u/1.2):0)}) scale(${z}) translate(-270,-${cy})"><rect x="-200" y="-200" width="940" height="1400" fill="url(#wood)"/>${Array.from({length:7},(_,i)=>`<rect x="${-100+i*110}" y="-200" width="4" height="1400" fill="#000" opacity=".25"/>`).join('')}
  <ellipse cx="270" cy="330" rx="330" ry="300" fill="url(#glowY)" opacity=".3"/>
  <g filter="url(#shadow)"><rect x="130" y="180" width="280" height="330" fill="#caa14a" stroke="#6b4e12" stroke-width="8"/><rect x="150" y="200" width="240" height="290" fill="#d9d2bf"/>
  <svg x="150" y="200" width="240" height="290" viewBox="-170 -150 340 410">${otis(0,0,1,{t:0})}<rect x="-170" y="-150" width="340" height="410" fill="#8a6a3a" opacity=".3"/></svg>
  <path d="M150 200h120L190 490h-40Z" fill="#fff" opacity=".12"/></g>
  <g filter="url(#shadow)"><rect x="130" y="560" width="280" height="130" rx="6" fill="#caa14a" stroke="#6b4e12" stroke-width="5"/><text x="270" y="594" text-anchor="middle" font-size="17" fill="#3b2a08">IN MEMORY OF</text><text x="270" y="632" text-anchor="middle" font-size="38" fill="#3b2a08">OTIS</text><text x="270" y="656" text-anchor="middle" font-size="15" fill="#3b2a08">NIGHT ENGINEER</text><text x="270" y="680" text-anchor="middle" font-size="20" fill="#3b2a08">1961 - 1998</text></g></g>`;
};

/* ---- art for choice panels (540 x 476) ---- */
ART.camera=t=>`<g transform="translate(0,-230)">${SC.camera(1,99,{},t)}</g>`;
ART.mia=t=>`<g transform="translate(0,-190)">${liftBg(t,{})}${mia(270,440,.9,'scared',{lookY:-5})}</g>`;
ART.man=t=>`<g transform="translate(0,-260)">${hallBg(t)}</g>${man(270,190,.74,{t,wave:true})}`;
ART.hatch=t=>`<g transform="translate(0,-210)">${SC.roof(3,9,{stage:'open'},t)}</g>`;
ART.stairs=t=>`<g transform="translate(0,-240)">${hallBg(t,{exit:true})}</g><g transform="translate(270,250)">${man(0,0,.5,{t})}</g>`;
ART.liftdoor=t=>`<g transform="translate(0,-230)">${SC.run(.6,3,{},t)}</g>`;
ART.thing=t=>`<rect width="540" height="476" fill="#0c0e15"/><rect width="540" height="476" fill="url(#steel)" opacity=".25"/>${otis(270,200,.8,{t,dark:true})}`;
ART.climb=t=>`<g transform="translate(0,-210)">${SC.roof(3,9,{stage:'reach'},t)}</g>`;
ART.alarm=t=>`<rect width="540" height="476" fill="url(#steel)"/><rect width="540" height="476" fill="url(#wall)" opacity=".5"/><circle cx="270" cy="200" r="150" fill="url(#glowR)" opacity="${.4+.3*Math.sin(t*8)}"/><circle cx="270" cy="200" r="96" fill="#111"/><circle cx="270" cy="200" r="84" fill="#d81e1e" stroke="#7a0d0d" stroke-width="8"/><path d="M270 150 a28 28 0 0 1 28 28 v40 h14 v14 h-84 v-14 h14 v-40 a28 28 0 0 1 28 -28Z" fill="#fff"/>`;
