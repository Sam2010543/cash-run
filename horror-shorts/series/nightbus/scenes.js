/* THE LAST BUS - art for all three parts (neon city night: magenta / cyan / violet) */
Object.assign(THEME,{
  sub:{narrator:['#fff','#ffe14a'],driver:['#ffd08a','#fff'],announce:['#8ff8ff','#fff'],bus:['#ff7a6a','#fff'],mom:['#b9ffb0','#fff']},
  subDefault:['#fff','#ffe14a'],
  hudClock:['#0d0822','#2ff3ff','#bffbff'], hudTimer:['#0d0822','#ff3fb4','#ff8ad6'],
  accent:'#c4168c', accent2:'#2ff3ff', dark:'#0a0618', pillBg:'#120a2a',
  grade:['#3a1a7a',0.22]
});
const MG='#ff3fb4', CY='#2ff3ff', VI='#8a5cff', AM='#ffb02e';
const MONO="font-family:'DejaVu Sans Mono',monospace;font-weight:700";
DEFS_EXTRA=`
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070420"/><stop offset=".55" stop-color="#2a0f5c"/><stop offset="1" stop-color="#8a2a8a"/></linearGradient>
<linearGradient id="wallV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1b5e"/><stop offset=".5" stop-color="#1c1146"/><stop offset="1" stop-color="#0b0620"/></linearGradient>
<linearGradient id="frame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a7a"/><stop offset="1" stop-color="#1a1040"/></linearGradient>
<linearGradient id="pole" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6a00"/><stop offset=".35" stop-color="#ffe36a"/><stop offset=".6" stop-color="#ffc21a"/><stop offset="1" stop-color="#7a5a00"/></linearGradient>
<linearGradient id="poleH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe36a"/><stop offset=".6" stop-color="#ffc21a"/><stop offset="1" stop-color="#7a5a00"/></linearGradient>
<linearGradient id="seat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a3fc0"/><stop offset=".6" stop-color="#3a2590"/><stop offset="1" stop-color="#1e1258"/></linearGradient>
<linearGradient id="seatD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c1d70"/><stop offset="1" stop-color="#0f0830"/></linearGradient>
<linearGradient id="floorB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a5a"/><stop offset="1" stop-color="#070412"/></linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8c93b8"/><stop offset=".5" stop-color="#4a4f78"/><stop offset="1" stop-color="#23264a"/></linearGradient>
<linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1a6a"/><stop offset="1" stop-color="#05030d"/></linearGradient>
<linearGradient id="busBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a4be0"/><stop offset=".5" stop-color="#3a2596"/><stop offset="1" stop-color="#1a1050"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b2a6a"/><stop offset="1" stop-color="#070a24"/></linearGradient>
<linearGradient id="beamW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d0" stop-opacity=".6"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></linearGradient>
<linearGradient id="beamC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bffbff" stop-opacity=".5"/><stop offset="1" stop-color="#bffbff" stop-opacity="0"/></linearGradient>
<linearGradient id="paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6dc"/><stop offset="1" stop-color="#e0c58c"/></linearGradient>
<linearGradient id="oldpaper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2e2ae"/><stop offset=".6" stop-color="#dcc181"/><stop offset="1" stop-color="#b08f4c"/></linearGradient>
<linearGradient id="jkt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3f58d8"/><stop offset=".6" stop-color="#26328f"/><stop offset="1" stop-color="#141a52"/></linearGradient>
<linearGradient id="slv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f4f0ff"/><stop offset="1" stop-color="#a9a2d8"/></linearGradient>
<linearGradient id="coat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b05ad0"/><stop offset=".6" stop-color="#6e2f96"/><stop offset="1" stop-color="#3a1458"/></linearGradient>
<linearGradient id="uni" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#31407a"/><stop offset="1" stop-color="#0e1434"/></linearGradient>
<radialGradient id="beanie" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#ffe27a"/><stop offset=".6" stop-color="#ffc02e"/><stop offset="1" stop-color="#b87a00"/></radialGradient>
<radialGradient id="skinL" cx=".42" cy=".35" r=".8"><stop offset="0" stop-color="#f2c8a0"/><stop offset=".7" stop-color="#d69e72"/><stop offset="1" stop-color="#a66e4c"/></radialGradient>
<radialGradient id="skinG" cx=".45" cy=".3" r=".8"><stop offset="0" stop-color="#f0e6f2"/><stop offset=".7" stop-color="#c9b8d6"/><stop offset="1" stop-color="#8d7aa6"/></radialGradient>
<radialGradient id="skinP" cx=".45" cy=".3" r=".8"><stop offset="0" stop-color="#dfe6f5"/><stop offset="1" stop-color="#8f9ac4"/></radialGradient>
<radialGradient id="gM" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff3fb4" stop-opacity=".85"/><stop offset="1" stop-color="#ff3fb4" stop-opacity="0"/></radialGradient>
<radialGradient id="gC" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#2ff3ff" stop-opacity=".85"/><stop offset="1" stop-color="#2ff3ff" stop-opacity="0"/></radialGradient>
<radialGradient id="gA" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf6a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient>
<radialGradient id="gR" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff3a3a" stop-opacity=".9"/><stop offset="1" stop-color="#ff3a3a" stop-opacity="0"/></radialGradient>
<radialGradient id="gW" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff8dc" stop-opacity=".95"/><stop offset="1" stop-color="#fff8dc" stop-opacity="0"/></radialGradient>
<radialGradient id="gK" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<pattern id="ledgrid" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 .8H5M.8 0V5" stroke="#070308" stroke-width="1.15"/></pattern>
<pattern id="fabric" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M6 10l10 6-10 6" fill="none" stroke="#2ff3ff" stroke-width="3" opacity=".35"/><circle cx="32" cy="30" r="4" fill="#ff3fb4" opacity=".4"/><path d="M26 8h12" stroke="#ffd23c" stroke-width="3" opacity=".3"/><path d="M8 34q6-8 12 0" fill="none" stroke="#fff" stroke-width="2" opacity=".2"/></pattern>`;

const wrap=(x,p)=>((x%p)+p)%p;
const blob=(x,y,rx,ry,id,op=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})" opacity="${op}"/>`;
const rr=(x,y,w,h,r)=>`M${x+r} ${y}H${x+w-r}a${r} ${r} 0 0 1 ${r} ${r}V${y+h-r}a${r} ${r} 0 0 1 ${-r} ${r}H${x+r}a${r} ${r} 0 0 1 ${-r} ${-r}V${y+r}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
const crop=(svg,cx,cy,z)=>`<svg width="540" height="476" viewBox="${cx-270/z} ${cy-238/z} ${540/z} ${476/z}" preserveAspectRatio="xMidYMid slice">${svg}</svg>`;
// dot-matrix text: lines centred in a box; font shrinks so the longest line fits
function led(x,y,w,h,lines,col,o={}){
  const n=Math.max(...lines.map(l=>l.length),1), fs=Math.min(h/lines.length*.74,(w-24)/(n*.605)), lh=h/lines.length;
  const on=o.on===undefined?1:o.on;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#0a0408"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${col}" opacity=".07"/>
  ${lines.map((l,i)=>{const shown=o.chars===undefined?l:l.slice(0,Math.max(0,Math.floor(o.chars-lines.slice(0,i).join('').length)));
    return `<text x="${x+w/2-l.length*fs*.602/2+(o.jx||0)}" y="${y+lh*(i+.5)+fs*.35}" font-size="${fs}" fill="${col}" stroke="${col}" stroke-width="${fs*.035}" opacity="${on}" style="${MONO}" xml:space="preserve">${esc(shown)}</text>`}).join('')}
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="url(#ledgrid)"/>
  ${lines.map((l,i)=>`<rect x="${x+12}" y="${y+lh*(i+.5)-fs*.32}" width="${w-24}" height="${fs*.64}" fill="${col}" opacity="${.22*on}" filter="url(#blur)"/>`).join('')}`;
}
function rain(t,w,h){return Array.from({length:16},(_,i)=>{const x=rnd(i+60)*w, y=wrap(rnd(i+80)*h+t*(40+rnd(i)*60),h);return `<path d="M${x} ${y}l-3 14" stroke="#cfe9ff" stroke-width="2" stroke-linecap="round" opacity=".35"/>`}).join('')}
// city sliding past a side window (drawn at 0,0 in a w x h box)
function city(t,w,h,o={}){
  const X=t*(o.speed===undefined?1:o.speed);
  let s=`<rect width="${w}" height="${h}" fill="url(#sky)"/>`;
  for(let i=0;i<10;i++){const P=700, x=wrap(i*70-X*18,P)-80, bw=44+rnd(i+1)*40, bh=h*(.4+rnd(i+11)*.45);
    s+=`<rect x="${x}" y="${h-bh}" width="${bw}" height="${bh}" fill="#1d1250"/>`;
    for(let k=0;k<9;k++) if(rnd(i*7+k+3)>.5) s+=`<rect x="${x+6+(k%3)*(bw-12)/3}" y="${h-bh+10+Math.floor(k/3)*22}" width="${bw/5}" height="7" fill="${[CY,MG,'#ffe08a'][(i+k)%3]}" opacity=".6"/>`;}
  for(let i=0;i<4;i++){const P=1040, x=wrap(i*260-X*120,P)-230, col=[MG,CY,VI,AM][i];
    s+=`<rect x="${x}" y="${h*.38}" width="200" height="${h*.62}" fill="#0f0830"/><rect x="${x}" y="${h*.38}" width="200" height="6" fill="${col}" opacity=".5"/>
    <rect x="${x+24}" y="${h*.5}" width="152" height="${h*.14}" rx="6" fill="${col}" opacity="${.25*flick(t+i,.92)}"/><rect x="${x+24}" y="${h*.5}" width="152" height="${h*.14}" rx="6" fill="none" stroke="${col}" stroke-width="4" opacity="${flick(t+i,.92)}"/>
    <rect x="${x+40}" y="${h*.72}" width="120" height="${h*.3}" fill="${col}" opacity=".16"/>`;}
  const lx=wrap(400-X*300,560)-60;
  s+=`<rect x="${lx-3}" y="0" width="6" height="${h}" fill="#150c38"/>${blob(lx,h*.12,80,56,'gA',.9)}<circle cx="${lx}" cy="${h*.12}" r="8" fill="#fff3c4"/>`;
  if(o.fog) s+=`<rect width="${w}" height="${h}" fill="#b9a8e8" opacity="${o.fog}"/>`;
  return s+rain(t,w,h);
}

