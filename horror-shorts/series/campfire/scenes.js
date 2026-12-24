/* DON'T ANSWER THE RADIO - art for all three parts (storybook forest at night) */
Object.assign(THEME,{
  sub:{narrator:['#fff','#ffb347'],sam:['#ffd9a0','#fff'],nora:['#ffe27a','#fff'],copy_sam:['#7dffe0','#fff'],copy_nora:['#7dffe0','#fff']},
  hudClock:['#06141a','#58c7b8','#c9fff2'], hudTimer:['#06141a','#ff9a3c','#ffb347'],
  accent:'#e2572b', accent2:'#ffb347', dark:'#040b10', pillBg:'#06141a',
  grade:['#0e5a66',0.2]
});
DEFS_EXTRA=`
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040a1f"/><stop offset=".55" stop-color="#0a2740"/><stop offset="1" stop-color="#1b6470"/></linearGradient>
<linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1846"/><stop offset=".5" stop-color="#6a2f63"/><stop offset=".85" stop-color="#e2703a"/><stop offset="1" stop-color="#ffc163"/></linearGradient>
<linearGradient id="skyDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3a66"/><stop offset=".5" stop-color="#b9708a"/><stop offset=".85" stop-color="#ffb066"/><stop offset="1" stop-color="#ffe6a0"/></linearGradient>
<linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f3a3e"/><stop offset="1" stop-color="#03090c"/></linearGradient>
<linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f6f7a"/><stop offset=".35" stop-color="#0c3344"/><stop offset="1" stop-color="#030b14"/></linearGradient>
<radialGradient id="fireG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb347" stop-opacity=".95"/><stop offset=".4" stop-color="#ff7a1f" stop-opacity=".4"/><stop offset="1" stop-color="#ff5a00" stop-opacity="0"/></radialGradient>
<radialGradient id="moonG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e9fff6" stop-opacity=".8"/><stop offset=".35" stop-color="#9fe6e0" stop-opacity=".25"/><stop offset="1" stop-color="#9fe6e0" stop-opacity="0"/></radialGradient>
<radialGradient id="cyanG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#b8fff0" stop-opacity=".95"/><stop offset=".5" stop-color="#4fe0c8" stop-opacity=".35"/><stop offset="1" stop-color="#4fe0c8" stop-opacity="0"/></radialGradient>
<radialGradient id="coolG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#eaf6ff" stop-opacity=".9"/><stop offset=".5" stop-color="#bfe2ff" stop-opacity=".3"/><stop offset="1" stop-color="#bfe2ff" stop-opacity="0"/></radialGradient>
<linearGradient id="beamG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff8d8" stop-opacity=".85"/><stop offset=".5" stop-color="#fff2c0" stop-opacity=".28"/><stop offset="1" stop-color="#fff2c0" stop-opacity="0"/></linearGradient>
<radialGradient id="tentIn" cx=".72" cy=".2" r="1"><stop offset="0" stop-color="#d9772e"/><stop offset=".35" stop-color="#8a3f1c"/><stop offset=".75" stop-color="#3a1a14"/><stop offset="1" stop-color="#150a0c"/></radialGradient>
<radialGradient id="tentCool" cx=".3" cy=".75" r="1"><stop offset="0" stop-color="#4f6f86"/><stop offset=".4" stop-color="#273c50"/><stop offset="1" stop-color="#0a121c"/></radialGradient>
<radialGradient id="tentOut" cx=".5" cy=".8" r=".9"><stop offset="0" stop-color="#ffd27a"/><stop offset=".45" stop-color="#f08a2c"/><stop offset="1" stop-color="#8a3414"/></radialGradient>
<radialGradient id="skinN" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffe0c4"/><stop offset=".7" stop-color="#f3bf9a"/><stop offset="1" stop-color="#c98d6c"/></radialGradient>
<radialGradient id="skinS" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f6cfa8"/><stop offset=".7" stop-color="#dfa77c"/><stop offset="1" stop-color="#ac7450"/></radialGradient>
<radialGradient id="skinC" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#cfeee6"/><stop offset=".7" stop-color="#8fbfb8"/><stop offset="1" stop-color="#4f8480"/></radialGradient>
<linearGradient id="hairN" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8813f"/><stop offset=".6" stop-color="#c7562a"/><stop offset="1" stop-color="#8f3414"/></linearGradient>
<linearGradient id="hairC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5f7f7c"/><stop offset=".6" stop-color="#34504f"/><stop offset="1" stop-color="#1a2c2d"/></linearGradient>
<linearGradient id="hairS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a3a24"/><stop offset=".6" stop-color="#3b2416"/><stop offset="1" stop-color="#1f120a"/></linearGradient>
<linearGradient id="vestN" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc93c"/><stop offset=".6" stop-color="#e5a016"/><stop offset="1" stop-color="#a86a06"/></linearGradient>
<linearGradient id="vestC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fae8a"/><stop offset="1" stop-color="#3e5f55"/></linearGradient>
<linearGradient id="knit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4ead2"/><stop offset=".6" stop-color="#d9c9a6"/><stop offset="1" stop-color="#9c8a68"/></linearGradient>
<linearGradient id="knitC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9c9c2"/><stop offset="1" stop-color="#4d6f6c"/></linearGradient>
<pattern id="plaid" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#b8322a"/><rect x="0" y="0" width="14" height="44" fill="#6d1616" opacity=".75"/><rect x="0" y="0" width="44" height="14" fill="#6d1616" opacity=".75"/><rect x="26" width="3" height="44" fill="#f0b46a" opacity=".5"/><rect y="26" width="44" height="3" fill="#f0b46a" opacity=".5"/></pattern>
<pattern id="plaidC" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#3f6f6a"/><rect x="0" y="0" width="14" height="44" fill="#1c3a3a" opacity=".75"/><rect x="0" y="0" width="44" height="14" fill="#1c3a3a" opacity=".75"/><rect x="26" width="3" height="44" fill="#a8e0d0" opacity=".4"/><rect y="26" width="44" height="3" fill="#a8e0d0" opacity=".4"/></pattern>
<pattern id="quilt" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><rect width="60" height="60" fill="#27518a"/><rect width="60" height="6" fill="#16325c"/><rect width="6" height="60" fill="#16325c"/><rect x="30" width="3" height="60" fill="#5f8fd0" opacity=".5"/></pattern>
<linearGradient id="orange" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffa53d"/><stop offset=".55" stop-color="#ef7a17"/><stop offset="1" stop-color="#a84a06"/></linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8eef2"/><stop offset=".45" stop-color="#8d9aa6"/><stop offset="1" stop-color="#3d4650"/></linearGradient>
<linearGradient id="torchB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a5a"/><stop offset=".45" stop-color="#c8342a"/><stop offset="1" stop-color="#6a1410"/></linearGradient>
<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a34"/><stop offset="1" stop-color="#2e1a0e"/></linearGradient>
<linearGradient id="dash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2f33"/><stop offset="1" stop-color="#0c090b"/></linearGradient>
<filter id="blur2"><feGaussianBlur stdDeviation="2.5"/></filter>
<filter id="blur3"><feGaussianBlur stdDeviation="10"/></filter>`;

const LP=(a,b,x)=>a+(b-a)*x;
const dimS=(b,sat=1)=>b===undefined?'':`style="filter:brightness(${b}) saturate(${sat})"`;