/* ================= characters (head centred on 0,0) ================= */
// Leo: teenager, mustard beanie, curly hair, varsity jacket, headphones round his neck
function leo(x,y,s,ex,o={}){
  const t=o.t||0, bl=wrap(t,3.7)<0.12?0.1:1, lx=o.look||0, ly=o.lookY||0;
  const E={neutral:[15,9,0,0],relief:[13,9,-2,-2],scared:[20,7,-12,-4],think:[12,9,-2,2],grit:[11,9,7,-4],awk:[16,8,-9,-2],shock:[21,6,-14,-8]}[ex]||[15,9,0,0];
  const M={
    neutral:`<path d="M-12 50 Q0 54 12 50" fill="none" stroke="#6a2a2a" stroke-width="5" stroke-linecap="round"/>`,
    relief:`<path d="M-20 44 Q0 66 20 44" fill="none" stroke="#6a2a2a" stroke-width="5" stroke-linecap="round"/>`,
    scared:`<ellipse cx="0" cy="53" rx="10" ry="13" fill="#4a1420"/><ellipse cx="0" cy="59" rx="6" ry="4" fill="#d9697a"/>`,
    shock:`<ellipse cx="0" cy="54" rx="14" ry="17" fill="#4a1420"/><ellipse cx="0" cy="62" rx="8" ry="5" fill="#d9697a"/><path d="M-9 41h18" stroke="#fff" stroke-width="4"/>`,
    think:`<path d="M-10 52 Q4 55 17 45" fill="none" stroke="#6a2a2a" stroke-width="5" stroke-linecap="round"/>`,
    grit:`<path d="M-20 44 H20 Q18 60 0 60 Q-18 60 -20 44Z" fill="#fff" stroke="#6a2a2a" stroke-width="4" stroke-linejoin="round"/><path d="M-18 52H18M-7 45V59M7 45V59" stroke="#c9c9c9" stroke-width="2"/>`,
    awk:`<path d="M-24 44 Q0 70 24 44 Z" fill="#fff" stroke="#6a2a2a" stroke-width="4" stroke-linejoin="round"/><path d="M-12 46V56M0 46V58M12 46V56" stroke="#c9c9c9" stroke-width="2"/>`
  }[ex]||'';
  const eye=sx=>{const up=(ex==='think'&&sx<0)?-9:0;return `<ellipse cx="${sx*28}" cy="6" rx="15" ry="${E[0]*bl}" fill="#fff"/>
   ${bl<1?'':`<circle cx="${sx*28+lx}" cy="${6+ly}" r="${E[1]}" fill="#6b4226"/><circle cx="${sx*28+lx}" cy="${6+ly}" r="${E[1]*.5}" fill="#111"/><circle cx="${sx*28+lx-3}" cy="${3+ly}" r="2.5" fill="#fff"/>`}
   <path d="M${sx*13} ${-18+E[2]+up} L${sx*46} ${-20+E[3]+up}" stroke="#2b1a12" stroke-width="7" stroke-linecap="round"/>`};
  const wave=o.wave?`<g transform="translate(128,210) rotate(${Math.sin(t*9)*10})"><path d="M0 0 L18 -118" stroke="url(#slv)" stroke-width="44" stroke-linecap="round"/><path d="M12 -100l12 -22" stroke="${MG}" stroke-width="44"/><circle cx="24" cy="-150" r="24" fill="url(#skinL)"/><path d="M11 -166V-186M22 -170V-192M33 -168V-188M43 -158V-174" stroke="#d69e72" stroke-width="10" stroke-linecap="round"/></g>`:'';
  return `<g transform="translate(${x},${y}) scale(${s})">
  ${wave}
  <rect x="-128" y="420" width="256" height="460" fill="#1d2670"/>
  <path d="M-128 440 C-130 250 -112 174 -58 150 L-26 138 H26 L58 150 C112 174 130 250 128 440Z" fill="url(#jkt)"/>
  <path d="M-128 440 C-130 250 -112 174 -58 150 C-92 200 -92 330 -90 440Z" fill="url(#slv)"/><path d="M128 440 C130 250 112 174 58 150 C92 200 92 330 90 440Z" fill="#8f88c4"/>
  <rect x="-128" y="430" width="38" height="450" fill="#d9d4f2"/><rect x="90" y="430" width="38" height="450" fill="#7f78b4"/>
  <path d="M-58 150 C-112 174 -130 250 -128 440" fill="none" stroke="${CY}" stroke-width="4" opacity=".55"/><path d="M58 150 C112 174 130 250 128 440" fill="none" stroke="${MG}" stroke-width="4" opacity=".6"/>
  <path d="M-30 140 L0 196 L30 140Z" fill="#f4f4f8"/>
  <path d="M-58 150 L-30 138 L0 200 L-14 214Z M58 150 L30 138 L0 200 L14 214Z" fill="#141a52"/><path d="M-52 156 L-10 208M52 156 L10 208" stroke="${MG}" stroke-width="4"/>
  <path d="M0 206V440" stroke="#0e1240" stroke-width="5"/>${[240,290,340,390].map(yy=>`<circle cx="0" cy="${yy}" r="5" fill="#cfd4ff"/>`).join('')}
  <circle cx="56" cy="268" r="22" fill="#f4f0ff"/><text x="56" y="280" text-anchor="middle" font-size="30" fill="#c4168c">L</text>
  <path d="M-54 148 Q0 202 54 148" fill="none" stroke="#15151f" stroke-width="12"/>
  ${[-1,1].map(sx=>`<rect x="${sx*62-17}" y="126" width="34" height="50" rx="12" fill="#1c1c2a"/><rect x="${sx*62-10}" y="134" width="20" height="34" rx="8" fill="none" stroke="${CY}" stroke-width="3" opacity=".8"/>`).join('')}
  <rect x="-22" y="66" width="44" height="76" fill="#b9825c"/><path d="M-22 84 Q0 110 22 84 V70 H-22Z" fill="#000" opacity=".25"/>
  <ellipse cx="-70" cy="10" rx="10" ry="16" fill="#c98f66"/><ellipse cx="70" cy="10" rx="10" ry="16" fill="#b98058"/>
  <ellipse cx="0" cy="0" rx="70" ry="82" fill="url(#skinL)"/>
  <path d="M-67 -22 Q-74 30 -50 64" fill="none" stroke="${CY}" stroke-width="4" opacity=".45" stroke-linecap="round"/><path d="M67 -22 Q74 30 50 64" fill="none" stroke="${MG}" stroke-width="4" opacity=".5" stroke-linecap="round"/>
  ${[[-64,-22,15],[-52,-34,14],[-70,-6,10],[64,-22,15],[52,-34,14],[70,-6,10],[-30,-38,13],[-8,-40,13],[14,-40,13],[34,-38,13]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#2b1a12"/>`).join('')}
  <path d="M-36 -44 q6 -6 12 0 M2 -46 q6 -6 12 0" stroke="#5a3a26" stroke-width="3" fill="none"/>
  <path d="M-76 -40 Q-82 -126 0 -128 Q82 -126 76 -40Z" fill="url(#beanie)"/>
  <rect x="-80" y="-62" width="160" height="28" rx="10" fill="#e0a41a"/>${[-60,-40,-20,0,20,40,60].map(xx=>`<path d="M${xx} -60V-36" stroke="#a87400" stroke-width="3" opacity=".6"/>`).join('')}
  <path d="M-46 -110 Q-16 -124 14 -120" stroke="#fff" stroke-width="6" fill="none" opacity=".4" stroke-linecap="round"/>
  ${eye(-1)}${eye(1)}
  <path d="M-4 24 Q0 34 7 26" fill="none" stroke="#a66e4c" stroke-width="4" stroke-linecap="round"/>
  ${[-44,-36,-40,36,44,40].map((xx,i)=>`<circle cx="${xx}" cy="${30+(i%3)*5}" r="2" fill="#a66e4c" opacity=".7"/>`).join('')}
  ${M}
  ${ex==='scared'||ex==='shock'||ex==='awk'?`<path d="M60 -8 q9 15 0 21 q-9 -6 0 -21" fill="#bfe9ff"/>`:''}
  </g>`;
}
// the old lady: frozen smile, glassy eyes that look straight ahead. o.turn = she looks at you, eyes glowing
function lady(x,y,s,o={}){
  const t=o.t||0, T=o.turn, g=T?.75+.25*Math.sin(t*5):0;
  const eye=sx=>T?`<circle cx="${sx*27}" cy="4" r="17" fill="#eaffff" filter="url(#glow)" opacity="${g}"/><circle cx="${sx*27}" cy="4" r="17" fill="#d4fbff"/><circle cx="${sx*27}" cy="4" r="3.5" fill="#06202a"/>`
    :`<ellipse cx="${sx*27}" cy="4" rx="14" ry="13" fill="#f4f0fa"/><circle cx="${sx*27-7}" cy="4" r="8" fill="#a9b7d6"/><circle cx="${sx*27-7}" cy="4" r="3" fill="#39415e"/>`;
  return `<g transform="translate(${x},${y}) scale(${s})">
  <g transform="translate(150,60)"><rect x="-9" y="0" width="18" height="800" rx="9" fill="#e0323c"/><rect x="-9" y="0" width="7" height="800" fill="#ff7a7a" opacity=".5"/><path d="M0 4 V-30 Q0 -62 -28 -62 Q-52 -62 -52 -36" fill="none" stroke="#3a2416" stroke-width="13" stroke-linecap="round"/></g>
  <rect x="-112" y="420" width="224" height="460" fill="#4a1c6a"/>
  <path d="M-112 440 C-114 268 -100 190 -52 156 L-24 140 H24 L52 156 C100 190 114 268 112 440Z" fill="url(#coat)"/>
  <path d="M-52 156 C-100 190 -114 268 -112 440" fill="none" stroke="${CY}" stroke-width="4" opacity=".5"/><path d="M52 156 C100 190 114 268 112 440" fill="none" stroke="${MG}" stroke-width="4" opacity=".6"/>
  <path d="M-56 154 L-22 138 L0 230 L-40 250Z M56 154 L22 138 L0 230 L40 250Z" fill="#8a3fb0" stroke="#3a1458" stroke-width="3"/>
  <path d="M0 232V440" stroke="#2a0e40" stroke-width="5"/><circle cx="0" cy="290" r="8" fill="#ffd23c"/><circle cx="0" cy="360" r="8" fill="#ffd23c"/>
  <circle cx="-48" cy="226" r="13" fill="#2ff3ff" stroke="#fff" stroke-width="3"/><circle cx="-52" cy="222" r="4" fill="#fff"/>
  <rect x="-19" y="66" width="38" height="78" fill="#a595ba"/><path d="M-19 82 Q0 106 19 82 V70 H-19Z" fill="#000" opacity=".25"/>
  ${[-30,-18,-6,6,18,30].map((xx,i)=>`<circle cx="${xx}" cy="${128+Math.abs(Math.abs(xx)-30)*.35}" r="7" fill="#fff8f0" stroke="#c9b8a0" stroke-width="1.5"/>`).join('')}
  <circle cx="0" cy="-106" r="36" fill="#d9d4e6"/><path d="M-22 -124 q20 -14 42 0" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/>
  <ellipse cx="0" cy="-10" rx="80" ry="88" fill="#cfc8de"/>
  <ellipse cx="0" cy="6" rx="66" ry="80" fill="url(#skinG)"/>
  <path d="M-63 -18 Q-70 30 -46 64" fill="none" stroke="${CY}" stroke-width="4" opacity=".4" stroke-linecap="round"/><path d="M63 -18 Q70 30 46 64" fill="none" stroke="${MG}" stroke-width="4" opacity=".5" stroke-linecap="round"/>
  <path d="M-68 -8 Q-62 -72 0 -74 Q62 -72 68 -8 Q44 -46 16 -50 Q0 -30 -18 -50 Q-46 -44 -68 -8Z" fill="#e4e0ee"/>
  <path d="M-40 -62 Q-10 -76 20 -68" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/>
  ${eye(-1)}${eye(1)}
  ${[-1,1].map(sx=>`<circle cx="${sx*27}" cy="4" r="21" fill="none" stroke="#e8c04a" stroke-width="4"/><path d="M${sx*12} -24 Q${sx*28} -32 ${sx*44} -22" stroke="#b9b0c8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${sx*52} 34 q${sx*8} 10 ${sx*2} 20" stroke="#8d7aa6" stroke-width="2.5" fill="none"/>`).join('')}
  <path d="M-6 4H6" stroke="#e8c04a" stroke-width="4"/>
  <path d="M-4 24 Q0 34 6 26" fill="none" stroke="#8d7aa6" stroke-width="4" stroke-linecap="round"/>
  ${T?`<path d="M-40 44 Q0 84 40 44 Q0 58 -40 44Z" fill="#fff" stroke="#7a1450" stroke-width="4" stroke-linejoin="round"/><path d="M-22 50V62M-8 52V68M8 52V68M22 50V62" stroke="#b8b8c8" stroke-width="2"/>`
     :`<path d="M-34 46 Q0 64 34 46" fill="none" stroke="#c4168c" stroke-width="7" stroke-linecap="round"/><path d="M-40 40 q-4 6 0 12 M40 40 q4 6 0 12" stroke="#8d7aa6" stroke-width="3" fill="none"/>`}
  <ellipse cx="-46" cy="36" rx="11" ry="7" fill="#e58ab0" opacity=".45"/><ellipse cx="46" cy="36" rx="11" ry="7" fill="#e58ab0" opacity=".45"/>
  </g>`;
}
// passengers seen from behind. kind 0..5, turn 0..1 (1 = face turned right round, glowing eyes)
function pax(x,y,s,kind,turn,t){
  const c=Math.cos(clamp(turn)*Math.PI), back=c>0, sx=Math.max(.12,Math.abs(c));
  const hairs=['#2a2440','#d9d4e6','#1f8a86','#b08a6e','#7a2a6a','#3a3050'][kind];
  const skin=['#8f7a9a','#c9b8d6','#9aa0c8','#a890b0','#b9a0c0','#9a88a8'][kind];
  let head;
  if(back){
    head=`<ellipse cx="0" cy="0" rx="30" ry="36" fill="${kind===3?skin:hairs}"/>`;
    if(kind===3) head+=`<ellipse cx="-30" cy="4" rx="5" ry="9" fill="${skin}"/><ellipse cx="30" cy="4" rx="5" ry="9" fill="${skin}"/><path d="M-22 14 Q0 26 22 14" stroke="#000" stroke-width="3" opacity=".2" fill="none"/>`;
    if(kind===4) head+=`<rect x="-32" y="-6" width="64" height="76" rx="22" fill="${hairs}"/>`;
  } else {
    head=`${kind===4?`<rect x="-34" y="-6" width="68" height="76" rx="22" fill="${hairs}"/>`:''}<ellipse cx="0" cy="0" rx="30" ry="36" fill="${kind===3?skin:hairs}"/><ellipse cx="0" cy="4" rx="26" ry="31" fill="url(#skinP)"/>
    <circle cx="-11" cy="0" r="7.5" fill="#eaffff" filter="url(#glow)"/><circle cx="11" cy="0" r="7.5" fill="#eaffff" filter="url(#glow)"/><circle cx="-11" cy="0" r="2" fill="#06202a"/><circle cx="11" cy="0" r="2" fill="#06202a"/>
    <path d="M-15 15 Q0 30 15 15 Q0 21 -15 15Z" fill="#fff" stroke="#3a2a5a" stroke-width="1.5"/>`;
  }
  const hat={0:`<ellipse cx="0" cy="-20" rx="46" ry="9" fill="#15102a"/><path d="M-27 -22 Q-28 -56 0 -56 Q28 -56 27 -22Z" fill="#241a44"/><rect x="-27" y="-30" width="54" height="7" fill="${MG}" opacity=".7"/>`,
    1:`<circle cx="0" cy="-38" r="15" fill="#e4e0ee"/>`,
    2:`<path d="M-38 30 Q-44 -44 0 -46 Q44 -44 38 30Z" fill="#1f8a86"/><path d="M-36 -4 Q-36 -52 0 -52 Q36 -52 36 -4" fill="none" stroke="#111" stroke-width="7"/><rect x="-46" y="-12" width="14" height="30" rx="6" fill="#111"/><rect x="32" y="-12" width="14" height="30" rx="6" fill="#111"/>${back?'':`<ellipse cx="0" cy="4" rx="24" ry="29" fill="url(#skinP)"/><circle cx="-10" cy="0" r="7" fill="#eaffff" filter="url(#glow)"/><circle cx="10" cy="0" r="7" fill="#eaffff" filter="url(#glow)"/><circle cx="-10" cy="0" r="2" fill="#06202a"/><circle cx="10" cy="0" r="2" fill="#06202a"/><path d="M-14 15 Q0 29 14 15 Q0 20 -14 15Z" fill="#fff"/>`}`,
    3:'',4:'',
    5:`<path d="M-33 -12 Q-36 -44 0 -44 Q36 -44 33 -12Z" fill="#4a3a2a"/><path d="M-34 -14 H34" stroke="#2a2018" stroke-width="5"/>`}[kind];
  return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-62 110 Q-64 52 -26 44 H26 Q64 52 62 110Z" fill="${['#2a2440','#6e2f96','#1f8a86','#3a4a7a','#8a2a5a','#4a4030'][kind]}"/>
  <rect x="-10" y="26" width="20" height="24" fill="${skin}"/>
  <g transform="scale(${sx},1)">${head}${hat}</g>
  ${back?`<path d="M-28 -8 Q-34 12 -22 30" fill="none" stroke="${CY}" stroke-width="2.5" opacity=".5"/><path d="M28 -8 Q34 12 22 30" fill="none" stroke="${MG}" stroke-width="2.5" opacity=".5"/>`:''}
  </g>`;
}
function seatBack(x,y,s,o={}){
  return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-66" y="0" width="132" height="260" rx="20" fill="url(#seat)"/><rect x="-66" y="0" width="132" height="260" rx="20" fill="url(#fabric)"/>
  <rect x="-66" y="0" width="132" height="14" rx="7" fill="#7a62e0" opacity=".7"/><rect x="-66" y="120" width="132" height="140" fill="#000" opacity=".25"/>
  <path d="M${o.side*40} -2 q${o.side*24} -22 ${o.side*26} 10" fill="none" stroke="#ffd23c" stroke-width="7" stroke-linecap="round"/>
  ${o.n13?`<rect x="-26" y="34" width="52" height="34" rx="6" fill="#e8c04a" stroke="#7a5a00" stroke-width="3"/><text x="0" y="60" text-anchor="middle" font-size="26" fill="#2a1a00">13</text>`:''}</g>`;
}
// driver from behind (cap, grey hair, uniform)
function driverBack(x,y,s,t){
  return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-128 330 C-130 200 -112 150 -58 126 L-24 112 H24 L58 126 C112 150 130 200 128 330Z" fill="url(#uni)"/>
  <path d="M-58 126 C-112 150 -130 200 -128 330" fill="none" stroke="${CY}" stroke-width="4" opacity=".6"/><path d="M58 126 C112 150 130 200 128 330" fill="none" stroke="${MG}" stroke-width="4" opacity=".7"/>
  <rect x="-106" y="136" width="52" height="16" rx="5" fill="#e8c04a" transform="rotate(-18 -80 144)"/><rect x="54" y="136" width="52" height="16" rx="5" fill="#e8c04a" transform="rotate(18 80 144)"/>
  <path d="M-34 112 Q0 132 34 112 V124 Q0 146 -34 124Z" fill="#f4f4f8"/>
  <rect x="-22" y="56" width="44" height="64" fill="#b08f84"/>
  <ellipse cx="-68" cy="6" rx="10" ry="17" fill="#c9a696"/><ellipse cx="68" cy="6" rx="10" ry="17" fill="#b9968a"/>
  <ellipse cx="0" cy="0" rx="66" ry="78" fill="#c0bccb"/>
  <path d="M-64 14 Q-60 70 0 74 Q60 70 64 14Z" fill="#a9a5b8"/><path d="M-40 30v30M-20 36v32M0 38v34M20 36v32M40 30v30" stroke="#8d899c" stroke-width="3" opacity=".7"/>
  <path d="M-74 -22 Q-80 -102 0 -104 Q80 -102 74 -22 Q0 -4 -74 -22Z" fill="#1a2250"/>
  <path d="M-76 -30 Q0 -10 76 -30 V-14 Q0 8 -76 -14Z" fill="#0d1230"/><path d="M-76 -27 Q0 -7 76 -27" fill="none" stroke="#e8c04a" stroke-width="4"/>
  <path d="M-44 -86 Q-14 -100 16 -96" stroke="#fff" stroke-width="5" fill="none" opacity=".3" stroke-linecap="round"/>
  <path d="M-62 -40 Q-70 20 -48 56" fill="none" stroke="${CY}" stroke-width="3.5" opacity=".45"/><path d="M62 -40 Q70 20 48 56" fill="none" stroke="${MG}" stroke-width="3.5" opacity=".55"/>
  </g>`;
}

/* ================= sets ================= */
// seat by the window: wall, big side window with the city sliding by, seat back, pole in front
function sideBg(t,o={}){
  const dk=o.dark?.35:1, sp=o.speed===undefined?1:o.speed, swx=-260+wrap(t*.42,1)*1000;
  return `<rect width="540" height="960" fill="url(#wallV)"/>
  <svg x="24" y="206" width="492" height="300" viewBox="0 0 492 300">${city(t,492,300,{speed:sp,fog:o.fog})}</svg>
  <path d="M40 230 L200 230 L120 490 L40 490Z M300 230 L360 230 L280 490 L220 490Z" fill="#fff" opacity=".05"/>
  <path fill-rule="evenodd" d="M0 150H540V540H0Z ${rr(36,218,468,276,30)}" fill="url(#frame)"/>
  <path d="${rr(36,218,468,276,30)}" fill="none" stroke="#0d0824" stroke-width="8"/><path d="${rr(30,212,480,288,34)}" fill="none" stroke="#5a48b0" stroke-width="2" opacity=".7"/>
  <rect width="540" height="150" fill="#0c0722"/><rect y="142" width="540" height="8" fill="${CY}" opacity="${.75*dk*flick(t,.96)}"/>${blob(270,150,330,70,'gC',.3*dk)}
  <rect x="-10" y="176" width="560" height="11" rx="5" fill="url(#poleH)"/>
  ${[86,270,454].map((xx,i)=>`<g transform="translate(${xx},186) rotate(${Math.sin(t*1.9+i*1.3)*6*(sp?1:.2)})"><path d="M0 0V34" stroke="#2a2a3a" stroke-width="7"/><rect x="-17" y="34" width="34" height="32" rx="10" fill="none" stroke="#ffd23c" stroke-width="7"/></g>`).join('')}
  <rect y="540" width="540" height="420" fill="url(#seatD)"/><rect y="548" width="540" height="6" fill="${MG}" opacity="${.8*dk}"/>${blob(270,552,330,50,'gM',.28*dk)}
  <rect x="96" y="452" width="348" height="560" rx="54" fill="url(#seat)" filter="url(#shadow)"/><rect x="96" y="452" width="348" height="560" rx="54" fill="url(#fabric)"/><rect x="96" y="452" width="348" height="18" rx="9" fill="#8a72f0" opacity=".6"/>
  ${sp?`<path d="M${swx} 150 h110 l-170 810 h-110Z" fill="#fff" opacity=".06"/>`:''}
  ${o.dark?'<rect width="540" height="960" fill="#05020f" opacity=".5"/>':''}`;
}
const sideFg=(t)=>`<rect x="486" y="0" width="30" height="960" fill="url(#pole)"/><rect x="486" y="0" width="30" height="960" fill="#0a0618" opacity=".35"/>
  <rect x="-40" y="780" width="250" height="220" rx="40" fill="#0d0824" opacity=".9"/>${motes(t,14,'#cfe9ff')}`;

SC.leo=(u,d,p,t)=>{
  const lk=p.look===undefined?Math.sin(t*.8)*3:p.look;
  return `${sideBg(t,p)}${leo(270,392+Math.sin(t*2.3)*2,.92,p.ex||'neutral',{t,look:lk,lookY:p.lookY||0,wave:p.wave})}${sideFg(t)}
  ${p.q?`<g transform="translate(424,300) rotate(${12+Math.sin(t*3)*4}) scale(${pop(u*2.5)})"><text y="40" text-anchor="middle" font-size="120" fill="${CY}" filter="url(#glow)">?</text></g>`:''}`;
};
SC.lady=(u,d,p,t)=>{
  const T=p.turn&&u>(p.at===undefined?.5:p.at);
  return `${sideBg(t,{...p,dark:p.dark||T})}${lady(260,400,.95,{t,turn:T})}${T?blob(260,400,240,240,'gC',.22):''}${sideFg(t)}`;
};

// the aisle seen from the back row. p.turn: true = everyone looks back at you, 'back' = heads snap forward again
// p.gone = [indexes] of passengers who left, p.seat13 = spotlight on the empty seat, p.dark
const PAXMAP=[[2,null,null,0],[4,5,3,1],[5,0,null,4],[3,1,2,null]];
function aisle(t,u,p){
  const dk=p.dark?.35:1, fl=flick(t,.94)*dk, gone=p.gone||[];
  let rows='', idx=0;
  const S=[1,.68,.47,.33];
  for(let r=3;r>=0;r--){
    const s=S[r], top=340+190*s; let base=0; for(let q=0;q<r;q++) base+=PAXMAP[q].filter(v=>v!==null).length;
    const xs=[270-218*s,270-100*s,270+100*s,270+218*s];
    let n=base;
    PAXMAP[r].forEach((k,i)=>{
      const is13=r===0&&i===1;
      if(k!==null){ const id=n++; if(!gone.includes(id)){
        const del=.25+id*.05, tu=p.turn==='back'?1-ease((u-del)/.2):p.turn?ease((u-del)/.2):0;
        rows+=pax(xs[i],top-30*s,1.22*s,k,tu,t);} }
      rows+=seatBack(xs[i],top,s,{side:i<2?1:-1,n13:is13&&p.seat13});
      if(is13&&p.seat13) rows+=`<path d="M${xs[i]-16} 120 L${xs[i]-84} ${top+150} H${xs[i]+84} L${xs[i]+16} 120Z" fill="url(#beamC)" opacity="${.75+.15*Math.sin(t*5)}"/>${blob(xs[i],top+40,130,110,'gC',.55)}<path d="${rr(xs[i]-66,top,132,260,20)}" fill="none" stroke="#eaffff" stroke-width="3" opacity=".8"/><rect x="${xs[i]-32}" y="${top+30}" width="64" height="42" rx="7" fill="#ffd23c" stroke="#7a5a00" stroke-width="3"/><text x="${xs[i]}" y="${top+63}" text-anchor="middle" font-size="32" fill="#2a1a00">13</text>`;
    });
    if(r===0) rows+=`<rect x="${270-44*s-4*s}" y="${340-172*s}" width="${8*s}" height="${172*s+196*s}" fill="url(#pole)"/><rect x="${270+44*s-4*s}" y="${340-172*s}" width="${8*s}" height="${172*s+196*s}" fill="url(#pole)"/>`;
    rows+=`<rect x="0" y="${340-200*s}" width="540" height="${700*s}" fill="#0a0618" opacity="${r===3?.18:r===2?.1:.03}"/>`;
  }
  const win=i=>{const a=[[8,196,84,262,84,430,8,500],[100,276,146,306,146,414,100,444],[156,312,180,326,180,404,156,418]][i], pulse=.5+.5*Math.sin(t*3.2-i*1.1);
    return `<path d="M${a[0]} ${a[1]}L${a[2]} ${a[3]}V${a[5]}L${a[6]} ${a[7]}Z" fill="url(#sky)"/><path d="M${a[0]} ${a[1]}L${a[2]} ${a[3]}V${a[5]}L${a[6]} ${a[7]}Z" fill="${i%2?CY:MG}" opacity="${.12+.25*pulse}"/><path d="M${a[0]} ${a[1]}L${a[2]} ${a[3]}V${a[5]}L${a[6]} ${a[7]}Z" fill="none" stroke="#3b2a7a" stroke-width="4"/>`};
  const wall=`<path d="M0 100 L190 290 V440 L0 780Z" fill="url(#wallV)"/>${[0,1,2].map(win).join('')}`;
  return `<rect width="540" height="960" fill="#0a0618"/>
  <path d="M0 0H540V100L350 290H190L0 100Z" fill="#120a30"/>
  ${wall}<g transform="translate(540,0) scale(-1,1)">${wall}</g>
  <path d="M190 440H350L540 780V960H0V780Z" fill="url(#floorB)"/>
  <path d="M232 440L60 960M308 440L480 960" stroke="#ffd23c" stroke-width="3" opacity=".35"/>
  <path d="M258 440L200 960H340L282 440Z" fill="${CY}" opacity="${.07*fl}"/>
  <rect x="190" y="290" width="160" height="150" fill="#150c38"/>
  <svg x="200" y="322" width="140" height="84" viewBox="0 0 280 168">${city(t,280,168,{speed:.5})}</svg><rect x="200" y="322" width="140" height="84" fill="none" stroke="#2b1d5e" stroke-width="4"/>
  <path d="M270 322V406" stroke="#2b1d5e" stroke-width="3"/>
  ${led(204,294,132,24,[p.sign||'13 LAST BUS'],AM,{on:flick(t,.95)})}${blob(270,300,120,40,'gA',.35*dk)}
  <path d="M212 440V378a16 16 0 0 1 32 0V440Z" fill="#0d1230"/><circle cx="228" cy="372" r="11" fill="#1a2250"/><rect x="215" y="366" width="26" height="5" fill="#0d1230"/>
  <rect x="248" y="350" width="4" height="90" fill="url(#pole)"/>
  <path d="M120 108L226 290M420 108L314 290" stroke="#eaffff" stroke-width="7" opacity="${fl}" stroke-linecap="round"/><path d="M120 108L226 290M420 108L314 290" stroke="${CY}" stroke-width="18" opacity="${fl*.25}" stroke-linecap="round" filter="url(#blur)"/>
  ${rows}
  ${seatBack(92,650,1.5,{side:1})}${seatBack(448,650,1.5,{side:-1})}<rect y="640" width="540" height="320" fill="#05020f" opacity=".45"/>
  ${p.dark?`<rect width="540" height="960" fill="#05020f" opacity=".28"/>`:''}
  ${motes(t,16,'#cfe9ff')}`;
}
SC.aisle=(u,d,p,t)=>aisle(t,u,p);

// the driver from behind, the road ahead, his face only in the mirror. p.talk, p.glow (eyes), p.dark
function roadAhead(t,w,h){
  const vx=w/2, vy=h*.46; let s=`<rect width="${w}" height="${h}" fill="url(#sky)"/>`;
  for(let i=0;i<6;i++){const z=wrap(i/6+t*.18,1), k=z*z, x=vx-40-k*(w*.62), bh=30+k*h*.8, bw=30+k*120, col=[MG,CY,VI,AM,CY,MG][i];
    s+=`<rect x="${x-bw}" y="${vy-bh*.7}" width="${bw}" height="${bh}" fill="#150c3a"/><rect x="${x-bw*.8}" y="${vy-bh*.45}" width="${bw*.6}" height="${bh*.16}" fill="${col}" opacity=".85"/>
    <rect x="${w-x}" y="${vy-bh*.7}" width="${bw}" height="${bh}" fill="#120a32"/><rect x="${w-x+bw*.2}" y="${vy-bh*.5}" width="${bw*.6}" height="${bh*.16}" fill="${[CY,MG,AM,VI,MG,CY][i]}" opacity=".85"/>`;}
  s+=`<path d="M${vx-14} ${vy}H${vx+14}L${w+60} ${h}H-60Z" fill="url(#road)"/>`;
  for(let i=0;i<5;i++){const z=wrap(i/5+t*.9,1), k=z*z, y=vy+k*(h-vy); s+=`<rect x="${vx-3-k*8}" y="${y}" width="${6+k*16}" height="${6+k*40}" fill="#fff" opacity="${.25+.5*k}"/>`;}
  s+=`<path d="M${vx-10} ${vy}L${vx-90} ${h}H${vx-190}Z" fill="${MG}" opacity=".14"/><path d="M${vx+10} ${vy}L${vx+90} ${h}H${vx+190}Z" fill="${CY}" opacity=".14"/>`;
  for(let i=0;i<3;i++){const z=wrap(i/3+t*.3,1), k=z*z, x=vx+30+k*w*.5, y=vy-20-k*h*.42; s+=`${blob(x,y,10+k*70,8+k*50,'gA',.9)}<circle cx="${x}" cy="${y}" r="${2+k*7}" fill="#fff3c4"/>`;}
  return s+blob(vx,vy,w*.4,h*.2,'gM',.35)+rain(t,w,h);
}
function mirror(x,y,t,o={}){
  const m=o.talk?Math.abs(Math.sin(t*11))*9:0, g=o.glow?1:.75;
  return `<g transform="translate(${x},${y}) rotate(-3)" filter="url(#shadow)"><path d="M0 -42V-70" stroke="#23264a" stroke-width="10"/>
  <rect x="-92" y="-46" width="184" height="96" rx="18" fill="#090616" stroke="url(#metal)" stroke-width="7"/>
  <svg x="-86" y="-40" width="172" height="84" viewBox="-86 -40 172 84"><rect x="-86" y="-40" width="172" height="84" fill="#1a1040"/>${blob(40,-10,90,60,'gM',.4)}
   <ellipse cx="0" cy="14" rx="50" ry="60" fill="#b9a6a0"/><ellipse cx="0" cy="-4" rx="50" ry="26" fill="#000" opacity=".65"/>
   <path d="M-62 -18 Q0 -34 62 -18 V-44 H-62Z" fill="#0d1230"/><path d="M-62 -18 Q0 -34 62 -18" fill="none" stroke="#e8c04a" stroke-width="3"/>
   <circle cx="-18" cy="-2" r="5" fill="${AM}" filter="url(#glow)" opacity="${g}"/><circle cx="18" cy="-2" r="5" fill="${AM}" filter="url(#glow)" opacity="${g}"/>
   <path d="M-28 20 Q0 ${38+m} 28 20 Q0 ${27+m*.3} -28 20Z" fill="#fff" stroke="#3a2416" stroke-width="2"/><path d="M-14 24V${30+m*.5}M0 25V${32+m*.6}M14 24V${30+m*.5}" stroke="#b8b8b8" stroke-width="1.5"/></svg>
  <path d="M-70 -34 L-30 -34 L-60 40 L-84 40Z" fill="#fff" opacity=".08"/></g>`;
}
SC.driver=(u,d,p,t)=>{
  const talk=p.talk, bob=Math.sin(t*2.1)*2;
  return `<rect width="540" height="960" fill="#0a0618"/>
  <svg x="14" y="176" width="512" height="372" viewBox="0 0 512 372">${roadAhead(t,512,372)}</svg>
  <path fill-rule="evenodd" d="M0 0H540V600H0Z ${rr(22,184,496,356,26)}" fill="#130b30"/><path d="${rr(22,184,496,356,26)}" fill="none" stroke="#3b2a7a" stroke-width="5"/>
  <path d="M270 184V540" stroke="#130b30" stroke-width="10"/>
  <g transform="rotate(${-24+Math.sin(t*2.6)*20} 150 548)"><path d="M150 548V330" stroke="#090616" stroke-width="7" stroke-linecap="round"/></g>
  <g transform="rotate(${-24+Math.sin(t*2.6)*20} 400 548)"><path d="M400 548V330" stroke="#090616" stroke-width="7" stroke-linecap="round"/></g>
  ${led(120,150,300,30,[p.sign||'13  LAST BUS  13'],AM,{on:flick(t,.95)})}${blob(270,176,220,50,'gA',.3)}
  <path d="M0 548H540V960H0Z" fill="url(#seatD)"/><path d="M0 548H540" stroke="#5a48b0" stroke-width="3"/>
  ${[70,118].map((xx,i)=>`<circle cx="${xx}" cy="590" r="20" fill="#090616" stroke="${CY}" stroke-width="3"/><path d="M${xx} 590L${xx+Math.cos(t*.7+i)*13} ${590-Math.abs(Math.sin(t*.7+i))*13}" stroke="${MG}" stroke-width="3" stroke-linecap="round"/>`).join('')}${blob(94,590,80,40,'gC',.25)}
  <g filter="url(#shadow)"><rect x="410" y="520" width="104" height="150" rx="12" fill="url(#metal)"/><rect x="424" y="534" width="76" height="34" rx="4" fill="#06140c"/><text x="462" y="558" text-anchor="middle" font-size="18" fill="#5dff9a" style="${MONO}">TICKET</text><rect x="430" y="590" width="64" height="8" rx="4" fill="#090616"/><circle cx="436" cy="630" r="8" fill="${MG}"/><circle cx="462" cy="630" r="8" fill="${CY}"/><circle cx="488" cy="630" r="8" fill="${AM}"/></g>
  <g transform="translate(232,640)"><ellipse cx="0" cy="0" rx="150" ry="120" fill="none" stroke="#090616" stroke-width="24"/><ellipse cx="0" cy="0" rx="150" ry="120" fill="none" stroke="#3b2a7a" stroke-width="3"/></g>
  ${mirror(392,262,t,{talk,glow:p.glow})}
  ${driverBack(232,440+bob,.88,t)}
  <rect x="80" y="640" width="304" height="400" rx="40" fill="#1a1040" filter="url(#shadow)"/><rect x="80" y="640" width="304" height="400" rx="40" fill="url(#fabric)" opacity=".5"/>
  ${talk?[0,1,2].map(i=>`<path d="M${322+i*16} ${392-i*10} q14 18 0 36" fill="none" stroke="#ffd08a" stroke-width="4" stroke-linecap="round" opacity="${.2+.6*Math.abs(Math.sin(t*9-i))}"/>`).join(''):''}
  ${p.dark?`<rect width="540" height="960" fill="#05020f" opacity=".5"/>${mirror(392,262,t,{talk,glow:true})}${blob(392,262,150,90,'gA',.4)}`:''}
  ${motes(t,12,'#cfe9ff')}`;
};

// LED destination sign, close. p.lines [..], p.col 'amber'|'red'|'cyan', p.type (letters appear), p.glitch, p.rear (back of the bus)
SC.sign=(u,d,p,t)=>{
  const col={amber:AM,red:'#ff4a3c',cyan:CY}[p.col||'amber'], gid={amber:'gA',red:'gR',cyan:'gC'}[p.col||'amber'];
  const gl=p.glitch&&rnd(Math.floor(t*12))>.6, n=p.lines.join('').length;
  const chars=p.type?(u-.15)*Math.max(30,n/(d*.4)):undefined;
  const on=gl?.4:flick(t,.96);
  const surround=p.rear?
   `<rect width="540" height="960" fill="url(#sky)"/>${blob(270,900,400,200,'gM',.3)}
    <path d="M-20 180H560V960H-20Z" fill="url(#busBody)"/><rect x="-20" y="180" width="580" height="10" fill="#8a72f0"/>
    <rect x="30" y="520" width="480" height="230" rx="22" fill="url(#glass)" stroke="#0d0824" stroke-width="8"/>
    ${[110,200,300,390,460].map((xx,i)=>`<ellipse cx="${xx}" cy="${700-(i%2)*14}" rx="28" ry="34" fill="#070412"/><circle cx="${xx-9}" cy="${694-(i%2)*14}" r="4" fill="#eaffff" filter="url(#glow)"/><circle cx="${xx+9}" cy="${694-(i%2)*14}" r="4" fill="#eaffff" filter="url(#glow)"/>`).join('')}
    <rect x="30" y="520" width="480" height="14" fill="${CY}" opacity=".25"/>
    ${blob(40,860,150,110,'gR',.9)}${blob(500,860,150,110,'gR',.9)}<rect x="10" y="830" width="80" height="50" rx="10" fill="#ff3a3a"/><rect x="450" y="830" width="80" height="50" rx="10" fill="#ff3a3a"/>`
   :`<rect width="540" height="960" fill="#0c0722"/>
    <path d="M0 0H540V210H0Z" fill="#150c38"/>${[60,180,300,420].map(xx=>`<circle cx="${xx}" cy="196" r="4" fill="#5a48b0"/><circle cx="${xx+60}" cy="196" r="4" fill="#5a48b0"/>`).join('')}
    <rect x="60" y="150" width="420" height="10" rx="5" fill="#eaffff" opacity="${flick(t,.93)}"/>${blob(270,160,300,60,'gC',.35)}
    <svg x="20" y="510" width="500" height="300" viewBox="0 0 512 372" preserveAspectRatio="xMidYMin slice">${roadAhead(t,512,372)}</svg>
    <path fill-rule="evenodd" d="M0 480H540V960H0Z ${rr(28,516,484,500,24)}" fill="#130b30"/><path d="M270 516V960" stroke="#130b30" stroke-width="10"/>
    ${driverBack(150,790,.8,t)}`;
  return `${surround}
  <g transform="translate(${gl?rnd(t*40)*10-5:0},0)" filter="url(#shadow)">
   <rect x="34" y="246" width="472" height="236" rx="18" fill="url(#metal)"/><rect x="46" y="258" width="448" height="212" rx="10" fill="#050208"/>
   ${led(54,266,432,196,p.lines,col,{on,chars,jx:gl?rnd(t*31)*14-7:0})}
   <path d="M60 270 L200 270 L130 460 L60 460Z" fill="#fff" opacity=".035"/>
   <circle cx="48" cy="254" r="4" fill="#c9cee8"/><circle cx="492" cy="254" r="4" fill="#c9cee8"/><circle cx="48" cy="474" r="4" fill="#c9cee8"/><circle cx="492" cy="474" r="4" fill="#c9cee8"/>
  </g>
  ${blob(270,364,360,220,gid,.3*on)}<path d="M54 482 L-40 760 H580 L486 482Z" fill="${col}" opacity="${.06*on}"/>
  ${p.rear?'':motes(t,12,'#ffe0a0')}`;
};

// stop button on the pole. p.press = a finger comes in and pushes it, p.lit = already lit, p.dead = light goes out again
function hand(x,y,rot,a){   // fingertip at 0,0 ; chunky, short finger
  return `<g transform="translate(${x},${y}) rotate(${rot})" filter="url(#shadow)">
  <path d="M130 112 L400 330" stroke="url(#slv)" stroke-width="96" stroke-linecap="round"/><path d="M150 128 L176 150" stroke="${MG}" stroke-width="100"/><path d="M190 162 L400 330" stroke="#000" stroke-width="96" opacity=".12"/>
  <ellipse cx="104" cy="86" rx="54" ry="46" fill="url(#skinL)"/>
  <path d="M14 12 L66 52" stroke="#e3b088" stroke-width="30" stroke-linecap="round"/><path d="M8 6 l10 8" stroke="#f6d2b0" stroke-width="18" stroke-linecap="round"/>
  <path d="M64 96 q-14 10 -4 26 M84 110 q-12 12 0 26 M108 118 q-8 14 6 24" fill="none" stroke="#a66e4c" stroke-width="5" stroke-linecap="round"/>
  <path d="M70 46 q30 -12 56 4" fill="none" stroke="#a66e4c" stroke-width="4" opacity=".6"/>
  <path d="M96 44 L62 22" stroke="#d69e72" stroke-width="26" stroke-linecap="round"/></g>`;
}
function buttonArt(t,u,p){
  const a=p.press?ease((u-.45)/.3):0, pressed=p.press&&u>.75, lit=(p.lit||pressed)&&!(p.dead&&u>p.dead);
  const push=pressed?4:0;
  return `<rect width="540" height="960" fill="url(#wallV)"/>
  <svg x="300" y="160" width="260" height="420" viewBox="0 0 260 420">${city(t,260,420,{speed:1})}</svg><rect x="300" y="160" width="260" height="420" fill="none" stroke="url(#frame)" stroke-width="26"/>
  <rect y="580" width="540" height="380" fill="url(#seatD)"/>
  ${[[70,250,60,'gM'],[150,610,90,'gC'],[40,470,50,'gA'],[250,180,40,'gC'],[400,700,80,'gM']].map((b,i)=>blob(b[0]+Math.sin(t+i)*6,b[1],b[2],b[2],b[3],.35)).join('')}
  <g opacity=".7" filter="url(#blur)"><rect x="-30" y="520" width="170" height="400" rx="30" fill="url(#seat)"/><ellipse cx="50" cy="470" rx="40" ry="48" fill="#241a44"/></g>
  <rect x="196" y="0" width="48" height="960" fill="url(#pole)" filter="url(#shadow)"/><rect x="204" y="0" width="8" height="960" fill="#fff" opacity=".35"/>
  <g filter="url(#shadow)"><rect x="136" y="300" width="168" height="200" rx="26" fill="#d8262c"/><rect x="136" y="300" width="168" height="200" rx="26" fill="none" stroke="#7a0c12" stroke-width="5"/>
  <path d="M150 316 Q220 300 290 316" stroke="#ff8a8a" stroke-width="6" fill="none" opacity=".7" stroke-linecap="round"/>
  <text x="220" y="476" text-anchor="middle" font-size="20" fill="#ffd0d0">PRESS TO STOP</text></g>
  ${lit?blob(220,388,150,150,'gR',.8+.2*Math.sin(t*8)):''}
  <circle cx="220" cy="388" r="62" fill="#3a0a0e"/><circle cx="220" cy="388" r="62" fill="none" stroke="${lit?'#fff':'#5a1a1e'}" stroke-width="5" ${lit?'filter="url(#glow)"':''}/>
  <circle cx="220" cy="${384+push}" r="52" fill="${lit?'#ff5a4c':'#b81c22'}"/><ellipse cx="206" cy="${366+push}" rx="24" ry="13" fill="#fff" opacity=".25"/>
  <text x="220" y="${398+push}" text-anchor="middle" font-size="32" fill="#fff">STOP</text>
  ${pressed&&u<1.4?[0,1].map(i=>`<circle cx="220" cy="388" r="${70+(u-.75)*160+i*26}" fill="none" stroke="#fff" stroke-width="4" opacity="${clamp(1-(u-.75)*1.6)}"/>`).join(''):''}
  ${p.press?hand(232+(1-a)*260,402+(1-a)*200,0,a):''}
  ${motes(t,12,'#cfe9ff')}`;
}
SC.button=(u,d,p,t)=>buttonArt(t,u,p);

// looking out of the side window. p.view 'cinema' (stopped, man walks into the light) | 'harbor' (your stop slides past) | 'dark'
function cinema(t,u,p){
  const walk=clamp((u-.6)/3), mx=150+walk*110, ms=1-walk*.3;
  return `<rect width="460" height="420" fill="url(#sky)"/>
  <rect x="60" y="40" width="340" height="330" fill="#1a0f44"/><path d="M60 40 L230 0 L400 40Z" fill="#241458"/>
  <rect x="210" y="4" width="40" height="150" fill="#0d0824"/>${'STAR'.split('').map((c,i)=>`<text x="230" y="${40+i*34}" text-anchor="middle" font-size="30" fill="${MG}" filter="url(#glow)" opacity="${flick(t+i,.9)}">${c}</text>`).join('')}
  <rect x="40" y="160" width="380" height="74" rx="8" fill="#0d0824" stroke="${CY}" stroke-width="4"/>
  <text x="230" y="212" text-anchor="middle" font-size="42" fill="#fff8dc" filter="url(#glow)">STARLIGHT</text>
  ${Array.from({length:16},(_,i)=>`<circle cx="${52+i*23.7}" cy="244" r="5" fill="${Math.floor(t*6+i)%3?'#ffe08a':'#6a4a10'}"/>`).join('')}
  <rect x="150" y="262" width="160" height="110" fill="#fff3c4"/>${blob(230,320,230,150,'gW',.85)}<path d="M230 262V372" stroke="#c9a85a" stroke-width="4"/>
  <rect x="76" y="270" width="54" height="80" fill="#2a1a5a" stroke="${MG}" stroke-width="3"/><rect x="330" y="270" width="54" height="80" fill="#2a1a5a" stroke="${MG}" stroke-width="3"/>
  <path d="M0 370H460V420H0Z" fill="#0d0824"/><path d="M150 372 L90 420 H370 L310 372Z" fill="#fff3c4" opacity=".4"/>
  <g transform="translate(${mx},${352-walk*14}) scale(${ms})"><ellipse cx="0" cy="34" rx="34" ry="7" fill="#000" opacity=".5"/><path d="M-22 30 Q-24 -36 -12 -44 H12 Q24 -36 22 30Z" fill="#090616"/><ellipse cx="0" cy="-62" rx="15" ry="18" fill="#090616"/><ellipse cx="0" cy="-74" rx="26" ry="5" fill="#090616"/><path d="M-14 -74 Q-14 -94 0 -94 Q14 -94 14 -74Z" fill="#090616"/></g>
  ${rain(t,460,420)}`;
}
function harbor(t,u,d){
  const x=560-clamp(u/Math.max(d,2.2))*900;
  return `${city(t,460,420,{speed:1.6})}
  <g transform="translate(${x},0)"><rect x="-10" y="150" width="12" height="270" fill="url(#pole)"/><rect x="-120" y="60" width="230" height="96" rx="12" fill="#0d1a4a" stroke="${CY}" stroke-width="5" filter="url(#shadow)"/>
  <text x="-5" y="100" text-anchor="middle" font-size="30" fill="#fff">HARBOR ST</text><text x="-5" y="138" text-anchor="middle" font-size="26" fill="${CY}">BUS STOP</text>
  <rect x="130" y="210" width="170" height="210" rx="8" fill="#bffbff" opacity=".14" stroke="#8ff8ff" stroke-width="4"/><rect x="120" y="198" width="190" height="14" fill="#3b2a7a"/>${blob(215,230,120,70,'gC',.5)}</g>
  ${[0,1,2,3,4].map(i=>`<rect x="${wrap(i*140-t*900,700)-120}" y="${70+i*70}" width="110" height="3" fill="#fff" opacity=".3"/>`).join('')}`;
}
SC.window=(u,d,p,t)=>{
  const v=p.view||'cinema';
  const inner=v==='cinema'?cinema(t,u,p):v==='harbor'?harbor(t,u,d):`${city(t,460,420,{speed:1,fog:.55})}<rect width="460" height="420" fill="#0a0618" opacity=".55"/>`;
  return `<rect width="540" height="960" fill="url(#wallV)"/>
  <svg x="40" y="190" width="460" height="420" viewBox="0 0 460 420">${inner}</svg>
  <path d="M60 210 L220 210 L120 600 L60 600Z M300 210 L350 210 L250 600 L200 600Z" fill="#fff" opacity=".05"/>
  <path fill-rule="evenodd" d="M0 0H540V960H0Z ${rr(52,202,436,396,34)}" fill="url(#frame)"/>
  <path d="${rr(52,202,436,396,34)}" fill="none" stroke="#0d0824" stroke-width="9"/><path d="${rr(44,194,452,412,40)}" fill="none" stroke="#5a48b0" stroke-width="2" opacity=".7"/>
  <rect width="540" height="150" fill="#0c0722"/><rect y="146" width="540" height="7" fill="${CY}" opacity="${.7*flick(t,.95)}"/>${blob(270,150,330,60,'gC',.28)}
  ${v==='cinema'?blob(270,470,300,220,'gW',.22):''}
  <rect y="640" width="540" height="320" fill="url(#seatD)"/><rect y="640" width="540" height="6" fill="${MG}" opacity=".8"/>${blob(270,644,330,50,'gM',.28)}
  <rect x="330" y="560" width="250" height="460" rx="44" fill="url(#seat)" filter="url(#shadow)"/><rect x="330" y="560" width="250" height="460" rx="44" fill="url(#fabric)"/>
  <rect x="20" y="0" width="26" height="960" fill="url(#pole)"/><rect x="20" y="0" width="26" height="960" fill="#0a0618" opacity=".35"/>
  ${motes(t,14,'#cfe9ff')}`;
};

// phone with the transit app. p.title, p.rows=[{t,sub,c:'ok'|'bad'|'home'|'dim',at}], p.banner, p.bcol, p.bat
SC.phone=(u,d,p,t)=>{
  let y=330, out='';
  (p.rows||[]).forEach((r,i)=>{const a=clamp((u-(r.at||0))*4), col={ok:'#eaffff',bad:'#ff6a5a',home:CY,dim:'#7a7a9a'}[r.c||'ok'];
    out+=`<g opacity="${a}"><circle cx="136" cy="${y}" r="13" fill="#120a2a" stroke="${col}" stroke-width="6"/>${r.c==='home'?`<circle cx="136" cy="${y}" r="6" fill="${CY}"/>`:''}
    <text x="164" y="${y+10}" font-size="28" fill="${col}">${esc(r.t)}</text>${r.sub?`<text x="164" y="${y+38}" font-size="19" fill="${r.c==='bad'?'#ff6a5a':'#9a94c8'}" style="font-weight:800">${esc(r.sub)}</text>`:''}
    ${r.x?`<path d="M124 ${y-12}l24 24m0-24l-24 24" stroke="#ff4a3c" stroke-width="5" stroke-linecap="round"/>`:''}</g>`;
    y+=r.sub?92:62;});
  const n=(p.rows||[]).length, by=p.bannerY||600;
  const my=p.mapY||(p.banner?by+p.banner.length*34+50:y+10), mh=826-my, mk=wrap(t*.12,1);
  const mini=mh>70?`<svg x="112" y="${my}" width="316" height="${mh}" viewBox="0 0 316 ${mh}"><rect width="316" height="${mh}" fill="#0d0726"/>
   ${[40,110,190,260].map(xx=>`<path d="M${xx} 0V${mh}" stroke="#2b1d5e" stroke-width="10"/>`).join('')}${[30,100,170,240].map(yy=>`<path d="M0 ${yy}H316" stroke="#2b1d5e" stroke-width="10"/>`).join('')}
   <path d="M-10 100H110V30H260V170H330" fill="none" stroke="${MG}" stroke-width="6" stroke-linejoin="round"/>
   <circle cx="${110+mk*150}" cy="30" r="${14+Math.sin(t*6)*4}" fill="${CY}" opacity=".3"/><circle cx="${110+mk*150}" cy="30" r="8" fill="${CY}" stroke="#fff" stroke-width="3"/></svg><rect x="112" y="${my}" width="316" height="${mh}" rx="14" fill="none" stroke="#3b2a7a" stroke-width="4"/>`:'';
  return `<rect width="540" height="960" fill="${THEME.dark}"/>${blob(270,460,380,440,'gC',.25)}${blob(120,800,260,200,'gM',.3)}
  <g transform="translate(${p.buzz&&u<.4?Math.sin(u*90)*6:0},${Math.sin(t*1.4)*3}) rotate(-3 270 480)" filter="url(#shadow)">
  <rect x="80" y="150" width="380" height="720" rx="46" fill="#0c0e14" stroke="#4a4f78" stroke-width="6"/>
  <rect x="98" y="172" width="344" height="676" rx="30" fill="#160d38"/>
  <path d="M98 270V202a30 30 0 0 1 30-30h284a30 30 0 0 1 30 30v68Z" fill="#24165a"/>
  <rect x="220" y="182" width="100" height="22" rx="11" fill="#0c0e14"/>
  <rect x="118" y="222" width="52" height="36" rx="8" fill="${AM}"/><text x="144" y="249" text-anchor="middle" font-size="24" fill="#1a0f00">13</text>
  <text x="184" y="250" font-size="25" fill="#fff">${esc(p.title||'ROUTE MAP')}</text>
  <rect x="398" y="232" width="30" height="16" rx="4" fill="none" stroke="#fff" stroke-width="2"/><rect x="401" y="235" width="${p.bat===undefined?14:p.bat}" height="10" fill="${(p.bat===undefined?14:p.bat)<8?'#ff4a3c':'#fff'}"/>
  ${n>1?`<path d="M136 330V${y-(p.rows[n-1].sub?92:62)}" stroke="#5a48b0" stroke-width="5"/>`:''}
  ${out}
  ${p.banner?`<g opacity="${clamp((u-(p.bat2||.6))*4)}"><rect x="112" y="${by}" width="316" height="${p.banner.length*34+30}" rx="14" fill="${p.bcol||'#3a0a1a'}" stroke="${p.bstroke||'#ff4a3c'}" stroke-width="3"/>${p.banner.map((l,i)=>`<text x="270" y="${by+42+i*34}" text-anchor="middle" font-size="26" fill="#fff">${esc(l)}</text>`).join('')}</g>`:''}
  ${mini}<path d="M110 180 L230 180 L150 840 L110 840Z" fill="#fff" opacity=".04"/></g>`;
};

// the yellowed 1999 route map behind the driver. p.cross = number of stops crossed out so far (animated if p.anim), p.hl = ring round Clocktower
const OLDSTOPS=[['MILL LANE',118,318],['STARLIGHT CINEMA',300,372],['PIXEL PALACE',150,432],['FERRY HALL',318,490],['CLOCKTOWER SQ',166,548],['OLD DEPOT',330,606]];
SC.oldmap=(u,d,p,t)=>{
  const nx=p.anim?Math.floor(clamp(u/(d*.8))*((p.cross||0)+1)):(p.cross||0);
  const order=[1,2,3,0,5];
  const path='M118 318 L300 372 L150 432 L318 490 L166 548 L330 606';
  return `<rect width="540" height="960" fill="url(#wallV)"/>${blob(270,430,360,360,'gA',.3)}
  <rect width="540" height="150" fill="#0c0722"/><rect y="146" width="540" height="7" fill="${CY}" opacity=".6"/>
  <path d="M190 150 L60 720 H480 L350 150Z" fill="url(#beamW)" opacity="${.35*flick(t,.93)}"/>
  <g transform="rotate(-2 270 440)" filter="url(#shadow)">
  <rect x="52" y="196" width="436" height="470" rx="10" fill="url(#metal)"/><rect x="66" y="210" width="408" height="442" fill="url(#oldpaper)"/>
  <path d="M66 210h408v442h-408Z" fill="none" stroke="#7a5a1a" stroke-width="2"/>
  <path d="M380 210 q30 40 10 90 M90 600 q40 -10 60 52" stroke="#8a6a2a" stroke-width="3" fill="none" opacity=".4"/><ellipse cx="410" cy="250" rx="40" ry="26" fill="#8a6a2a" opacity=".18"/>
  <rect x="84" y="226" width="64" height="48" rx="8" fill="#b4281e"/><text x="116" y="262" text-anchor="middle" font-size="34" fill="#fff6dc">13</text>
  <text x="160" y="250" font-size="24" fill="#3a2a10">NIGHT ROUTE</text><text x="160" y="274" font-size="19" fill="#b4281e">TIMETABLE 1999</text>
  <path d="${path}" fill="none" stroke="#3a2a10" stroke-width="6" stroke-linejoin="round" stroke-dasharray="2 0"/>
  ${OLDSTOPS.map((s,i)=>{const left=s[1]>240, crossed=order.indexOf(i)>-1&&order.indexOf(i)<nx, hl=p.hl&&i===4;
    return `<circle cx="${s[1]}" cy="${s[2]}" r="11" fill="#fff6dc" stroke="${hl?'#0b8a94':'#3a2a10'}" stroke-width="5"/>
    <text x="${left?s[1]-20:s[1]+20}" y="${s[2]+7}" text-anchor="${left?'end':'start'}" font-size="19" fill="${crossed?'#9a8a6a':hl?'#066a74':'#3a2a10'}">${s[0]}</text>
    ${crossed?`<path d="M${s[1]-16} ${s[2]-16}l32 32m0-32l-32 32" stroke="#d81e1e" stroke-width="6" stroke-linecap="round"/>`:''}`}).join('')}
  ${p.hl?`<circle cx="166" cy="548" r="${24+Math.sin(t*6)*4}" fill="none" stroke="${CY}" stroke-width="6" filter="url(#glow)"/><circle cx="166" cy="548" r="${24+Math.sin(t*6)*4}" fill="none" stroke="#0b8a94" stroke-width="4"/>`:''}
  <circle cx="60" cy="204" r="5" fill="#23264a"/><circle cx="480" cy="204" r="5" fill="#23264a"/><circle cx="60" cy="658" r="5" fill="#23264a"/><circle cx="480" cy="658" r="5" fill="#23264a"/>
  <path d="M70 214 L210 214 L110 648 L70 648Z" fill="#fff" opacity=".12"/></g>
  ${motes(t,16,'#ffe0a0')}`;
};

// paper ticket. used by ticket machine, by passengers' hands, and in your pocket
function ticket(lines,o={}){  // centred on 0,0 ; 230 x 300
  return `<g filter="url(#shadow)"><path d="M-115 -150H115V150l-14 -10 -14 10 -14 -10 -14 10 -14 -10 -14 10 -14 -10 -14 10 -14 -10 -14 10 -14 -10 -14 10 -14 -10 -14 10 -14 -10 -14 10 -6 -4Z" fill="url(#${o.old?'oldpaper':'paper'})"/>
  <rect x="-115" y="-150" width="230" height="46" fill="${o.old?'#8a3a2a':'#b4281e'}"/><text x="0" y="-117" text-anchor="middle" font-size="26" fill="#fff6dc">ROUTE 13</text>
  <path d="M-100 -86H100M-100 84H100" stroke="#3a2a10" stroke-width="2" stroke-dasharray="6 5"/>
  ${lines.map((l,i)=>`<text x="0" y="${-50+i*44}" text-anchor="middle" font-size="${i===1?40:25}" fill="${i===1?'#b4281e':'#2a1a08'}" ${i===1?'':`style="${MONO}"`}>${esc(l)}</text>`).join('')}
  ${Array.from({length:18},(_,i)=>`<rect x="${-92+i*10.5}" y="96" width="${3+rnd(i)*5}" height="34" fill="#2a1a08"/>`).join('')}</g>`;
}
// ticket machine prints a ticket with your name. p.stage 'print' | 'out', p.lines
SC.ticket=(u,d,p,t)=>{
  const a=p.stage==='print'?ease((u-.3)/1.3):1, L=p.lines||['ONE WAY','LEO','SEAT 13'];
  const jit=p.stage==='print'&&u>.3&&u<1.6?Math.sin(u*70)*2:0;
  return `<rect width="540" height="960" fill="url(#wallV)"/>${blob(270,330,380,300,'gC',.25)}${blob(430,760,260,200,'gM',.3)}
  <g transform="translate(270,${330+a*250+jit}) rotate(${-3+Math.sin(t*2)*1.5})"><svg x="-140" y="${-170-a*10}" width="280" height="340" viewBox="-140 -170 280 340">${ticket(L)}</svg></g>
  <g filter="url(#shadow)"><rect x="60" y="150" width="420" height="250" rx="26" fill="url(#metal)"/><rect x="60" y="150" width="420" height="16" rx="8" fill="#c9cee8" opacity=".6"/>
  <rect x="96" y="186" width="230" height="96" rx="10" fill="#04120a" stroke="#0d0824" stroke-width="5"/>
  <text x="211" y="226" text-anchor="middle" font-size="24" fill="#5dff9a" style="${MONO}" filter="url(#glow)">${p.screen?esc(p.screen[0]):'TAKE YOUR'}</text><text x="211" y="262" text-anchor="middle" font-size="24" fill="#5dff9a" style="${MONO}" filter="url(#glow)">${p.screen?esc(p.screen[1]):'TICKET, LEO'}</text>
  <circle cx="376" cy="212" r="20" fill="${MG}" stroke="#0d0824" stroke-width="4"/><circle cx="432" cy="212" r="20" fill="${CY}" stroke="#0d0824" stroke-width="4"/><circle cx="376" cy="264" r="20" fill="${AM}" opacity="${.5+.5*Math.abs(Math.sin(t*5))}" stroke="#0d0824" stroke-width="4"/><circle cx="432" cy="264" r="20" fill="#5dff9a" stroke="#0d0824" stroke-width="4"/>
  <rect x="110" y="340" width="320" height="26" rx="13" fill="#050208"/><rect x="110" y="340" width="320" height="8" rx="4" fill="#000"/>
  <rect x="60" y="366" width="420" height="34" fill="#000" opacity=".25"/></g>
  ${motes(t,14,'#cfe9ff')}`;
};
// a passenger's lap: pale hands holding a ticket. p.lines, p.old, p.phone (a dead smartphone on the knee), p.own (your own hand, street behind)
SC.stub=(u,d,p,t)=>{
  const own=p.own, sk=own?'url(#skinL)':'url(#skinP)', skl=own?'#a66e4c':'#6f7aa6';
  const bg=own?`<rect width="540" height="960" fill="url(#sky)"/>${blob(120,220,260,220,'gA',.6)}<rect x="112" y="150" width="10" height="700" fill="#150c38"/><circle cx="117" cy="210" r="12" fill="#fff3c4"/>
     <rect y="640" width="540" height="320" fill="url(#road)"/>${blob(300,760,300,120,'gM',.35)}${blob(120,800,200,80,'gA',.3)}`
   :`<rect width="540" height="960" fill="url(#seatD)"/><rect width="540" height="960" fill="url(#fabric)" opacity=".35"/>
     <path d="M-20 560 Q120 470 250 520 L290 960 H-20Z" fill="${p.leg||'#3a3050'}"/><path d="M560 560 Q420 470 290 520 L250 960 H560Z" fill="${p.leg2||'#2a2440'}"/>
     <path d="M250 520 L270 960" stroke="#000" stroke-width="10" opacity=".35"/>${blob(270,380,330,260,'gC',.25)}`;
  const sway=Math.sin(t*1.6)*(own?2.5:0);
  return `${bg}
  ${p.phone?`<g transform="translate(96,640) rotate(-14)" filter="url(#shadow)"><rect x="-50" y="-96" width="100" height="192" rx="16" fill="#0c0e14" stroke="#4a4f78" stroke-width="4"/><rect x="-42" y="-86" width="84" height="172" rx="10" fill="#07080d"/><rect x="-16" y="-10" width="32" height="16" rx="3" fill="none" stroke="#ff4a3c" stroke-width="3" opacity="${.5+.5*Math.sin(t*4)}"/><rect x="-13" y="-7" width="5" height="10" fill="#ff4a3c" opacity="${.5+.5*Math.sin(t*4)}"/><path d="M-36 -80 l40 0 l-50 160Z" fill="#fff" opacity=".06"/></g>`:''}
  <g transform="translate(${own?270:230},${400+sway}) rotate(${own?4+sway:-6})">
   <path d="M150 190 L330 520" stroke="${own?'url(#slv)':(p.cuff||'#6e2f96')}" stroke-width="104" stroke-linecap="round"/><path d="M150 190 L330 520" stroke="#000" stroke-width="104" stroke-linecap="round" opacity=".18"/>
   <path d="M132 158 L170 226" stroke="${own?MG:'#fff'}" stroke-width="108" opacity="${own?1:.25}"/>
   <ellipse cx="112" cy="128" rx="62" ry="56" fill="${sk}"/>
   ${ticket(p.lines||['ONE WAY','1999','STARLIGHT'],{old:p.old})}
   <g filter="url(#shadow)"><path d="M118 132 L76 96" stroke="${own?'#e3b088':'#d4dcf2'}" stroke-width="34" stroke-linecap="round"/><path d="M80 92 l-8 -7" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".45"/>
   <path d="M112 150 q14 -4 22 -18" fill="none" stroke="${skl}" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>
  </g>
  ${motes(t,12,'#cfe9ff')}`;
};

// bus doors from inside. p.stage 'closed' | 'open' | 'closing', p.out 'square' | 'cinema' | 'fog', p.lady = she steps out, p.flash
function clockFace(x,y,r,t,o={}){
  return `${blob(x,y,r*2.6,r*2.6,'gW',.6)}<circle cx="${x}" cy="${y}" r="${r}" fill="#fff8dc" stroke="#3a2a5a" stroke-width="${r*.12}"/>
  ${Array.from({length:12},(_,i)=>`<path d="M${x+Math.sin(i*Math.PI/6)*r*.8} ${y-Math.cos(i*Math.PI/6)*r*.8}L${x+Math.sin(i*Math.PI/6)*r*.9} ${y-Math.cos(i*Math.PI/6)*r*.9}" stroke="#3a2a5a" stroke-width="${r*.06}"/>`).join('')}
  <path d="M${x} ${y}L${x+Math.sin(.56)*r*.5} ${y-Math.cos(.56)*r*.5}" stroke="#1a1040" stroke-width="${r*.12}" stroke-linecap="round"/>
  <path d="M${x} ${y}L${x+Math.sin(.73)*r*.78} ${y-Math.cos(.73)*r*.78}" stroke="#1a1040" stroke-width="${r*.08}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${r*.08}" fill="#c4168c"/>`;
}
function ladyShape(x,y,s,col='#090616'){
  return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="250" rx="80" ry="12" fill="#000" opacity=".45"/>
  <path d="M-58 250 Q-64 60 -40 28 H40 Q64 60 58 250Z" fill="${col}"/><ellipse cx="0" cy="-12" rx="34" ry="40" fill="${col}"/><circle cx="0" cy="-58" r="18" fill="${col}"/>
  <path d="M74 60 V250" stroke="#e0323c" stroke-width="8" stroke-linecap="round"/><path d="M74 60 q0 -22 -18 -20" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M-40 28 Q-64 60 -58 250" fill="none" stroke="${CY}" stroke-width="4" opacity=".6"/></g>`;
}
function doorsArt(t,u,d,p){
  const st=p.stage||'closed';
  let a=st==='open'?ease(u/.7):st==='closing'?1-ease((u-(p.at||.6))/(p.dur||1.2))*.82:0;
  if(p.hold) a=1;
  const out=p.out||'square';
  const view=out==='cinema'?`<rect x="130" y="180" width="280" height="480" fill="#fff3c4"/>${blob(270,440,260,300,'gW',1)}<text x="270" y="300" text-anchor="middle" font-size="34" fill="#c4168c" opacity=".8">STARLIGHT</text>`
   :`<rect x="130" y="180" width="280" height="480" fill="url(#sky)"/>
     ${[140,186,330,372].map((xx,i)=>`<rect x="${xx}" y="${430-i%2*50}" width="40" height="200" fill="#1d1250"/><rect x="${xx+8}" y="${450-i%2*50}" width="9" height="8" fill="${i%2?CY:MG}" opacity=".7"/><rect x="${xx+24}" y="${480-i%2*50}" width="9" height="8" fill="#ffe08a" opacity=".7"/>`).join('')}
     <rect x="226" y="250" width="88" height="340" fill="#3a2480"/><rect x="226" y="250" width="20" height="340" fill="${CY}" opacity=".12"/><path d="M220 250 L270 196 L320 250Z" fill="#4a2e9a"/><rect x="252" y="380" width="36" height="60" rx="18" fill="#150c38"/>${clockFace(270,310,30,t)}
     <rect x="166" y="470" width="5" height="124" fill="#150c38"/>${blob(168,470,50,40,'gA',.9)}<circle cx="168" cy="470" r="6" fill="#fff3c4"/>
     <rect x="130" y="590" width="280" height="70" fill="url(#road)"/>${blob(270,600,200,40,'gC',.5)}
     ${[0,1,2].map(i=>blob(150+wrap(t*14+i*120,360),520+i*30,150,50,'gW',.16)).join('')}${out==='fog'?'<rect x="130" y="180" width="280" height="480" fill="#b9a8e8" opacity=".5"/>':''}`;
  const lp=p.lady?clamp((u-(p.lat||.3))/(p.ldur||2.2)):-1;
  const leaf=sx=>{const w=140*(1-a*.86), x=sx<0?130:410-w;
    return `<rect x="${x}" y="180" width="${w}" height="480" fill="url(#metal)"/><rect x="${x+w*.14}" y="206" width="${w*.72}" height="290" rx="${10*(1-a)}" fill="url(#glass)" stroke="#0d0824" stroke-width="3"/><rect x="${x+w*.14}" y="206" width="${w*.72}" height="290" fill="${CY}" opacity=".08"/>
    <rect x="${x+w*.14}" y="520" width="${w*.72}" height="110" rx="6" fill="#23264a"/><rect x="${sx<0?x+w-10:x}" y="180" width="10" height="480" fill="#090616"/><rect x="${sx<0?x+w-22:x+12}" y="330" width="10" height="120" rx="5" fill="url(#pole)"/>`};
  return `<rect width="540" height="960" fill="url(#wallV)"/>
  ${view}
  ${lp>=0&&lp<1?ladyShape(250+lp*40,420+lp*30,1-lp*.35):''}
  ${a>.05?`<path d="M${130+140*(1-a*.86)} 660 L60 960 H480 L${410-140*(1-a*.86)} 660Z" fill="${out==='cinema'?'#fff3c4':CY}" opacity="${.13*a}"/>`:''}
  ${leaf(-1)}${leaf(1)}
  <path fill-rule="evenodd" d="M0 0H540V960H0Z M130 180H410V660H130Z" fill="url(#frame)"/><path d="M130 180H410V660H130Z" fill="none" stroke="#0d0824" stroke-width="8"/>
  <rect x="130" y="648" width="280" height="14" fill="#ffd23c"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${140+i*40} 648l14 14h14l-14 -14Z" fill="#1a1040"/>`).join('')}
  <rect width="540" height="150" fill="#0c0722"/>
  <g filter="url(#shadow)"><rect x="200" y="150" width="140" height="${p.exit===false?0:0}" /></g>
  ${blob(270,176,170,44,'gC',.4)}
  <rect y="662" width="540" height="298" fill="url(#floorB)"/>
  <rect x="78" y="150" width="20" height="810" fill="url(#pole)"/><rect x="442" y="150" width="20" height="810" fill="url(#pole)"/>
  ${p.flash&&Math.sin(t*14)>0?`<rect x="130" y="180" width="280" height="480" fill="#ff3a3a" opacity=".16"/>`:''}
  ${motes(t,14,'#cfe9ff')}`;
}
const doorsZ=(t,u,d,p)=>`<rect width="540" height="960" fill="#0c0722"/><g transform="translate(270,420) scale(1.25) translate(-270,-420)">${doorsArt(t,u,d,p)}</g>`;
SC.doors=(u,d,p,t)=>doorsZ(t,u,d,p);

// street outside. p.view 'front' (bus arrives) | 'rear' (bus leaves), p.tower (clock tower square), p.sign [lines]
function busFront(t,o={}){
  return `<g filter="url(#shadow)">
  <path d="M-150 -210 Q-150 -250 -110 -250 H110 Q150 -250 150 -210 V150 Q150 170 130 170 H-130 Q-150 170 -150 150Z" fill="url(#busBody)"/>
  <rect x="-150" y="60" width="300" height="16" fill="${MG}"/><rect x="-150" y="80" width="300" height="6" fill="${CY}" opacity=".8"/>
  <rect x="-170" y="-150" width="22" height="50" rx="6" fill="#1a1050"/><rect x="148" y="-150" width="22" height="50" rx="6" fill="#1a1050"/>
  <rect x="-130" y="-170" width="260" height="200" rx="18" fill="url(#glass)" stroke="#0d0824" stroke-width="6"/>
  <rect x="-130" y="-170" width="260" height="16" fill="${CY}" opacity="${.3*flick(t,.93)}"/>
  <path d="M-110 30 V-40 a34 34 0 0 1 68 0 V30Z" fill="#070412"/><ellipse cx="-76" cy="-64" rx="24" ry="28" fill="#070412"/><path d="M-106 -78 Q-76 -92 -46 -78 V-90 Q-76 -112 -106 -90Z" fill="#070412"/>
  <circle cx="-86" cy="-62" r="4" fill="${AM}" filter="url(#glow)"/><circle cx="-66" cy="-62" r="4" fill="${AM}" filter="url(#glow)"/>
  ${[20,62,104].map((xx,i)=>`<ellipse cx="${xx}" cy="${-8-(i%2)*10}" rx="15" ry="19" fill="#070412" opacity=".9"/>`).join('')}
  <path d="M-124 -160 L-40 -160 L-110 20 L-124 20Z" fill="#fff" opacity=".07"/>
  <path d="M-40 28 L-6 -60M60 28 L94 -60" stroke="#090616" stroke-width="5" stroke-linecap="round"/>
  </g>
  ${led(-122,-240,244,56,o.sign||['13 LAST BUS'],AM,{on:flick(t,.95)})}${blob(0,-212,220,70,'gA',.45)}
  <rect x="-120" y="100" width="240" height="40" rx="8" fill="#0d0824"/><text x="0" y="128" text-anchor="middle" font-size="22" fill="#8a72f0">NIGHT LINE</text>
  ${[-1,1].map(sx=>`${blob(sx*110,118,110,90,'gW',.95)}<circle cx="${sx*110}" cy="118" r="22" fill="#fffbe6"/><path d="M${sx*110-22} 124 L${sx*110-150} 520 H${sx*110+150} L${sx*110+22} 124Z" fill="url(#beamW)" opacity=".4"/>`).join('')}
  <rect x="-140" y="166" width="280" height="18" rx="6" fill="#090616"/><rect x="-126" y="180" width="50" height="34" rx="6" fill="#05030d"/><rect x="76" y="180" width="50" height="34" rx="6" fill="#05030d"/>`;
}
function busRear(t,o={}){
  return `<g filter="url(#shadow)">
  <path d="M-150 -210 Q-150 -250 -110 -250 H110 Q150 -250 150 -210 V150 Q150 170 130 170 H-130 Q-150 170 -150 150Z" fill="url(#busBody)"/>
  <rect x="-150" y="60" width="300" height="16" fill="${MG}"/><rect x="-150" y="80" width="300" height="6" fill="${CY}" opacity=".8"/>
  <rect x="-126" y="-150" width="252" height="160" rx="16" fill="url(#glass)" stroke="#0d0824" stroke-width="6"/><rect x="-126" y="-150" width="252" height="12" fill="${CY}" opacity=".3"/>
  ${[-90,-46,0,46,90].map((xx,i)=>`<ellipse cx="${xx}" cy="${-20-(i%2)*10}" rx="17" ry="21" fill="#070412"/>${o.eyes?`<circle cx="${xx-6}" cy="${-24-(i%2)*10}" r="2.6" fill="#eaffff" filter="url(#glow)"/><circle cx="${xx+6}" cy="${-24-(i%2)*10}" r="2.6" fill="#eaffff" filter="url(#glow)"/>`:''}`).join('')}
  </g>
  ${led(-122,-238,244,60,o.sign||['13'],o.col||AM,{on:flick(t,.95)})}${blob(0,-208,220,70,o.col==='#ff4a3c'?'gR':'gA',.45)}
  ${[-1,1].map(sx=>`${blob(sx*112,112,90,70,'gR',.95)}<rect x="${sx*112-26}" y="96" width="52" height="30" rx="8" fill="#ff3a3a"/>`).join('')}
  <rect x="-50" y="104" width="100" height="30" rx="4" fill="#fff6dc"/><text x="0" y="127" text-anchor="middle" font-size="22" fill="#1a1040" style="${MONO}">NB 1313</text>
  <rect x="-140" y="166" width="280" height="18" rx="6" fill="#090616"/><rect x="-126" y="180" width="50" height="34" rx="6" fill="#05030d"/><rect x="76" y="180" width="50" height="34" rx="6" fill="#05030d"/>`;
}
function streetBg(t,p){
  let s=`<rect width="540" height="960" fill="url(#sky)"/>`;
  for(let i=0;i<40;i++) s+=`<circle cx="${rnd(i+200)*540}" cy="${rnd(i+240)*300}" r="${.8+rnd(i)*1.2}" fill="#fff" opacity="${.2+.4*Math.abs(Math.sin(t+i))}"/>`;
  for(let i=0;i<8;i++){const x=i*72-20, bh=180+rnd(i+31)*230; s+=`<rect x="${x}" y="${560-bh}" width="64" height="${bh}" fill="#1d1250"/>`;
    for(let k=0;k<12;k++) if(rnd(i*13+k)>.55) s+=`<rect x="${x+8+(k%3)*18}" y="${560-bh+14+Math.floor(k/3)*30}" width="11" height="9" fill="${[CY,MG,'#ffe08a'][(i+k)%3]}" opacity="${.5+.2*Math.sin(t*2+i+k)}"/>`;}
  if(p.tower) s+=`<rect x="352" y="190" width="100" height="380" fill="#241458"/><path d="M342 190 L402 110 L462 190Z" fill="#2e1a6a"/><rect x="396" y="70" width="12" height="50" fill="#2e1a6a"/>${clockFace(402,250,34,t)}<rect x="376" y="310" width="52" height="80" rx="26" fill="#150c38"/>`;
  s+=`<path d="M-10 420 H120 V600 H-10Z" fill="#150c38"/><g opacity="${p.shelter?0:1}"><rect x="6" y="440" width="100" height="46" rx="6" fill="none" stroke="${MG}" stroke-width="5" opacity="${flick(t,.9)}" filter="url(#glow)"/><text x="56" y="473" text-anchor="middle" font-size="24" fill="${MG}" opacity="${flick(t,.9)}">OPEN</text></g>
  <path d="M430 400 H550 V600 H430Z" fill="#120a32"/><rect x="446" y="424" width="80" height="80" rx="40" fill="none" stroke="${CY}" stroke-width="5" filter="url(#glow)" opacity="${flick(t+3,.92)}"/>
  <rect y="560" width="540" height="400" fill="url(#road)"/>
  ${[[56,MG],[486,CY],[270,VI],[150,AM],[402,'#fff8dc']].map((c,i)=>`<rect x="${c[0]-22}" y="566" width="44" height="${250+Math.sin(t*2+i)*20}" fill="${c[1]}" opacity=".16" filter="url(#blur)"/>`).join('')}
  ${Array.from({length:7},(_,i)=>`<rect x="${rnd(i+90)*500}" y="${600+i*48}" width="${60+rnd(i+70)*90}" height="3" fill="#fff" opacity="${.05+.08*Math.abs(Math.sin(t*1.5+i))}"/>`).join('')}`;
  return s;
}
SC.street=(u,d,p,t)=>{
  const rear=p.view==='rear';
  const a=rear?ease(u/Math.max(d,3)):ease(u/1.4);
  const sc=rear?(p.far?.62:1)-a*(p.far?.2:.42):.5+a*.42, y=rear?470-a*60:(p.busY||462)-(1-a)*40;
  const bus=`<g transform="translate(270,${y+Math.sin(t*9)*1.2}) scale(${sc})">${rear?busRear(t,{sign:p.sign,eyes:p.eyes,col:p.col}):busFront(t,{sign:p.sign})}</g>`;
  const shelter=p.shelter?`<g filter="url(#shadow)"><rect x="-30" y="330" width="170" height="16" fill="#3b2a7a"/><rect x="0" y="346" width="10" height="420" fill="url(#pole)"/><rect x="118" y="346" width="10" height="420" fill="url(#pole)"/><rect x="-30" y="346" width="150" height="330" fill="#bffbff" opacity=".1" stroke="#8ff8ff" stroke-width="3"/>
   <rect x="16" y="372" width="88" height="88" rx="12" fill="#0d1a4a" stroke="${CY}" stroke-width="4"/><text x="60" y="412" text-anchor="middle" font-size="24" fill="#fff">BUS</text><text x="60" y="446" text-anchor="middle" font-size="30" fill="${AM}">13</text></g>${blob(60,400,150,120,'gC',.3)}`:'';
  return `${streetBg(t,p)}
  <ellipse cx="270" cy="${y+sc*200}" rx="${sc*190}" ry="${sc*26}" fill="#000" opacity=".55"/>
  ${bus}
  <g transform="translate(270,${y+sc*200}) scale(${sc},${-sc*.55}) translate(0,-200)" opacity=".16">${rear?busRear(t,{sign:p.sign,col:p.col}):busFront(t,{sign:p.sign})}</g>
  ${rear?[0,1,2].map(i=>{const k=wrap(t*.6+i/3,1);return `<circle cx="${270-sc*100-k*40}" cy="${y+sc*190-k*50}" r="${10+k*30}" fill="#cfc8f0" opacity="${.22*(1-k)}"/>`}).join(''):''}
  ${shelter}
  ${rain(t,540,960)}${[0,1,2].map(i=>blob(wrap(t*18+i*230,760)-110,640+i*40,220,50,'gW',.07)).join('')}${motes(t,14,'#cfe9ff')}`;
};

/* ================= panels for `choice` (540 x 476; pill covers y~370-430, subtitle the join) ================= */
ART.leoSeat=t=>crop(SC.leo(1,4,{ex:'think',look:5},t),270,430,1.02);
ART.leoScared=t=>crop(SC.leo(1,4,{ex:'scared',dark:true},t),270,450,1.02);
ART.driver=t=>crop(SC.driver(1,4,{},t),300,400,1.1);
ART.driverTalk=t=>crop(SC.driver(1,4,{talk:true,glow:true},t),300,400,1.1);
ART.button=t=>crop(buttonArt(t,2,{lit:false}),240,352,1.1);
ART.buttonLit=t=>crop(buttonArt(t,2,{lit:true}),240,352,1.1);
ART.doors=t=>crop(doorsZ(t,2,4,{stage:'closed'}),270,400,1);
ART.doorsOpen=t=>crop(doorsZ(t,2,4,{hold:true,stage:'open',out:'square'}),270,296,1);
ART.ticket=t=>crop(SC.ticket(3,4,{stage:'out'},t),270,560,.95);
ART.aisle=t=>crop(aisle(t,3,{turn:true}),270,470,1.05);
ART.oldmap=t=>crop(SC.oldmap(1,4,{},t),270,404,.84);
ART.phone=t=>crop(SC.phone(3,4,{title:'MESSAGES',rows:[{t:'Mom',sub:'online',c:'home'},{t:'New message...',c:'dim'}]},t),270,404,1);
ART.lady=t=>crop(SC.lady(1,4,{},t),260,440,1.05);
ART.ladyWalk=t=>crop(doorsArt(t,1.2,4,{hold:true,stage:'open',out:'square',lady:true,lat:0,ldur:4}),270,470,.9);
ART.sign=t=>crop(SC.sign(3,4,{lines:['SIT DOWN','LEO'],col:'red'},t),270,400,.95);