/* ================= environment pieces ================= */
function pine(x,base,h,w,col,rot=0){
  let d='';const n=5;
  for(let i=0;i<n;i++){const y0=base-h*.14-(h*.86)*(i/n), y1=Math.max(base-h,base-h*.14-(h*.86)*((i+1.7)/n)), ww=w*(1-i/n*.75);
    d+=`M${x-ww} ${y0}L${x-ww*.3} ${y0-(y0-y1)*.45}L${x} ${y1}L${x+ww*.3} ${y0-(y0-y1)*.45}L${x+ww} ${y0}Q${x} ${y0+ww*.3} ${x-ww} ${y0}Z`}
  return `<g transform="rotate(${rot} ${x} ${base})"><rect x="${x-w*.07}" y="${base-h*.16}" width="${w*.14}" height="${h*.16}" fill="${col}"/><path d="${d}" fill="${col}"/></g>`;
}
function pineRow(seed,n,base,h,col,t,x0=-40,x1=580,skip){
  return Array.from({length:n},(_,i)=>{const x=x0+(x1-x0)*(i+rnd(seed+i)*.7)/n, hh=h*(.65+rnd(seed+i+50)*.6);
    if(skip&&x>skip[0]&&x<skip[1]) return '';
    return pine(x,base+rnd(seed+i+9)*14,hh,hh*.27,col,Math.sin(t*.6+i*1.7+seed)*1.2)}).join('');
}
function fog(t,y,op,seed=0,col='#bfe6e2'){
  return `<g filter="url(#soft)" opacity="${op}">${[0,1,2,3].map(i=>`<ellipse cx="${((rnd(seed+i)*700+t*(7+i*3))%780)-120}" cy="${y+rnd(seed+i+5)*34}" rx="${170+rnd(seed+i+8)*90}" ry="${22+rnd(seed+i+3)*16}" fill="${col}"/>`).join('')}</g>`;
}
function flies(t,n,y0,y1,seed=0){
  return Array.from({length:n},(_,i)=>{const x=rnd(seed+i)*540+Math.sin(t*.5+i*2)*26, y=y0+rnd(seed+i+20)*(y1-y0)+Math.cos(t*.7+i)*16, a=.25+.75*Math.max(0,Math.sin(t*1.6+i*1.9));
    return `<circle cx="${x}" cy="${y}" r="9" fill="#d8ff7a" opacity="${a*.22}"/><circle cx="${x}" cy="${y}" r="2.6" fill="#f2ffb0" opacity="${a}"/>`}).join('');
}
function stars(t,n,ymax,seed=0){
  return Array.from({length:n},(_,i)=>`<circle cx="${rnd(seed+i+1)*540}" cy="${rnd(seed+i+70)*ymax}" r="${.8+rnd(seed+i+30)*1.4}" fill="#eaffff" opacity="${.35+.5*Math.abs(Math.sin(t*.9+i))}"/>`).join('');
}
function moon(x,y,r){
  return `<circle cx="${x}" cy="${y}" r="${r*4.2}" fill="url(#moonG)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f1f6da"/><circle cx="${x-r*.3}" cy="${y-r*.25}" r="${r*.2}" fill="#cfd9bd" opacity=".7"/><circle cx="${x+r*.3}" cy="${y+r*.3}" r="${r*.14}" fill="#cfd9bd" opacity=".7"/><circle cx="${x+r*.15}" cy="${y-r*.45}" r="${r*.1}" fill="#cfd9bd" opacity=".6"/>`;
}
/* night forest backdrop: sky, stars, moon, far + mid pines with fog between */
function nightBG(t,o={}){
  const b=o.base||520, m=o.moon===undefined?[410,236,30]:o.moon;
  return `<rect width="540" height="960" fill="url(#${o.sky||'sky'})"/>${o.sky?'':stars(t,46,b-120)}
  ${m?moon(m[0],m[1],m[2]):''}
  ${pineRow(3,13,b,150,o.c1||'#17505a',t)}${fog(t,b-30,.22,1)}
  ${pineRow(31,9,b+50,250,o.c2||'#0d323b',t,-40,580,o.skip)}${fog(t,b+30,.2,9)}
  <rect y="${b+40}" width="540" height="${960-b-40}" fill="url(#ground)"/>`;
}
function flame(w,h,col,a,b,op=1){return `<path d="M${-w} 0C${-w*1.15} ${-h*.42} ${-w*.25+a} ${-h*.62} ${b} ${-h}C${w*.25+a} ${-h*.62} ${w*1.15} ${-h*.42} ${w} 0Q0 ${w*.5} ${-w} 0Z" fill="${col}" opacity="${op}"/>`}
function fire(x,y,s,t,o={}){
  const k=o.embers?.32:1, f=.85+.15*Math.sin(t*11)+.08*Math.sin(t*23);
  const sparks=Array.from({length:9},(_,i)=>{const p=((t*(.35+rnd(i)*.4)+rnd(i+5))%1);return `<circle cx="${(rnd(i+2)-.5)*70+Math.sin(t*3+i)*12*p}" cy="${-30-p*230*k}" r="${2.6*(1-p)+.6}" fill="#ffd27a" opacity="${(1-p)*.9}"/>`}).join('');
  return `<g transform="translate(${x},${y}) scale(${s})">
  <circle r="${300*(k*.5+.5)}" cy="-40" fill="url(#fireG)" opacity="${(o.glow===undefined?.75:o.glow)*f*(k*.6+.4)}"/>
  <ellipse cx="0" cy="26" rx="120" ry="22" fill="#000" opacity=".45"/>
  <g transform="rotate(-14)"><rect x="-96" y="-4" width="192" height="30" rx="15" fill="url(#wood)"/><ellipse cx="-96" cy="11" rx="8" ry="15" fill="#c79a66"/></g>
  <g transform="rotate(16)"><rect x="-92" y="-2" width="184" height="28" rx="14" fill="url(#wood)"/><ellipse cx="92" cy="12" rx="8" ry="14" fill="#c79a66"/></g>
  <g transform="scale(${k}) translate(0,8)">${flame(62,170*f,'#ff5a1f',Math.sin(t*7)*12,Math.sin(t*5)*16,.95)}${flame(44,128*f,'#ff9a2e',Math.sin(t*9+1)*10,Math.sin(t*6+2)*12)}${flame(26,84*f,'#ffe08a',Math.sin(t*12+2)*7,Math.sin(t*8)*8)}</g>
  ${[-70,-30,20,64].map((e,i)=>`<circle cx="${e}" cy="${14+i%2*6}" r="5" fill="#ff8a2e" opacity="${.5+.5*Math.sin(t*5+i)}"/>`).join('')}
  ${sparks}</g>`;
}
function lakeBG(t,o={}){
  const mx=o.mx||392, hz=o.hz||430;
  return `<rect width="540" height="960" fill="url(#sky)"/>${stars(t,40,hz-100,4)}${moon(mx,230,32)}
  ${pineRow(71,16,hz,120,'#15505a',t)}${fog(t,hz-18,.25,3)}
  <rect y="${hz}" width="540" height="${960-hz}" fill="url(#water)"/>
  ${Array.from({length:9},(_,i)=>`<ellipse cx="${mx+Math.sin(t*1.3+i)*(6+i*3)}" cy="${hz+16+i*26}" rx="${40-i*2.5+Math.sin(t*2+i)*6}" ry="${4+i*.3}" fill="#eafff4" opacity="${.5-i*.045}"/>`).join('')}
  ${Array.from({length:7},(_,i)=>`<path d="M${rnd(i+90)*480} ${hz+40+i*62}q30 -6 60 0" stroke="#7fd6d0" stroke-width="2.5" fill="none" opacity="${.12+.12*Math.sin(t*1.5+i)}"/>`).join('')}
  ${fog(t,hz+26,.2,12)}`;
}
function tentBG(t,light){
  const cool=light==='flash', dark=light==='dark';
  const sw=Math.sin(t*1.1)*5, f=.92+.08*Math.sin(t*9);
  return `<rect width="540" height="960" fill="url(#${cool||dark?'tentCool':'tentIn'})"/>
  ${[-260,-150,-60,40,140,260].map(e=>`<path d="M290 60Q${290+e*.7} 420 ${270+e*1.5} 960" stroke="#000" stroke-width="3" fill="none" opacity=".22"/><path d="M293 60Q${293+e*.7} 420 ${273+e*1.5} 960" stroke="#ffd8a0" stroke-width="1.5" fill="none" opacity=".1"/>`).join('')}
  <path d="M0 330Q270 250 540 330" stroke="#000" stroke-width="4" fill="none" opacity=".2"/><path d="M0 560Q270 500 540 560" stroke="#000" stroke-width="4" fill="none" opacity=".16"/>
  <path d="M0 0H540V960H0Z" fill="#02060c" opacity="${dark?.6:cool?.25:0}"/>
  <g transform="rotate(${sw} 430 80)"><path d="M430 60V186" stroke="#1a0e0a" stroke-width="3"/>
   ${cool||dark?'':`<circle cx="430" cy="226" r="150" fill="url(#fireG)" opacity="${.6*f}"/>`}
   <rect x="412" y="184" width="36" height="12" rx="4" fill="#3a2a22"/><rect x="408" y="196" width="44" height="56" rx="12" fill="${cool||dark?'#39424c':'#ffe6a0'}" stroke="#3a2a22" stroke-width="5"/><rect x="412" y="252" width="36" height="10" rx="4" fill="#3a2a22"/>
   ${cool||dark?'':`<ellipse cx="430" cy="226" rx="9" ry="16" fill="#fff" opacity="${f}"/>`}</g>
  ${cool?`<circle cx="120" cy="760" r="330" fill="url(#coolG)" opacity="${.4*flick(t,.93)}"/>`:''}`;
}
function truckBG(t){
  return `<rect width="540" height="960" fill="#1a1216"/>
  <svg x="250" y="150" width="330" height="330" viewBox="0 0 330 330"><rect width="330" height="330" fill="url(#skyDawn)"/><circle cx="210" cy="250" r="140" fill="url(#fireG)" opacity=".8"/>
   ${Array.from({length:7},(_,i)=>pine(((i*90-t*140)%630+630)%630-150,340,200+rnd(i)*80,56,'#1c2c3a')).join('')}</svg>
  <path d="M250 150H540V480H250Z" fill="none" stroke="#0c080a" stroke-width="26"/><path d="M250 150L210 480" stroke="#0c080a" stroke-width="40"/>
  <rect x="-20" y="150" width="250" height="820" rx="50" fill="#4a3430"/><rect x="-20" y="150" width="250" height="820" rx="50" fill="#000" opacity=".35"/>
  <rect x="30" y="110" width="150" height="120" rx="30" fill="#5a403a"/><rect x="0" y="480" width="540" height="480" fill="#1a1216" opacity=".0"/>
  <path d="M210 480H540V960H210Z" fill="#241a1e"/><rect x="230" y="500" width="330" height="26" rx="10" fill="#3a2c30"/>
  <circle cx="470" cy="330" r="300" fill="url(#fireG)" opacity=".28"/>`;
}

/* ================= props ================= */
// walkie-talkie, centred on its body. who: 'nora' (star) | 'sam' (blue tape)
function radio(x,y,s,who,o={}){
  const t=o.t||0, on=!o.off, talk=o.talk&&on;
  const arcs=talk?[0,1,2].map(i=>{const p=((t*1.6+i/3)%1);return `<circle cx="0" cy="34" r="${50+p*90}" fill="none" stroke="${o.arc||'#ffe9a8'}" stroke-width="${5*(1-p)+1}" opacity="${(1-p)*.8}"/>`}).join(''):'';
  return `<g transform="translate(${x},${y}) rotate(${(o.rot||0)+(talk?Math.sin(t*40)*1.2:0)}) scale(${s})">
  ${arcs}
  <rect x="-58" y="-214" width="20" height="100" rx="9" fill="#14171c"/><rect x="-55" y="-214" width="6" height="96" rx="3" fill="#48505c"/>
  <rect x="26" y="-138" width="30" height="24" rx="6" fill="#1a1d22"/><rect x="30" y="-134" width="4" height="18" fill="#5a626e"/><rect x="38" y="-134" width="4" height="18" fill="#5a626e"/><rect x="46" y="-134" width="4" height="18" fill="#5a626e"/>
  <rect x="-80" y="-44" width="14" height="70" rx="6" fill="${talk?'#ff5a3c':'#1a1d22'}"/>
  <rect x="-72" y="-120" width="144" height="276" rx="24" fill="url(#orange)"/>
  <rect x="34" y="-120" width="38" height="276" rx="20" fill="#000" opacity=".2"/><rect x="-66" y="-114" width="10" height="250" rx="5" fill="#fff" opacity=".28"/>
  <rect x="-54" y="-100" width="108" height="236" rx="14" fill="#15181d"/>
  <rect x="-42" y="-88" width="84" height="40" rx="6" fill="${on?'#b9ff8a':'#27302a'}" ${on?'filter="url(#glow)"':''}/>
  ${on?`<text x="0" y="-59" text-anchor="middle" font-size="24" fill="#16361a" style="font-family:'DejaVu Sans Mono',monospace">CH 3</text>`:''}
  <circle cx="0" cy="34" r="44" fill="#0b0d10" stroke="#2a2f38" stroke-width="4"/>
  ${[-26,-13,0,13,26].map(e=>`<rect x="${-Math.sqrt(1600-e*e*1.6)}" y="${34+e-2.5}" width="${2*Math.sqrt(1600-e*e*1.6)}" height="5" rx="2.5" fill="#39404c"/>`).join('')}
  <circle cx="40" cy="-30" r="7" fill="${!on?'#2a2f38':talk?'#ff4a3c':'#5dff8a'}" ${on?'filter="url(#glow)"':''}/>
  ${who==='sam'?`<g transform="rotate(-3)"><rect x="-76" y="92" width="152" height="34" fill="#2f7df0"/><rect x="-76" y="92" width="152" height="8" fill="#6fa8ff" opacity=".7"/><text x="0" y="119" text-anchor="middle" font-size="26" fill="#fff">SAM</text></g>`
   :`<g transform="rotate(2)"><rect x="-50" y="94" width="100" height="32" rx="4" fill="#fff6d8"/><text x="-8" y="119" text-anchor="middle" font-size="24" fill="#3a2a22">NORA</text><path d="M36 100l3 7 8 .6-6 5 2 8-7-4-7 4 2-8-6-5 8-.6Z" fill="#ffb81f"/></g>`}
  ${o.tape?`<g transform="rotate(-8)"><rect x="-96" y="-36" width="110" height="46" fill="#c9d2d8"/><rect x="-96" y="-36" width="110" height="10" fill="#fff" opacity=".5"/><path d="M14 -36l8 8-8 7 8 8-8 8 8 8-8 7Z" fill="#c9d2d8"/></g>`:''}
  </g>`;
}
// hand gripping something of width w (local coords, object centred on 0)
function grip(w,skin='url(#skinN)',sh='#c98d6c'){
  return `${[0,1,2,3].map(i=>`<rect x="${-w/2-16}" y="${-30+i*26}" width="48" height="23" rx="11.5" fill="${skin}" stroke="${sh}" stroke-width="2"/>`).join('')}
  <rect x="${w/2-34}" y="-8" width="50" height="26" rx="13" fill="${skin}" stroke="${sh}" stroke-width="2" transform="rotate(-24 ${w/2} 0)"/>`;
}
function torch(x,y,s,rot,o={}){   // flashlight pointing along +x in local coords
  const lit=o.lit===undefined?1:o.lit, lv=o.level===undefined?3:o.level;
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
  ${lit>0?`<path d="M112 -40L900 -330V330L112 40Z" fill="url(#beamG)" opacity="${lit*.9}"/><path d="M112 -22L900 -120V120L112 22Z" fill="url(#beamG)" opacity="${lit*.6}"/>`:''}
  <rect x="-170" y="-28" width="210" height="56" rx="14" fill="url(#torchB)"/>
  ${[-150,-130,-110,-90].map(e=>`<rect x="${e}" y="-28" width="7" height="56" fill="#000" opacity=".22"/>`).join('')}
  <rect x="-170" y="-28" width="210" height="10" rx="5" fill="#fff" opacity=".25"/>
  <path d="M40 -30L92 -46H112V46H92L40 30Z" fill="url(#metal)"/><rect x="104" y="-48" width="12" height="96" rx="5" fill="#2a3038"/>
  <ellipse cx="116" cy="0" rx="9" ry="42" fill="${lit>0?'#fffbe0':'#4a545e'}" opacity="${lit>0?.6+.4*lit:1}" ${lit>0?'filter="url(#glow)"':''}/>
  <rect x="-46" y="-40" width="40" height="16" rx="7" fill="#1a1d22"/>
  <rect x="-66" y="-9" width="76" height="22" rx="6" fill="#14171c"/>${[0,1,2].map(i=>`<rect x="${-61+i*23}" y="-5" width="19" height="14" rx="3" fill="${i<lv?(lv===1?'#ff4a3c':'#7dff6a'):'#2c333b'}" ${i<lv?'filter="url(#glow)"':''}/>`).join('')}
  ${o.hand?`<g transform="translate(-112,0)">${grip(56)}</g>`:''}
  </g>`;
}

/* ================= characters (head centred on 0,0) ================= */
// NORA: copper braids, freckles, mustard puffer vest with a star patch on HER left. o.copy -> the thing wearing her (mirrored!)
function nora(x,y,s,ex,o={}){
  const t=o.t||0, c=!!o.copy;
  const X={sleepy:{ry:8,ir:10,b:[4,3]},neutral:{ry:19,ir:11.5,b:[0,0]},scared:{ry:23,ir:8.5,b:[-13,-3]},worry:{ry:20,ir:10.5,b:[-10,2]},
    brave:{ry:16,ir:11,b:[9,-7]},smile:{ry:16,ir:11.5,b:[-3,-3]},hush:{ry:22,ir:9.5,b:[-11,-2]},gasp:{ry:24,ir:8,b:[-14,-8]}}[ex]||{ry:19,ir:11.5,b:[0,0]};
  const blink=!c&&((t+1.3)%3.9)<.13, ry=blink?2:X.ry, lx=o.look||0, ly=o.lookY||0;
  const skin=c?'url(#skinC)':'url(#skinN)', hair=c?'url(#hairC)':'url(#hairN)', hs=c?'#1a2c2d':'#8f3414', hh=c?'#8fb5ae':'#ffab6a';
  const eye=sx=>c?`<circle cx="${sx*32}" cy="8" r="34" fill="url(#cyanG)" opacity="${.7+.3*Math.sin(t*5+sx)}"/><circle cx="${sx*32}" cy="8" r="${17+Math.sin(t*3)*1}" fill="#eafff8" filter="url(#glow)"/><circle cx="${sx*32+lx}" cy="8" r="3.2" fill="#12302c"/>`
   :`<ellipse cx="${sx*32}" cy="8" rx="19" ry="${ry}" fill="#fff"/>${blink?'':`<circle cx="${sx*32+lx}" cy="${9+ly+(ex==='sleepy'?3:0)}" r="${Math.min(X.ir,ry+3)}" fill="#3f9a6a"/><circle cx="${sx*32+lx}" cy="${9+ly+(ex==='sleepy'?3:0)}" r="${X.ir*.48}" fill="#10221a"/><circle cx="${sx*32+lx-4}" cy="${4+ly}" r="3.2" fill="#fff"/>`}
    ${ex==='sleepy'&&!blink?`<path d="M${sx*32-20} 8a20 10 0 0 1 40 0Z" fill="#e9b08c"/>`:''}
    <path d="M${sx*32-19} ${8-ry*.55}Q${sx*32} ${8-ry-5} ${sx*32+19} ${8-ry*.55}" stroke="#4a2416" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M${sx*14} ${-28+X.b[0]}Q${sx*34} ${-36+(X.b[0]+X.b[1])/2} ${sx*54} ${-27+X.b[1]}" stroke="#a8431c" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  let mouth;
  if(c) mouth=`<path d="M-48 34Q0 100 48 34Q0 62 -48 34Z" fill="#f4fffb" stroke="#12302c" stroke-width="4.5" stroke-linejoin="round"/><path d="M-30 50V60M-15 55V70M0 57V74M15 55V70M30 50V60" stroke="#12302c" stroke-width="2.5"/>`;
  else if(ex==='scared'||ex==='gasp') mouth=`<ellipse cx="0" cy="57" rx="${ex==='gasp'?13:10}" ry="${ex==='gasp'?17:13}" fill="#5a1d2a"/><ellipse cx="0" cy="${ex==='gasp'?66:63}" rx="6" ry="4.5" fill="#d9697a"/>`;
  else if(ex==='worry'||ex==='hush') mouth=`<path d="M-13 58Q-5 51 3 56Q9 59 14 54" fill="none" stroke="#8a3340" stroke-width="5" stroke-linecap="round"/>`;
  else if(ex==='brave') mouth=`<path d="M-13 57Q0 53 13 56" fill="none" stroke="#8a3340" stroke-width="5.5" stroke-linecap="round"/>`;
  else if(ex==='smile') mouth=`<path d="M-22 48Q0 72 22 48Q0 58 -22 48Z" fill="#fff" stroke="#8a3340" stroke-width="4.5" stroke-linejoin="round"/>`;
  else if(ex==='sleepy') mouth=`<ellipse cx="2" cy="56" rx="6" ry="4" fill="#8a3340"/>`;
  else mouth=`<path d="M-11 54Q0 58 11 54" fill="none" stroke="#8a3340" stroke-width="5" stroke-linecap="round"/>`;
  const braid=sx=>{const sw=Math.sin(t*1.3+sx)*2;return `<g transform="rotate(${sw} ${sx*74} 30)">${[0,1,2,3,4,5].map(i=>`<ellipse cx="${sx*(77+(i%2?5:-5))}" cy="${44+i*29}" rx="17" ry="19" fill="${hair}" stroke="${hs}" stroke-width="2.5"/><path d="M${sx*(77+(i%2?5:-5))-8} ${38+i*29}q8 -6 14 2" stroke="${hh}" stroke-width="3" fill="none" opacity=".6"/>`).join('')}
    <rect x="${sx*77-12}" y="208" width="24" height="13" rx="5" fill="${c?'#2f4a48':'#2bb5a6'}"/><path d="M${sx*77-12} 221Q${sx*77} 268 ${sx*77+12} 221Z" fill="${hair}"/></g>`};
  let item='';
  if(o.item==='hush') item=`<path d="M70 560Q66 300 22 130" stroke="${c?'url(#knitC)':'url(#knit)'}" stroke-width="50" stroke-linecap="round" fill="none"/><ellipse cx="14" cy="104" rx="26" ry="24" fill="${skin}"/><rect x="-4" y="50" width="16" height="50" rx="8" fill="${skin}" stroke="#c98d6c" stroke-width="2"/><path d="M-10 96q-8 8 0 20M36 94q8 10 0 22" stroke="#c98d6c" stroke-width="2.5" fill="none"/>`;
  if(o.item==='radio') item=`<path d="M196 620Q200 440 128 330" stroke="url(#knit)" stroke-width="50" stroke-linecap="round" fill="none"/>${radio(104,256,.62,o.who||'nora',{t,rot:-10,talk:o.talk,off:o.off})}<g transform="translate(104,296) rotate(-10) scale(.62)"><g transform="scale(-1,1)">${grip(144)}</g></g>`;
  if(o.item==='torch') item=`<path d="M-190 620Q-196 450 -150 350" stroke="url(#knit)" stroke-width="50" stroke-linecap="round" fill="none"/>${torch(-150,300,.62,-62,{lit:o.lit,level:o.level,hand:true})}`;
  const rim=o.rim?`<path d="M54 -66Q86 -18 72 48" stroke="${o.rim}" stroke-width="6" fill="none" opacity=".75" stroke-linecap="round" filter="url(#blur2)"/><path d="M70 168C128 198 142 300 139 440" stroke="${o.rim}" stroke-width="6" fill="none" opacity=".55" stroke-linecap="round" filter="url(#blur2)"/>`:'';
  return `<g transform="translate(${x},${y}) scale(${c?-s:s},${s})" ${dimS(o.dim,o.sat)}>
  <ellipse cx="0" cy="-6" rx="92" ry="98" fill="${hair}"/>
  <g transform="translate(0,-26)">
  <path d="M-138 980V420C-142 300 -128 198 -64 166L-28 148H28L64 166C128 198 142 300 138 420V980Z" fill="${c?'url(#knitC)':'url(#knit)'}"/>
  ${[250,300,350,400,450,500,550].map(e=>`<path d="M-138 ${e}q10 8 20 0M118 ${e}q10 8 20 0" stroke="#000" stroke-width="2" fill="none" opacity=".12"/>`).join('')}
  <path d="M-98 980V420C-102 300 -92 214 -52 164L-22 236H22L52 164C92 214 102 300 98 420V980Z" fill="${c?'url(#vestC)':'url(#vestN)'}"/>
  ${[290,372,454,536].map(e=>`<path d="M-99 ${e}Q0 ${e+12} 99 ${e}" stroke="#000" stroke-width="4" fill="none" opacity=".16"/><path d="M-99 ${e+5}Q0 ${e+17} 99 ${e+5}" stroke="#fff" stroke-width="2" fill="none" opacity=".16"/>`).join('')}
  <path d="M0 236V980" stroke="#000" stroke-width="4" opacity=".3"/><rect x="-5" y="244" width="10" height="20" rx="3" fill="#d9dfe4"/>
  <path d="M52 164C92 214 102 300 98 420V980H56C70 600 84 300 30 200Z" fill="#000" opacity=".16"/>
  <g transform="translate(54,318)"><circle r="23" fill="${c?'#2f4a48':'#1f5d8a'}" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M0 -15l4.5 9.5 10.5 1-8 7 2.4 10.2L0 7.5l-9.4 5.2 2.4-10.2-8-7 10.5-1Z" fill="${c?'#b8fff0':'#ffe27a'}"/></g>
  <path d="M-52 164Q0 214 52 164L40 142H-40Z" fill="${c?'#6f9a94':'#fff8e6'}"/>
  <rect x="-21" y="70" width="42" height="84" rx="10" fill="${c?'#6fa09a':'#e0a380'}"/><path d="M-21 104Q0 130 21 104V88H-21Z" fill="#000" opacity=".22"/></g>
  <ellipse cx="0" cy="6" rx="78" ry="86" fill="${skin}"/>
  <path d="M-80 2Q-84 -88 0 -88Q84 -88 80 2Q66 -40 26 -52Q-6 -22 -80 2Z" fill="${hair}"/>
  <path d="M-52 -66Q-14 -84 30 -72" stroke="${hh}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/><path d="M26 -52Q-6 -22 -80 2" stroke="${hs}" stroke-width="3" fill="none" opacity=".5"/>
  ${braid(-1)}${braid(1)}
  ${c?'':`<ellipse cx="-50" cy="38" rx="13" ry="8" fill="#f08a7a" opacity=".5"/><ellipse cx="50" cy="38" rx="13" ry="8" fill="#f08a7a" opacity=".5"/>
  ${[[-52,28],[-42,34],[-33,27],[33,27],[42,34],[52,28],[-8,30],[8,31]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="2.2" fill="#b86a44" opacity=".7"/>`).join('')}`}
  ${eye(-1)}${eye(1)}
  <path d="M-4 26Q0 36 6 29" fill="none" stroke="${c?'#3f706a':'#c98566'}" stroke-width="4" stroke-linecap="round"/>
  ${mouth}
  ${!c&&(ex==='scared'||ex==='hush'||ex==='gasp')?`<path d="M70 -30q9 15 0 21q-9 -6 0 -21" fill="#bfe9ff"/>`:''}
  ${c?[[-60,60,0],[66,90,1.3],[-20,96,2.1]].map(q=>{const p=((t*.6+q[2])%1);return `<ellipse cx="${q[0]}" cy="${q[1]+p*60}" rx="3.5" ry="${6+p*4}" fill="#b8fff0" opacity="${.8*(1-p)}"/>`}).join(''):''}
  ${item}${rim}
  </g>`;
}
// SAM: older brother, messy dark hair, red flannel. o.copy -> the thing wearing him
function sam(x,y,s,ex,o={}){
  const t=o.t||0, c=!!o.copy;
  const X={grin:{ry:13,ir:9,b:[-6,-8]},dazed:{ry:9,ir:10,b:[2,4]},scared:{ry:19,ir:7.5,b:[-13,-4]},relief:{ry:13,ir:9,b:[-9,0]},neutral:{ry:14,ir:9,b:[0,0]},wtf:{ry:17,ir:8,b:[-12,4]}}[ex]||{ry:14,ir:9,b:[0,0]};
  const blink=!c&&ex!=='dazed'&&((t+.4)%4.3)<.13, ry=blink?2:X.ry, lx=o.look||0;
  const skin=c?'url(#skinC)':'url(#skinS)', hair=c?'url(#hairC)':'url(#hairS)';
  const eye=sx=>c?`<circle cx="${sx*29}" cy="4" r="30" fill="url(#cyanG)" opacity="${.7+.3*Math.sin(t*5+sx)}"/><circle cx="${sx*29}" cy="4" r="15" fill="#eafff8" filter="url(#glow)"/><circle cx="${sx*29+lx}" cy="4" r="3" fill="#12302c"/>`
   :`<ellipse cx="${sx*29}" cy="4" rx="16" ry="${ry}" fill="#fff"/>${blink?'':`<circle cx="${sx*29+lx}" cy="${5+(ex==='dazed'?2:0)}" r="${Math.min(X.ir,ry+2)}" fill="${ex==='dazed'?'#8a8f96':'#7a4a22'}"/><circle cx="${sx*29+lx}" cy="${5+(ex==='dazed'?2:0)}" r="${ex==='dazed'?2.2:X.ir*.5}" fill="#1a0e08"/>${ex==='dazed'?'':`<circle cx="${sx*29+lx-3}" cy="1" r="2.6" fill="#fff"/>`}`}
    ${ex==='dazed'?`<path d="M${sx*29-17} 4a17 10 0 0 1 34 0Z" fill="#cf9a72"/>`:''}
    <path d="M${sx*29-16} ${4-ry*.6}Q${sx*29} ${4-ry-4} ${sx*29+16} ${4-ry*.6}" stroke="#2a180e" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M${sx*10} ${-27+X.b[0]}L${sx*50} ${-29+X.b[1]}" stroke="#2a180e" stroke-width="10" stroke-linecap="round"/>`;
  let mouth;
  if(c) mouth=`<path d="M-46 36Q0 98 46 36Q0 60 -46 36Z" fill="#f4fffb" stroke="#12302c" stroke-width="4.5" stroke-linejoin="round"/><path d="M-28 52V62M-14 56V70M0 58V74M14 56V70M28 52V62" stroke="#12302c" stroke-width="2.5"/>`;
  else if(ex==='grin') mouth=`<path d="M-32 44Q0 84 32 44Z" fill="#fff" stroke="#5a2418" stroke-width="5" stroke-linejoin="round"/><path d="M-22 56H22" stroke="#d8d8d8" stroke-width="2"/>`;
  else if(ex==='scared'||ex==='wtf') mouth=`<ellipse cx="0" cy="58" rx="13" ry="${ex==='wtf'?9:15}" fill="#4a1820"/>`;
  else if(ex==='dazed') mouth=`<ellipse cx="0" cy="58" rx="8" ry="5" fill="#4a1820"/>`;
  else if(ex==='relief') mouth=`<path d="M-20 52Q0 70 20 52" fill="none" stroke="#6a2a20" stroke-width="5.5" stroke-linecap="round"/>`;
  else mouth=`<path d="M-13 57H13" stroke="#6a2a20" stroke-width="5.5" stroke-linecap="round"/>`;
  let item='';
  if(o.item==='radio') item=`<path d="M210 640Q214 430 126 300" stroke="url(#${c?'plaidC':'plaid'})" stroke-width="58" stroke-linecap="round" fill="none"/>${radio(98,218,.62,'sam',{t,rot:-14,talk:o.talk})}<g transform="translate(98,258) rotate(-14) scale(.62)"><g transform="scale(-1,1)">${grip(144,skin,'#ac7450')}</g></g>`;
  const rim=o.rim?`<path d="M50 -72Q80 -20 66 50" stroke="${o.rim}" stroke-width="6" fill="none" opacity=".75" stroke-linecap="round" filter="url(#blur2)"/><path d="M76 172C140 200 156 300 152 440" stroke="${o.rim}" stroke-width="6" fill="none" opacity=".55" stroke-linecap="round" filter="url(#blur2)"/>`:'';
  return `<g transform="translate(${x},${y}) scale(${c?-s:s},${s})" ${dimS(o.dim,o.sat)}>
  <g transform="translate(0,-16)">
  <path d="M-152 980V430C-156 300 -138 204 -70 170L-30 152H30L70 170C138 204 156 300 152 430V980Z" fill="url(#${c?'plaidC':'plaid'})"/>
  <path d="M70 170C138 204 156 300 152 430V980H100C116 600 124 300 44 190Z" fill="#000" opacity="${.22}"/>
  <path d="M-30 152L0 250L30 152Z" fill="${c?'#4f7f7a':'#8d949c'}"/>
  <path d="M-64 168L-28 148L-6 236L-40 262Z" fill="url(#${c?'plaidC':'plaid'})" stroke="#000" stroke-opacity=".3" stroke-width="3"/><path d="M64 168L28 148L6 236L40 262Z" fill="url(#${c?'plaidC':'plaid'})" stroke="#000" stroke-opacity=".3" stroke-width="3"/>
  <path d="M0 250V980" stroke="#000" stroke-width="4" opacity=".3"/>${[300,380,460].map(e=>`<circle cx="9" cy="${e}" r="5" fill="#f4e6c8" stroke="#000" stroke-opacity=".3"/>`).join('')}
  <rect x="-25" y="66" width="50" height="96" rx="10" fill="${c?'#6fa09a':'#c98f66'}"/><path d="M-25 100Q0 130 25 100V80H-25Z" fill="#000" opacity=".25"/></g>
  <ellipse cx="-74" cy="12" rx="12" ry="19" fill="${skin}"/><ellipse cx="74" cy="12" rx="12" ry="19" fill="${skin}"/>
  <ellipse cx="0" cy="4" rx="72" ry="90" fill="${skin}"/>
  <path d="M-76 -4Q-92 -68 -46 -94L-36 -114L-16 -96L2 -120L20 -96L42 -112L48 -90Q94 -64 76 -2Q64 -42 30 -50Q-6 -40 -40 -56Q-66 -44 -76 -4Z" fill="${hair}"/>
  <path d="M-48 -78Q-20 -96 16 -84" stroke="${c?'#8fb5ae':'#8a6040'}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>
  ${eye(-1)}${eye(1)}
  <path d="M-4 20Q-10 36 6 37" fill="none" stroke="${c?'#3f706a':'#ac7450'}" stroke-width="4.5" stroke-linecap="round"/>
  ${mouth}
  ${!c&&(ex==='scared'||ex==='wtf')?`<path d="M64 -34q9 15 0 21q-9 -6 0 -21" fill="#bfe9ff"/>`:''}
  ${c?[[-56,60,0],[60,92,1.3]].map(q=>{const p=((t*.6+q[2])%1);return `<ellipse cx="${q[0]}" cy="${q[1]+p*60}" rx="3.5" ry="${6+p*4}" fill="#b8fff0" opacity="${.8*(1-p)}"/>`}).join(''):''}
  ${item}${rim}
  </g>`;
}
// flat silhouettes (shadow on the tent wall, far figures)
function samSil(x,y,s,tilt,col='#0c0403'){
  return `<g transform="translate(${x},${y}) scale(${s})" fill="${col}">
  <path d="M-152 980V430C-156 300 -138 204 -70 170L-30 152H30L70 170C138 204 156 300 152 430V980Z"/>
  <g transform="rotate(${tilt} 0 120)"><rect x="-25" y="66" width="50" height="96" rx="10"/><ellipse cx="0" cy="4" rx="74" ry="90"/><ellipse cx="-74" cy="12" rx="12" ry="19"/><ellipse cx="74" cy="12" rx="12" ry="19"/>
  <path d="M-76 -4Q-92 -68 -46 -94L-36 -114L-16 -96L2 -120L20 -96L42 -112L48 -90Q94 -64 76 -2Z"/></g></g>`;
}
function noraSil(x,y,s,col='#061014'){
  return `<g transform="translate(${x},${y}) scale(${s})" fill="${col}"><path d="M-138 980V420C-142 300 -128 198 -64 166L-28 148H28L64 166C128 198 142 300 138 420V980Z"/><ellipse cx="0" cy="0" rx="90" ry="96"/>
  ${[-1,1].map(sx=>`<rect x="${sx*77-18}" y="20" width="36" height="200" rx="18"/><path d="M${sx*77-12} 215Q${sx*77} 268 ${sx*77+12} 215Z"/>`).join('')}</g>`;
}
// small standing figure seen from far away (full body). kind 'sam' | 'copyN'
function figure(x,y,h,kind,t,o={}){
  const k=h/200;
  if(kind==='sam') return `<g transform="translate(${x},${y}) scale(${k})"><ellipse cx="0" cy="2" rx="40" ry="7" fill="#000" opacity=".5"/>
   <path d="M-18 0V-84H18V0H5V-70H-5V0Z" fill="${o.lit?'#2a3550':'#0a1218'}"/><path d="M-30 -84C-34 -140 -24 -152 0 -154C24 -152 34 -140 30 -84Z" fill="${o.lit?'#b8322a':'#0c151b'}"/>
   <path d="M-30 -140L-38 -84M30 -140L38 -84" stroke="${o.lit?'#b8322a':'#0c151b'}" stroke-width="11" stroke-linecap="round"/>
   <rect x="-6" y="-164" width="12" height="14" fill="${o.lit?'#dfa77c':'#0c151b'}"/><ellipse cx="0" cy="-180" rx="17" ry="20" fill="${o.lit?'#dfa77c':'#0c151b'}"/><path d="M-18 -182Q-20 -204 0 -206Q22 -204 18 -182Q8 -194 -18 -182Z" fill="${o.lit?'#3b2416':'#0c151b'}"/>
   ${o.rim?`<path d="M16 -196Q22 -180 16 -164M30 -144Q36 -120 36 -90" stroke="#bfeee6" stroke-width="3" fill="none" opacity=".8"/>`:''}
   ${o.lit&&o.face?`<circle cx="-6" cy="-180" r="2.5" fill="#1a0e08"/><circle cx="7" cy="-180" r="2.5" fill="#1a0e08"/>`:''}</g>`;
  return `<g transform="translate(${x},${y}) scale(${k})"><ellipse cx="0" cy="-196" rx="60" ry="50" fill="url(#cyanG)" opacity=".5"/>
   <path d="M-30 0C-34 -120 -26 -150 0 -152C26 -150 34 -120 30 0Z" fill="#0c1c20"/><ellipse cx="0" cy="-178" rx="19" ry="21" fill="#0c1c20"/>
   <rect x="-26" y="-176" width="9" height="50" rx="4.5" fill="#0c1c20"/><rect x="17" y="-176" width="9" height="50" rx="4.5" fill="#0c1c20"/>
   <circle cx="-7" cy="-180" r="4.2" fill="#d8fff6" filter="url(#glow)"/><circle cx="7" cy="-180" r="4.2" fill="#d8fff6" filter="url(#glow)"/>
   <path d="M-10 -170Q0 -160 10 -170" stroke="#d8fff6" stroke-width="2.4" fill="none"/></g>`;
}

/* ================= scenes ================= */
// wide: the camp. p.fig 'tent' = a shape standing next to the tent, p.fire 'on'
SC.woods=(u,d,p,t)=>{
  const f=.9+.1*Math.sin(t*6);
  return `${nightBG(t,{skip:[150,400]})}
  <ellipse cx="96" cy="566" rx="150" ry="10" fill="#3f9aa0" opacity=".55"/><ellipse cx="96" cy="566" rx="60" ry="4" fill="#dffff2" opacity=".6"/>
  ${fog(t,590,.2,21)}
  <ellipse cx="260" cy="590" rx="270" ry="170" fill="url(#fireG)" opacity="${.55*f}"/>
  <g transform="translate(250,606)" filter="url(#shadow)"><path d="M-130 0Q-110 -138 0 -150Q110 -138 130 0Z" fill="url(#tentOut)"/>
   <path d="M0 -150Q-34 -70 -44 0M0 -150Q34 -70 44 0" stroke="#7a2c10" stroke-width="3" fill="none" opacity=".6"/><path d="M0 -150V0" stroke="#7a2c10" stroke-width="4" opacity=".7"/>
   <path d="M-130 0Q-110 -138 0 -150" stroke="#ffe6a8" stroke-width="3" fill="none" opacity=".6"/>
   <clipPath id="tcl"><path d="M-130 0Q-110 -138 0 -150Q110 -138 130 0Z"/></clipPath>${p.sil?`<g clip-path="url(#tcl)"><g opacity=".5" filter="url(#blur2)">${noraSil(-34,-58,.17,'#5a2008')}</g></g>`:''}
   <path d="M-150 6L-130 0M150 6L130 0" stroke="#d8c8a0" stroke-width="2"/></g>
  ${fire(418,628,.34,t,{embers:p.fire!=='on',glow:.6})}
  ${p.fig?`<g transform="translate(${384+Math.sin(u*1.2)*2},616)">${figure(0,0,150,'copyN',t)}</g>`:''}
  ${pine(-6,980,720,170,'#04121a',Math.sin(t*.5)*.8)}${pine(548,990,640,160,'#04121a',Math.sin(t*.5+2)*.8)}
  ${[40,90,470,510].map((e,i)=>`<path d="M${e} 960q${-20+i*8} -70 ${-44+i*20} -96M${e} 960q6 -80 ${10-i*4} -110M${e} 960q30 -60 ${50-i*10} -80" stroke="#04121a" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}
  ${flies(t,12,330,640,5)}${motes(t,14,'#cfeee8')}`;
};
// Nora, medium shot. p.ex, p.bg tent|woods|lake|truck, p.light lantern|flash|dark, p.item hush|radio|torch, p.shadow (shape on the wall)
SC.nora=(u,d,p,t)=>{
  const bg=p.bg||'tent', light=p.light||'lantern';
  let B, rim, dim, sat=1;
  if(bg==='tent'){B=tentBG(t,light)+(p.shadow?`<g filter="url(#blur)" opacity="${.5+.1*Math.sin(t*5)}">${samSil(120+Math.sin(u*.8)*6,330,.95,p.shadow==='tilt'?32:0)}</g>`:'');
    rim=light==='lantern'?'#ffc46a':'#bfe8ff'; dim=light==='lantern'?1:light==='flash'?.82:.5; sat=light==='lantern'?1:.8}
  else if(bg==='woods'){B=nightBG(t,{moon:[120,250,26]})+`<g filter="url(#blur2)">${pine(60,980,760,180,'#051820')}${pine(500,1000,640,150,'#051820')}</g>`+fog(t,640,.2,5)+flies(t,8,300,620,9); rim='#9fe6e0'; dim=.72; sat=.85}
  else if(bg==='lake'){B=lakeBG(t,{mx:120})+`<path d="M0 620Q270 580 540 630V960H0Z" fill="#061a20"/>`; rim='#9fe6e0'; dim=.72; sat=.85}
  else {B=truckBG(t); rim='#ffc98a'; dim=.95}
  const nx=bg==='tent'?300:270;
  return `${B}<g transform="translate(0,${Math.sin(t*1.7)*2.5})">${nora(nx+(p.ex==='scared'||p.ex==='gasp'?Math.sin(u*31)*1.5:0),388,1.02,p.ex||'neutral',{t,item:p.item,who:p.who,talk:p.talk,off:p.off,rim,dim,sat,look:p.look||0,lit:p.lit,level:p.level})}</g>
  ${bg==='tent'?`<path d="M-20 960V850Q120 790 270 840Q420 880 560 820V960Z" fill="url(#quilt)"/><path d="M-20 960V850Q120 790 270 840Q420 880 560 820V960Z" fill="#000" opacity=".45"/>`:''}
  ${motes(t,16,rim)}`;
};
// Sam, close. p.ex, p.bg fire|lake|truck|woods, p.item radio, p.copy
SC.sam=(u,d,p,t)=>{
  const bg=p.bg||'fire';
  let B, rim, dim=1, F='';
  if(bg==='fire'){B=`<rect width="540" height="960" fill="url(#skyDusk)"/><circle cx="270" cy="560" r="250" fill="#ffd27a" opacity=".25" filter="url(#soft)"/>${pineRow(3,12,560,190,'#3a2350',t)}${fog(t,540,.2,2,'#ffc9a0')}${pineRow(31,8,640,300,'#22163a',t)}<rect y="640" width="540" height="320" fill="#1a1028"/>`;
    rim='#ffb347'; F=`<circle cx="270" cy="900" r="420" fill="url(#fireG)" opacity="${.5+.08*Math.sin(t*9)}"/>`}
  else if(bg==='lake'){B=lakeBG(t,{mx:420}); rim='#9fe6e0'; dim=.7}
  else if(bg==='woods'){B=nightBG(t,{moon:[420,240,26]})+`<g filter="url(#blur2)">${pine(40,980,760,180,'#051820')}${pine(520,1000,640,150,'#051820')}</g>`+fog(t,640,.2,5); rim='#ffb347'; dim=.85; F=`<circle cx="270" cy="960" r="420" fill="url(#fireG)" opacity="${.45+.08*Math.sin(t*9)}"/>`}
  else {B=truckBG(t); rim='#ffc98a'; dim=.95}
  return `${B}<g transform="translate(0,${Math.sin(t*1.5)*2.5})">${sam(268,392,1.0,p.ex||'neutral',{t,item:p.item,talk:p.talk,rim,dim,sat:dim<.8?.8:1,copy:p.copy,look:p.look||0})}</g>${F}${motes(t,14,rim)}${p.tag?`<g transform="translate(270,200)" filter="url(#shadow)"><rect x="-104" y="-22" width="208" height="44" rx="8" fill="#1a1028" stroke="#ffb347" stroke-width="3"/><text y="9" text-anchor="middle" font-size="22" fill="#ffd9a0">${esc(p.tag)}</text></g>`:''}`;
};
// empty sleeping bag with Sam's radio beside the pillow. p.focus -> ring on the radio
SC.bag=(u,d,p,t)=>{
  const f=flick(t,.94), bx=270+Math.sin(u*.9)*14, by=430+Math.cos(u*.7)*10;
  return `<rect width="540" height="960" fill="#1b2a30"/><rect width="540" height="960" fill="url(#tentCool)" opacity=".8"/>
  ${[80,200,320,440].map(e=>`<path d="M${e} 0Q${e+30} 480 ${e-10} 960" stroke="#000" stroke-width="3" fill="none" opacity=".2"/>`).join('')}
  <g transform="rotate(-9 270 500)" filter="url(#shadow)">
   <rect x="92" y="170" width="230" height="130" rx="50" fill="#e9e2d0"/><ellipse cx="206" cy="238" rx="62" ry="34" fill="#000" opacity=".16"/><path d="M110 200q30 -14 60 0" stroke="#fff" stroke-width="5" fill="none" opacity=".5"/>
   <path d="M70 320Q70 286 110 286H300Q340 286 340 330V980H70Z" fill="url(#quilt)"/>
   <path d="M70 320Q70 286 110 286H300Q340 286 340 330V420Q210 380 70 430Z" fill="#16325c"/>
   <path d="M340 330V980H250Q300 600 230 400Q300 390 340 420Z" fill="#000" opacity=".3"/>
   <path d="M120 420Q150 600 110 800M200 400Q230 620 210 860" stroke="#000" stroke-width="5" fill="none" opacity=".22"/>
   <path d="M340 330V980" stroke="#c9d2d8" stroke-width="6" stroke-dasharray="4 7"/></g>
  <g filter="url(#shadow)">${radio(418,400,.6,'sam',{t,rot:24})}</g>
  <ellipse cx="${bx}" cy="${by}" rx="330" ry="300" fill="url(#coolG)" opacity="${.34*f}"/>
  ${p.focus?`<circle cx="418" cy="398" r="${118+Math.sin(u*6)*6}" fill="none" stroke="#ffb347" stroke-width="6" stroke-dasharray="16 12" opacity="${clamp(u*4)}" transform="rotate(${u*40} 418 398)"/><circle cx="418" cy="398" r="170" fill="url(#fireG)" opacity=".25"/>`:''}
  ${motes(t,16,'#cfe6ff')}`;
};
// radio close-up in a hand. p.who nora|sam, p.talk, p.off, p.bg tent|dark, p.copyTalk (cyan waves)
SC.radio=(u,d,p,t)=>{
  const cool=p.bg!=='warm';
  return `${tentBG(t,cool?'flash':'lantern')}<circle cx="270" cy="420" r="300" fill="url(#${p.off?'coolG':p.copy?'cyanG':'fireG'})" opacity="${p.off?.12:.3+(p.talk?.12*Math.sin(t*20):0)}"/>
  <g transform="translate(0,${Math.sin(t*2)*3})">
   <path d="M210 1000Q230 760 262 600" stroke="url(#knit)" stroke-width="150" fill="none"/>
   <ellipse cx="268" cy="560" rx="96" ry="80" fill="url(#skinN)"/>
   <g filter="url(#shadow)">${radio(270,420,1.12,p.who||'nora',{t,talk:p.talk,off:p.off,rot:-4,arc:p.copy?'#7dffe0':'#ffe9a8'})}</g>
   <g transform="translate(270,500) rotate(-4) scale(1.12)">${grip(144)}</g>
  </g>
  ${p.off?`<g transform="translate(402,300) scale(${pop(u*3)})" filter="url(#shadow)"><rect x="-52" y="-26" width="104" height="52" rx="10" fill="#06141a" stroke="#ff6a4c" stroke-width="4"/><text y="12" text-anchor="middle" font-size="32" fill="#ff6a4c">OFF</text></g>`:''}
  ${motes(t,14,'#ffe2b0')}`;
};
// flashlight close-up. p.level 3..0, p.blink (three blinks), p.dead, p.bg tent|lake
SC.torch=(u,d,p,t)=>{
  let lit=p.level===1?(.55+.3*Math.sin(t*17))*flick(t,.7):flick(t,.9);
  if(p.blink) lit=u<.25?0:((u-.25)%0.62)<.34&&u<.25+0.62*3?1:(u>=.25+.62*3?(p.dead?0:1):0);
  if(p.dead&&!p.blink) lit=u<.5?(rnd(Math.floor(u*16))>.45?.7:0):0;
  const B=p.bg==='lake'?lakeBG(t,{mx:440})+`<rect width="540" height="960" fill="#02060c" opacity=".35"/>`:tentBG(t,'dark');
  return `${B}
  ${lit>0?`<ellipse cx="452" cy="250" rx="150" ry="170" fill="url(#coolG)" opacity="${lit*.55}"/>`:''}
  <g transform="translate(${Math.sin(t*2.2)*3},${Math.cos(t*1.8)*3})">
   <path d="M-40 1000Q60 760 150 610" stroke="url(#knit)" stroke-width="130" fill="none"/>
   <g filter="url(#shadow)">${torch(230,520,1.25,-42,{lit,level:p.level,hand:true})}</g></g>
  ${lit>0?motes(t,22,'#fff6d0'):''}`;
};
// the tent wall from inside, firelight behind it. p.stage far|near|tilt|eyes|gone, p.beam
SC.wall=(u,d,p,t)=>{
  const f=.82+.12*Math.sin(t*8)+.06*Math.sin(t*19), st=p.stage||'near';
  const S={far:[330,430,.5,0,.6],near:[292,400,1.05,0,.88],tilt:[292,400,1.05,34*ease(u*1.6),.9],eyes:[285,395,1.18,34,.92]}[st];
  return `<rect width="540" height="960" fill="#3a1a10"/>
  <circle cx="320" cy="520" r="560" fill="url(#fireG)" opacity="${f}"/><circle cx="320" cy="560" r="300" fill="url(#fireG)" opacity="${f*.7}"/>
  ${S?`<g filter="url(#${st==='far'?'blur3':'blur'})" opacity="${S[4]}" transform="translate(${Math.sin(u*1.1)*5},0)">${samSil(S[0],S[1],S[2],S[3])}</g>`:''}
  ${st==='eyes'?`<g transform="translate(${Math.sin(u*1.1)*5},0)" opacity="${clamp(u*3)}"><g transform="rotate(34 285 536)"><circle cx="250" cy="398" r="13" fill="#eafff8" filter="url(#glow)"/><circle cx="320" cy="398" r="13" fill="#eafff8" filter="url(#glow)"/><path d="M236 452Q285 500 334 452" stroke="#eafff8" stroke-width="6" fill="none" stroke-linecap="round" filter="url(#glow)"/></g></g>`:''}
  <rect width="540" height="960" fill="#7a3414" opacity=".12"/>
  ${[-240,-120,0,120,240].map(e=>`<path d="M270 40Q${270+e*.8} 460 ${270+e*1.5} 960" stroke="#000" stroke-width="4" fill="none" opacity=".3"/><path d="M274 40Q${274+e*.8} 460 ${274+e*1.5} 960" stroke="#ffd8a0" stroke-width="1.5" fill="none" opacity=".14"/>`).join('')}
  <path d="M0 300Q270 230 540 300" stroke="#000" stroke-width="4" fill="none" opacity=".25"/>
  ${Array.from({length:14},(_,i)=>`<path d="M${rnd(i)*540} ${150+rnd(i+20)*600}q${10+rnd(i+3)*30} ${20+rnd(i+6)*40} ${-6+rnd(i+8)*20} ${70+rnd(i+4)*50}" stroke="#000" stroke-width="2" fill="none" opacity=".12"/>`).join('')}
  ${p.beam?`<ellipse cx="${250+Math.sin(u*2.3)*26}" cy="${420+Math.cos(u*1.9)*18}" rx="150" ry="130" fill="url(#coolG)" opacity="${.4*flick(t,.85)}"/>`:''}
  <path d="M-20 960V800Q140 740 300 800Q440 850 560 780V960Z" fill="#0a0506" opacity=".9"/>
  <g opacity=".9">${noraSil(110,800,.62,'#0a0506')}</g>
  ${motes(t,14,'#ffd8a0')}`;
};
// tent zipper close-up. p.from/p.to slider position 0..1, p.hand (you hold it), p.eye (something looks in), p.jerk
SC.zip=(u,d,p,t)=>{
  const a=p.jerk?clamp(Math.floor(u*3.2)/3.2/Math.max(d,.1)+(u*3.2%1>.8?.04:0)):ease(u/Math.max(d,.1));
  const pos=LP(p.from===undefined?0:p.from,p.to===undefined?0:p.to,a), ys=200+pos*330, w=18+pos*120;
  const f=.85+.15*Math.sin(t*8), sh=p.jerk?Math.sin(u*60)*1.5:p.hand?Math.sin(u*45)*1:0;
  return `<rect width="540" height="960" fill="#6a3018"/><rect width="540" height="960" fill="url(#tentIn)" opacity=".85"/><circle cx="300" cy="520" r="460" fill="url(#fireG)" opacity="${.5*f}"/>
  <path d="M270 0H540V960H270Z" fill="#000" opacity=".28"/>
  ${[20,110,200,330,420,510].map((e,i)=>`<path d="M${e} 0Q${e+(e<270?40:-40)} 480 ${e+(i%2?14:-14)} 960" stroke="#000" stroke-width="26" fill="none" opacity=".1" filter="url(#blur)"/><path d="M${e+16} 0Q${e+16+(e<270?40:-40)} 480 ${e+16+(i%2?14:-14)} 960" stroke="#ffd8a0" stroke-width="10" fill="none" opacity=".07" filter="url(#blur)"/>`).join('')}
  <path d="M236 0V960H304V0Z" fill="#2a1410" opacity=".75"/><path d="M240 0V960M300 0V960" stroke="#e8c890" stroke-width="2" stroke-dasharray="7 6" opacity=".5"/>
  <ellipse cx="${200+Math.sin(u*1.7)*20}" cy="${470+Math.cos(u*1.3)*16}" rx="230" ry="210" fill="url(#coolG)" opacity="${.3*flick(t,.9)}"/>
  ${[60,150,390,480].map(e=>`<path d="M${e} 0Q${e+(e<270?24:-24)} 480 ${e} 960" stroke="#000" stroke-width="3" fill="none" opacity=".22"/>`).join('')}
  ${pos>.01?`<path d="M270 ${ys}Q${270-w*.5} ${ys-80} ${270-w} 150V120H${270+w}V150Q${270+w*.5} ${ys-80} 270 ${ys}Z" fill="#030a14"/>
   <svg x="${270-w}" y="120" width="${w*2}" height="${ys-120}" viewBox="${270-w} 120 ${w*2} ${ys-120}"><clipPath id="zc"><path d="M270 ${ys}Q${270-w*.5} ${ys-80} ${270-w} 150V120H${270+w}V150Q${270+w*.5} ${ys-80} 270 ${ys}Z"/></clipPath>
   <g clip-path="url(#zc)"><rect x="100" y="100" width="340" height="500" fill="#061624"/>${pine(240,520,300,70,'#0b2a33')}${pine(310,540,340,80,'#082028')}<circle cx="290" cy="170" r="60" fill="url(#moonG)"/>
   ${p.eye?`<g transform="translate(${270+Math.sin(u*2)*4},${Math.min(330,ys-110)})" opacity="${clamp((u-.3)*3)}"><circle r="70" fill="url(#cyanG)"/><circle r="27" fill="#eafff8" filter="url(#glow)"/><circle cx="${Math.sin(u*3)*6}" cy="2" r="6" fill="#12302c"/><path d="M-60 92Q0 150 60 92Q0 116 -60 92Z" fill="#f4fffb" stroke="#12302c" stroke-width="4"/><path d="M-30 108V122M-10 113V130M10 113V130M30 108V122" stroke="#12302c" stroke-width="2.5"/></g>`:''}</g></svg>
   <path d="M${270-w} 150Q${270-w*.5} ${ys-80} 270 ${ys}L${270-w-26} ${ys-60}Q${270-w-30} 300 ${270-w-18} 150Z" fill="#a85a2c" opacity=".7"/><path d="M${270+w} 150Q${270+w*.5} ${ys-80} 270 ${ys}L${270+w+26} ${ys-60}Q${270+w+30} 300 ${270+w+18} 150Z" fill="#3a180c" opacity=".7"/>`:''}
  ${Array.from({length:36},(_,i)=>{const y=ys+14+i*22; return y>960?'':`<rect x="${i%2?258:270}" y="${y}" width="12" height="9" rx="2" fill="url(#metal)"/>`}).join('')}
  <path d="M256 ${ys+8}V960M284 ${ys+8}V960" stroke="#1a1d22" stroke-width="3" opacity=".6"/>
  <g transform="translate(${270+sh},${ys})" filter="url(#shadow)"><rect x="-20" y="-16" width="40" height="52" rx="9" fill="url(#metal)" stroke="#2a3038" stroke-width="3"/><rect x="-9" y="26" width="18" height="60" rx="8" fill="none" stroke="url(#metal)" stroke-width="7"/><circle cy="2" r="6" fill="#2a3038"/>
   ${p.hand?`<path d="M250 460Q150 240 60 80" stroke="url(#knit)" stroke-width="110" fill="none"/><ellipse cx="42" cy="56" rx="52" ry="46" fill="url(#skinN)"/>${[0,1,2,3].map(i=>`<rect x="-22" y="${6+i*23}" width="58" height="21" rx="10.5" fill="url(#skinN)" stroke="#c98d6c" stroke-width="2"/>`).join('')}<rect x="-8" y="-22" width="52" height="24" rx="12" fill="url(#skinN)" stroke="#c98d6c" stroke-width="2" transform="rotate(-18 20 -10)"/>`:''}</g>
  ${motes(t,12,'#ffd8a0')}`;
};
// campfire, wide. p.time dusk|night, p.who sam|copy|none, p.radios, p.loop
SC.camp=(u,d,p,t)=>{
  const dusk=p.time==='dusk';
  const B=dusk?`<rect width="540" height="960" fill="url(#skyDusk)"/>${pineRow(3,13,520,170,'#4a2a5a',t)}${fog(t,500,.22,2,'#ffc9a0')}${pineRow(31,9,570,270,'#2a1a40',t,-40,580,[170,380])}<rect y="560" width="540" height="400" fill="#1c1228"/>`
    :nightBG(t,{skip:[170,380],moon:[420,230,28]});
  let who='';
  if(p.who==='sam') who=sam(270,380,.52,'grin',{t,item:'radio',talk:p.talk,rim:'#ffb347'});
  if(p.who==='copy') who=nora(270+Math.sin(u*1.4)*3,392,.52,'',{t,copy:true,rim:'#ffb347'});
  if(p.who==='copyS') who=sam(270+Math.sin(u*1.4)*3,388,.52,'',{t,copy:true,rim:'#ffb347'});
  return `${B}
  <g transform="translate(96,600)" filter="url(#shadow)" opacity="${dusk?1:.85}"><path d="M-90 0Q-76 -96 0 -104Q76 -96 90 0Z" fill="${dusk?'#e07a2c':'#5a3020'}"/><path d="M0 -104V0" stroke="#000" stroke-width="3" opacity=".4"/></g>
  <ellipse cx="270" cy="700" rx="330" ry="150" fill="url(#fireG)" opacity=".6"/>
  ${who}
  <path d="M0 640Q270 610 540 640V960H0Z" fill="${dusk?'#1c1228':'#071c20'}"/><ellipse cx="270" cy="760" rx="330" ry="170" fill="url(#fireG)" opacity=".55"/>
  <g filter="url(#shadow)"><rect x="96" y="600" width="348" height="52" rx="26" fill="url(#wood)"/><ellipse cx="444" cy="626" rx="12" ry="26" fill="#c79a66"/><path d="M130 614h200M160 634h180" stroke="#000" stroke-width="3" opacity=".25"/></g>
  ${p.radios?`<g filter="url(#shadow)">${radio(196,566,.3,'sam',{t,rot:-6,talk:p.loop,tape:true,arc:'#7dffe0'})}${radio(344,566,.3,'nora',{t:t+.3,rot:6,talk:p.loop,arc:'#7dffe0'})}</g>`:''}
  ${fire(270,800,.95,t,{embers:p.fire==='low'})}
  ${pine(-20,1000,700,170,'#04121a',Math.sin(t*.5)*.8)}${pine(560,1010,640,160,'#04121a',Math.sin(t*.5+2)*.8)}
  ${flies(t,8,260,560,3)}${motes(t,12,'#ffd8a0')}
  ${p.tag?`<g transform="translate(270,196)" filter="url(#shadow)"><rect x="-112" y="-22" width="224" height="44" rx="8" fill="#1a1028" stroke="#ffb347" stroke-width="3"/><text y="9" text-anchor="middle" font-size="22" fill="#ffd9a0">${esc(p.tag)}</text></g>`:''}`;
};
// the lake + dock. p.stage sam (he stands at the end) | blink (your light hits him) | climb (it is on the dock) | empty ; p.copy false hides the thing in the water
SC.lake=(u,d,p,t)=>{
  const st=p.stage||'sam';
  const bl=st==='blink'?(u<.25?0:((u-.25)%.62)<.34&&u<.25+.62*3?1:0):0;
  const turned=st==='blink'&&u>.25+.62*2;
  return `${lakeBG(t,{mx:404})}
  ${p.copy===false||st==='climb'?'':`<g transform="translate(${372+Math.sin(u*.8)*3},512)"><ellipse cx="0" cy="0" rx="${44+Math.sin(t*2)*6}" ry="7" fill="none" stroke="#9fe6e0" stroke-width="2.5" opacity=".6"/><ellipse cx="0" cy="0" rx="${70+Math.sin(t*2+1)*8}" ry="11" fill="none" stroke="#9fe6e0" stroke-width="2" opacity=".3"/>
    <svg x="-60" y="-150" width="120" height="150" viewBox="-60 -230 120 150">${figure(0,0,170,'copyN',t)}</svg></g>`}
  <path d="M228 548H316L420 980H96Z" fill="#2e1d12"/><path d="M228 548H316L420 980H96Z" fill="url(#wood)" opacity=".7"/>
  ${[0,1,2,3,4,5,6,7].map(i=>{const z=(i/8)**1.7, y=548+z*432; return `<path d="M${228-132*z} ${y}H${316+104*z}" stroke="#000" stroke-width="${1.5+z*4}" opacity=".45"/>`}).join('')}
  <path d="M228 548L96 980" stroke="#bfeee6" stroke-width="3" opacity=".35"/>
  ${[[214,560,34],[330,560,34],[150,760,60],[388,760,60]].map(q=>`<rect x="${q[0]-q[2]*.14}" y="${q[1]-q[2]}" width="${q[2]*.28}" height="${q[2]*1.5}" rx="3" fill="#1c120b"/><rect x="${q[0]-q[2]*.14}" y="${q[1]-q[2]}" width="${q[2]*.08}" height="${q[2]*1.5}" fill="#bfeee6" opacity=".25"/>`).join('')}
  ${bl?`<ellipse cx="270" cy="500" rx="110" ry="130" fill="url(#coolG)" opacity=".9"/><path d="M150 980L236 420H304L400 980Z" fill="url(#coolG)" opacity=".35"/>`:''}
  ${st==='empty'?'':st==='climb'?`<g transform="translate(270,${560-ease(u*.8)*14})"><ellipse cx="0" cy="-150" rx="120" ry="110" fill="url(#cyanG)" opacity=".4"/>${figure(0,0,150,'copyN',t)}</g>`
    :figure(270+(turned?0:Math.sin(u*.9)*1.5),562,150,'sam',t,{rim:true,lit:bl||turned,face:turned})}
  ${fog(t,600,.18,31)}${flies(t,7,300,540,11)}${motes(t,12,'#cfeee8')}`;
};
// the copy, close. p.form nora|sam, p.where lake|fire, p.near
SC.copy=(u,d,p,t)=>{
  const fireW=p.where==='fire', k=p.near?1.25:1.02, y=p.near?400:392;
  const ch=p.form==='sam'?sam(270+Math.sin(u*1.3)*4,y,k,'',{t,copy:true,rim:fireW?'#ffb347':'#bfeee6',look:Math.sin(u*2)*4})
    :nora(270+Math.sin(u*1.3)*4,y,k,'',{t,copy:true,rim:fireW?'#ffb347':'#bfeee6',look:Math.sin(u*2)*4});
  if(fireW) return `${nightBG(t,{moon:[110,240,26]})}<g filter="url(#blur2)">${pine(30,980,760,180,'#051820')}${pine(520,1000,640,150,'#051820')}</g>${fog(t,620,.2,5)}
   <g transform="translate(0,${Math.sin(t*1.2)*3})">${ch}</g><circle cx="270" cy="1000" r="460" fill="url(#fireG)" opacity="${.55+.08*Math.sin(t*9)}"/>${motes(t,16,'#ffd8a0')}`;
  return `${lakeBG(t,{mx:120,hz:400})}
  <g transform="translate(0,${Math.sin(t*1.2)*4})">${ch}</g>
  <rect y="${p.near?700:650}" width="540" height="320" fill="#06202c" opacity=".88"/>
  ${[0,1,2,3].map(i=>`<ellipse cx="270" cy="${(p.near?704:654)+i*10}" rx="${170+i*60+Math.sin(t*2+i)*14}" ry="${10+i*7}" fill="none" stroke="#9fe6e0" stroke-width="${3-i*.5}" opacity="${.55-i*.12}"/>`).join('')}
  ${fog(t,600,.25,41)}${fog(t,780,.3,43)}${motes(t,16,'#b8fff0')}`;
};
// running down the trail, flashlight ahead. p.dim 0..1 beam strength, p.to 'lake'|'camp'
SC.path=(u,d,p,t)=>{
  const bob=Math.sin(u*10)*8, lit=(p.dim===undefined?1:p.dim)*flick(t,.88);
  const trees=Array.from({length:14},(_,i)=>{const z=((i/14+u*.42)%1), s=z*z*z, side=i%2?1:-1;
    return {z,svg:`<g opacity="${clamp(z*4)}">${pine(270+side*(46+s*520),446+s*640,(240+rnd(i)*140)*(0.25+s*2.6),70*(0.25+s*2.6),s>.3?'#04121a':'#0a2a33')}</g>`}}).sort((a,b)=>a.z-b.z).map(o=>o.svg).join('');
  return `<g transform="translate(0,${bob})"><rect y="-20" width="540" height="1000" fill="url(#sky)"/>${stars(t,30,380,8)}${moon(150,250,24)}
  ${pineRow(3,14,452,130,'#123f48',t)}${fog(t,440,.25,2)}
  ${p.to==='camp'?`<circle cx="270" cy="440" r="60" fill="url(#fireG)" opacity=".9"/><circle cx="270" cy="440" r="5" fill="#ffd27a"/>`:`<ellipse cx="270" cy="446" rx="90" ry="7" fill="#3f9aa0" opacity=".8"/><ellipse cx="270" cy="446" rx="30" ry="3" fill="#dffff2"/>`}
  <rect y="446" width="540" height="540" fill="url(#ground)"/>
  <path d="M254 446H286L470 980H70Z" fill="#2a4a44" opacity=".55"/>
  ${lit>0?`<path d="M270 1100L150 470H390Z" fill="url(#coolG)" opacity="${lit*.4}"/><ellipse cx="270" cy="560" rx="150" ry="70" fill="url(#coolG)" opacity="${lit*.7}"/>`:''}
  ${trees}${fog(t,560,.16,17)}</g>
  ${flies(t,6,300,520,13)}${motes(t,18,'#cfeee8')}`;
};
// two radios facing each other on a rock by the fire. p.tape, p.loop (they answer each other), p.words
SC.trap=(u,d,p,t)=>{
  const f=.88+.12*Math.sin(t*9);
  const words=p.loop?[0,1,2].map(i=>{const q=((u*.9+i/3)%1), dir=i%2?1:-1; return `<text x="${270+dir*(60-q*120)}" y="${300-q*90}" text-anchor="middle" font-size="${22+q*10}" fill="#7dffe0" opacity="${Math.sin(q*Math.PI)}">OVER</text>`}).join(''):'';
  return `${nightBG(t,{moon:[420,236,26],base:470})}
  <circle cx="20" cy="640" r="430" fill="url(#fireG)" opacity="${.8*f}"/>
  ${fire(18,660,.9,t)}
  <g filter="url(#shadow)"><path d="M90 640Q110 560 220 552H360Q470 560 480 640Q490 700 270 706Q80 700 90 640Z" fill="#3c4a50"/><path d="M90 640Q110 560 220 552H300Q180 580 150 700Q84 690 90 640Z" fill="#ffb347" opacity=".25"/><path d="M360 552Q470 560 480 640Q486 690 380 700Q430 620 360 552Z" fill="#000" opacity=".3"/></g>
  <g filter="url(#shadow)">${radio(184,440,.72,'sam',{t,rot:7,talk:p.loop,tape:p.tape,arc:'#7dffe0'})}${radio(372,440,.72,'nora',{t:t+.31,rot:-7,talk:p.loop,arc:'#7dffe0'})}</g>
  ${words}
  ${pine(560,1000,640,160,'#04121a',Math.sin(t*.5+2)*.8)}
  ${motes(t,14,'#ffd8a0')}`;
};
// truck dashboard at sunrise. p.on -> the radio lights up; p.eyes -> two dots in the mirror
SC.dash=(u,d,p,t)=>{
  const on=p.on&&(u>.3), fl=on?flick(t,.8):0;
  return `<rect width="540" height="960" fill="#120c10"/>
  <svg x="20" y="170" width="500" height="340" viewBox="0 0 500 340"><rect width="500" height="340" fill="url(#skyDawn)"/><circle cx="250" cy="300" r="190" fill="url(#fireG)" opacity=".95"/><circle cx="250" cy="296" r="34" fill="#fff3c8"/>
   ${Array.from({length:6},(_,i)=>{const z=((i/6+t*.22)%1), s=z*z; return pine(250-(40+s*330),250+s*150,(70+s*330),(20+s*90),'#1c2c3a')+pine(250+(40+s*330),250+s*150,(70+s*330),(20+s*90),'#1c2c3a')}).join('')}
   <path d="M232 262H268L420 340H80Z" fill="#2a2630"/><path d="M250 262V340" stroke="#ffe6a0" stroke-width="3" stroke-dasharray="14 14" stroke-dashoffset="${-t*90}"/></svg>
  <path d="M0 150H540V520H0Z M40 196Q270 168 500 196L512 500H28Z" fill="#0c080a" fill-rule="evenodd"/>
  <g transform="translate(270,218) rotate(${Math.sin(t*1.4)*1.5})" filter="url(#shadow)"><rect x="-6" y="-40" width="12" height="30" fill="#1a1216"/><rect x="-86" y="-14" width="172" height="62" rx="14" fill="#1a1216"/><rect x="-78" y="-7" width="156" height="48" rx="9" fill="#0a1a22"/>
   <path d="M-78 30L-50 4L-30 26L-6 -2L16 28L40 8L78 34V41H-78Z" fill="#06121a"/><circle cx="-8" cy="24" r="5" fill="#ff9a3c" opacity="${.6+.4*Math.sin(t*7)}"/><circle cx="-8" cy="24" r="12" fill="url(#fireG)" opacity=".6"/>
   ${p.eyes?`<g opacity="${clamp((u-.8)*2)}"><circle cx="12" cy="14" r="3" fill="#b8fff0" filter="url(#glow)"/><circle cx="22" cy="14" r="3" fill="#b8fff0" filter="url(#glow)"/><circle cx="-30" cy="15" r="3" fill="#b8fff0" filter="url(#glow)"/><circle cx="-40" cy="15" r="3" fill="#b8fff0" filter="url(#glow)"/></g>`:''}</g>
  <g transform="rotate(${Math.sin(t*2.1)*5} 120 190)"><path d="M120 190V250" stroke="#d8c8a0" stroke-width="2"/><path d="M120 250l-16 26h10l-14 22h14v12h12v-12h14l-14-22h10Z" fill="#3fae6a" stroke="#1d5a34" stroke-width="2"/></g>
  <path d="M0 500Q270 450 540 500V960H0Z" fill="url(#dash)"/><path d="M0 500Q270 450 540 500" stroke="#ffc98a" stroke-width="3" fill="none" opacity=".5"/>
  <circle cx="60" cy="740" r="200" fill="none" stroke="#1a1216" stroke-width="40"/><circle cx="60" cy="740" r="200" fill="none" stroke="#5a4a4e" stroke-width="4" opacity=".6" stroke-dasharray="120 1200" stroke-dashoffset="-1030"/>
  <g transform="translate(352,578)" filter="url(#shadow)">
   ${on?[0,1,2].map(i=>{const q=((t*1.6+i/3)%1);return `<circle cx="80" cy="0" r="${40+q*90}" fill="none" stroke="#7dffe0" stroke-width="${4*(1-q)+1}" opacity="${(1-q)*.7}"/>`}).join(''):''}
   <rect x="-130" y="-56" width="260" height="112" rx="14" fill="#1c1418" stroke="#4a3a3e" stroke-width="4"/>
   <rect x="-112" y="-38" width="116" height="44" rx="6" fill="${on?'#7dffe0':'#12201c'}" opacity="${on?.6+.4*fl:1}" ${on?'filter="url(#glow)"':''}/>
   <text x="-54" y="-6" text-anchor="middle" font-size="26" fill="${on?'#06302a':'#2c4a42'}" style="font-family:'DejaVu Sans Mono',monospace">CH 3</text>
   <circle cx="-92" cy="30" r="12" fill="#3a2c30" stroke="#6a5a5e" stroke-width="3"/><circle cx="-56" cy="30" r="12" fill="#3a2c30" stroke="#6a5a5e" stroke-width="3"/><rect x="-34" y="20" width="34" height="20" rx="5" fill="#3a2c30"/>
   <circle cx="72" cy="0" r="40" fill="#0b0d10" stroke="#3a2c30" stroke-width="4"/>${[-22,-11,0,11,22].map(e=>`<rect x="${72-Math.sqrt(1300-e*e*1.6)}" y="${e-2}" width="${2*Math.sqrt(1300-e*e*1.6)}" height="4" rx="2" fill="#39404c"/>`).join('')}
   <circle cx="-8" cy="-44" r="5" fill="${on?'#ff4a3c':'#3a2c30'}" ${on?'filter="url(#glow)"':''}/></g>
  <circle cx="270" cy="420" r="330" fill="url(#fireG)" opacity=".16"/>${motes(t,12,'#ffe2b0')}`;
};

/* ================= panels for `choice` (540 x 476) ================= */
// crop a scene into a panel; k<1 leaves gaps, so a blurred full copy sits behind it
const crop=(fn,p,dx,dy,k,uu)=>t=>{const u=uu===undefined?(t%4)+1:uu;
  return `${k<1?`<g filter="url(#blur)" transform="translate(-40,-260) scale(1.15)">${fn(u,6,p,t)}</g><rect width="540" height="476" fill="#02060c" opacity=".35"/>`:''}<g transform="translate(${dx},${dy}) scale(${k})">${fn(u,6,p,t)}</g>`};
ART.answer =crop(SC.radio,{who:'nora',talk:true},81,-44,.7);
ART.quiet  =crop(SC.nora,{ex:'hush',item:'hush',light:'flash'},-30,-225,1.0);
ART.holdzip=crop(SC.zip,{from:.35,to:.35,hand:true},-60,-150,1.1,2);
ART.lightoff=crop(SC.torch,{level:2,dead:true},40,-330,1.0,3);
ART.ask    =crop(SC.nora,{ex:'brave',light:'flash',shadow:'near'},30,-62,.8);
ART.shout  =crop(SC.nora,{ex:'gasp',bg:'lake'},54,-62,.8);
ART.run    =crop(SC.path,{},0,-270,1.0);
ART.blink  =crop(SC.torch,{level:1,bg:'lake'},40,-260,1.0,1);
ART.grab   =crop(SC.sam,{ex:'dazed',bg:'lake'},0,-230,1.0);
ART.truck  =crop(SC.dash,{},-20,-330,1.0);
ART.trap   =crop(SC.trap,{tape:true},0,-245,1.0,1);

/* end card with a two-line title (the core one is single-line and this title is too long for it) */
SC.end=(u,d,p,t)=>`<g filter="url(#blur)" opacity=".55">${SC.woods(u,d,{sil:true,fig:p.last},t)}</g><rect width="540" height="960" fill="${THEME.dark}" opacity=".62"/>${flies(t,10,200,760,2)}
  <g opacity="${clamp(u*3)}" filter="url(#shadow)"><text x="270" y="330" text-anchor="middle" font-size="46" fill="#fff">DON'T ANSWER</text><text x="270" y="392" text-anchor="middle" font-size="58" fill="${THEME.accent2}">THE RADIO</text></g>
  <g transform="translate(270,500) scale(${pop(u*2)})" filter="url(#shadow)"><rect x="-150" y="-52" width="300" height="104" rx="52" fill="${THEME.accent}" stroke="#fff" stroke-width="5"/><text y="20" text-anchor="middle" font-size="54" fill="#fff">${p.last?'THE END':'PART '+(TL.meta.part+1)}</text></g>
  <text x="270" y="630" text-anchor="middle" font-size="${(p.cta||'').length>22?26:34}" fill="${THEME.accent2}" opacity="${clamp((u-.6)*3)}">${esc(p.cta||'COMMENT A OR B')}</text>`;
