/* GOODNIGHT, HOLLY - art for all three parts.
   Look: pastel smart home (pink / mint / cream) that turns deep red and cold blue when the house is taken over.
   Every room is drawn in its pastel state; wash(mode) multiplies a colour over it and the light sources are redrawn on top. */
Object.assign(THEME,{
  sub:{narrator:['#fff','#ffd23c'],holly:['#a6ffe6','#ff9cc4'],guest:['#ff6b6b','#fff'],zoe:['#ffc2dc','#fff']},
  accent:'#e8336d', accent2:'#7df0d0', dark:'#0d0a1c', pillBg:'#171230',
  hudClock:['#171230','#7df0d0','#d8fff3'], hudTimer:['#171230','#ff4a6a','#ff7d93'],
  grade:['#6a3a8a',0.2]
});
DEFS_EXTRA=`
<linearGradient id="wallP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc4d6"/><stop offset=".6" stop-color="#ffdfd9"/><stop offset="1" stop-color="#fff0df"/></linearGradient>
<linearGradient id="wallM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b4ecd8"/><stop offset="1" stop-color="#e6fbf1"/></linearGradient>
<linearGradient id="wallL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3c6f2"/><stop offset="1" stop-color="#f1e9ff"/></linearGradient>
<linearGradient id="floorW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecc9a2"/><stop offset="1" stop-color="#a87a55"/></linearGradient>
<linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0f3a"/><stop offset=".6" stop-color="#2b2670"/><stop offset="1" stop-color="#5a4490"/></linearGradient>
<linearGradient id="day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd6ff"/><stop offset="1" stop-color="#e3f6ff"/></linearGradient>
<radialGradient id="skinM" cx=".4" cy=".34" r=".85"><stop offset="0" stop-color="#e0a878"/><stop offset=".65" stop-color="#c08552"/><stop offset="1" stop-color="#8f5a34"/></radialGradient>
<linearGradient id="teeM" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff8ea"/><stop offset="1" stop-color="#dccbb0"/></linearGradient>
<linearGradient id="slvM" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6c9bff"/><stop offset="1" stop-color="#2c4fc0"/></linearGradient>
<linearGradient id="couch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aeacf"/><stop offset="1" stop-color="#46ae90"/></linearGradient>
<radialGradient id="orb" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#ece6f5"/><stop offset="1" stop-color="#a99cc4"/></radialGradient>
<radialGradient id="disc" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#2d2548"/><stop offset="1" stop-color="#0c0918"/></radialGradient>
<radialGradient id="fur" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#cf9a64"/><stop offset=".6" stop-color="#a26e40"/><stop offset="1" stop-color="#6a4122"/></radialGradient>
<radialGradient id="furP" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#ffd0e2"/><stop offset="1" stop-color="#e48fb4"/></radialGradient>
<radialGradient id="furC" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d9c9a8"/></radialGradient>
<radialGradient id="furB" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#c9e4ff"/><stop offset="1" stop-color="#7fa8e0"/></radialGradient>
<linearGradient id="pj" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb0d0"/><stop offset="1" stop-color="#dd5f98"/></linearGradient>
<linearGradient id="doorC" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#ead9c0"/></linearGradient>
<linearGradient id="doorM" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fe6cb"/><stop offset="1" stop-color="#379c82"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3158"/><stop offset=".5" stop-color="#15112a"/><stop offset="1" stop-color="#231c3c"/></linearGradient>
<linearGradient id="card" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0b077"/><stop offset="1" stop-color="#a26f3c"/></linearGradient>
<linearGradient id="dev" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4fffb"/><stop offset="1" stop-color="#9fd9c6"/></linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a90a8"/><stop offset=".5" stop-color="#dfe3ee"/><stop offset="1" stop-color="#7a8098"/></linearGradient>
<linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c3a4a"/><stop offset="1" stop-color="#081420"/></linearGradient>
<linearGradient id="houseW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d62a0"/><stop offset="1" stop-color="#3b3468"/></linearGradient>
<radialGradient id="glowW" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff1c0" stop-opacity=".95"/><stop offset="1" stop-color="#fff1c0" stop-opacity="0"/></radialGradient>
<radialGradient id="glowM" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7df0d0" stop-opacity=".9"/><stop offset="1" stop-color="#7df0d0" stop-opacity="0"/></radialGradient>
<radialGradient id="glowR" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff2b4a" stop-opacity=".9"/><stop offset="1" stop-color="#ff2b4a" stop-opacity="0"/></radialGradient>
<radialGradient id="glowB" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8fbaff" stop-opacity=".9"/><stop offset="1" stop-color="#8fbaff" stop-opacity="0"/></radialGradient>
<radialGradient id="glowG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8dffc0" stop-opacity=".9"/><stop offset="1" stop-color="#8dffc0" stop-opacity="0"/></radialGradient>
<radialGradient id="glowP" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb0d0" stop-opacity=".9"/><stop offset="1" stop-color="#ffb0d0" stop-opacity="0"/></radialGradient>
<linearGradient id="beamW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0c0" stop-opacity=".6"/><stop offset="1" stop-color="#fff0c0" stop-opacity="0"/></linearGradient>
<linearGradient id="beamB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8c8ff" stop-opacity=".6"/><stop offset="1" stop-color="#a8c8ff" stop-opacity="0"/></linearGradient>
<linearGradient id="beamR" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff2b4a" stop-opacity=".7"/><stop offset="1" stop-color="#ff2b4a" stop-opacity="0"/></linearGradient>
<linearGradient id="beamH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6d0" stop-opacity=".75"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></linearGradient>
<filter id="nv"><feColorMatrix type="matrix" values=".2 .42 .1 0 -.09  .44 .88 .18 0 -.12  .3 .6 .18 0 -.04  0 0 0 1 0"/></filter>
<filter id="tintred"><feColorMatrix type="matrix" values=".95 0 0 0 0  0 .5 0 0 0  0 0 .55 0 .02  0 0 0 1 0"/></filter>
<filter id="tintblue"><feColorMatrix type="matrix" values=".5 0 0 0 0  0 .62 0 0 .02  0 0 .98 0 .05  0 0 0 1 0"/></filter>
<filter id="tintdark"><feColorMatrix type="matrix" values=".3 0 0 0 0  0 .36 0 0 0  0 0 .62 0 .04  0 0 0 1 0"/></filter>
<filter id="blur3"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="glow2" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<pattern id="fab" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#6b5f8c" opacity=".28"/><circle cx="6.5" cy="6.5" r="1.3" fill="#6b5f8c" opacity=".28"/></pattern>`;

/* ================= light / mood helpers ================= */
const WASH={red:['#8a0f28',.9],blue:['#2145a8',.8],dark:['#0c1236',.93],dusk:['#5a4a9a',.6]};
const wash=(mode,k=1)=>{const w=WASH[mode];return w?`<rect x="-80" y="-80" width="700" height="1120" fill="${w[0]}" opacity="${w[1]*k}" style="mix-blend-mode:multiply"/>`:''};
const blink=(t,k=0)=>rnd(Math.floor(t*2.5)+k)>0.88;
const glowDot=(x,y,r,id,a=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})" opacity="${a}"/>`;

/* ================= Holly: round speaker, the light ring is her face ================= */
const MOOD={happy:'#7df0d0',talk:'#7df0d0',side:'#b8f0c8',creepy:'#ff5a8a',red:'#ff2440',sleep:'#5f9a8c',morning:'#ffd66b',off:'#3a3352'};
function holly(x,y,s,mood,t,o={}){
  const c=MOOD[mood]||MOOD.happy, pulse=mood==='creepy'||mood==='red'?.7+.3*Math.sin(t*11):.82+.18*Math.sin(t*3);
  let eyes, mouth;
  const sw=`stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"`;
  if(mood==='happy'||mood==='morning'){eyes=[-1,1].map(k=>`<path d="M${k*26-11} -14 q11 -15 22 0" ${sw}/>`).join('');
    mouth=mood==='morning'?`<path d="M-20 12 Q0 40 20 12Z" fill="${c}"/>`:`<path d="M-18 14 Q0 30 18 14" ${sw}/>`}
  else if(mood==='talk'){const m=4+Math.abs(Math.sin(t*13))*11;eyes=[-1,1].map(k=>`<circle cx="${k*26}" cy="-14" r="7" fill="${c}"/>`).join('');mouth=`<ellipse cx="0" cy="18" rx="15" ry="${m}" fill="${c}"/>`}
  else if(mood==='side'){const dx=-12+Math.sin(t*1.2)*3;eyes=[-1,1].map(k=>`<circle cx="${k*26+dx}" cy="-12" r="7" fill="${c}"/>`).join('');mouth=`<path d="M${-12+dx} 20 h20" ${sw}/>`}
  else if(mood==='creepy'||mood==='red'){const j=Math.sin(t*23)*1.2;eyes=[-1,1].map(k=>`<circle cx="${k*27}" cy="-16" r="12" fill="none" stroke="${c}" stroke-width="6"/><circle cx="${k*27+j}" cy="-16" r="3.5" fill="${c}"/>`).join('');
    mouth=`<path d="M-42 6 Q0 ${52+Math.sin(t*6)*4} 42 6 Q0 26 -42 6Z" fill="${c}"/><path d="M-24 14v14M-8 17v16M8 17v16M24 14v14" stroke="#0c0918" stroke-width="3.5"/>`}
  else if(mood==='sleep'){eyes=[-1,1].map(k=>`<path d="M${k*26-10} -12 h20" ${sw}/>`).join('');mouth=`<circle cx="0" cy="18" r="5" fill="${c}"/>`}
  else {eyes='';mouth=''}
  const waves=mood==='talk'||mood==='creepy'?[1,2,3].map(i=>{const a=((t*1.6+i/3)%1);return `<circle cx="0" cy="0" r="${112+a*90}" fill="none" stroke="${c}" stroke-width="4" opacity="${(1-a)*.45}"/>`}).join(''):'';
  return `<g transform="translate(${x},${y}) scale(${s})">
  <ellipse cx="0" cy="104" rx="120" ry="20" fill="#000" opacity=".3" filter="url(#blur)"/>
  ${mood==='off'?'':`<circle cx="0" cy="0" r="150" fill="${c}" opacity="${.22*pulse}" filter="url(#soft)"/>`}${waves}
  <ellipse cx="0" cy="96" rx="62" ry="15" fill="#8c80a8"/><ellipse cx="0" cy="92" rx="62" ry="13" fill="#c9bfdd"/>
  <circle cx="0" cy="0" r="100" fill="url(#orb)"/><circle cx="0" cy="0" r="100" fill="url(#fab)"/>
  <path d="M-70 -50 Q-40 -88 14 -92" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".75"/>
  <path d="M60 60 Q86 30 90 -10" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" opacity="${mood==='off'?0:.35}"/>
  <circle cx="0" cy="0" r="66" fill="url(#disc)"/>
  <circle cx="0" cy="0" r="62" fill="none" stroke="${c}" stroke-width="9" opacity="${pulse}" filter="url(#glow)"/>
  <g filter="url(#glow)">${eyes}${mouth}</g>
  <path d="M-44 -34 Q-30 -52 -8 -56" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".25"/>
  </g>`;
}

/* ================= characters (head centred on 0,0) ================= */
// Max: ~12, curly dark hair, cream raglan tee with blue sleeves. ex: neutral confused scared talk brave smile sleepy
function maxFig(x,y,s,ex,o={}){
  const t=o.t||0, bl=o.blink?0.1:1, lx=o.look||0, ly=o.lookY||0;
  const E={neutral:[15,9,0,0,0,0],confused:[16,8.5,-12,-2,4,0],scared:[21,6.5,-12,-6,-12,-6],talk:[16,9,-4,-3,-4,-3],brave:[12,8.5,7,-3,7,-3],smile:[13,9,-3,-3,-3,-3],sleepy:[7,8,2,3,2,3]}[ex]||[15,9,0,0,0,0];
  const [ry,ir]=E;
  const mouth={neutral:`<path d="M-12 48 Q0 52 12 48" fill="none" stroke="#5a2412" stroke-width="5.5" stroke-linecap="round"/>`,
    confused:`<path d="M-13 50 Q-2 42 14 50" fill="none" stroke="#5a2412" stroke-width="5.5" stroke-linecap="round"/>`,
    scared:`<ellipse cx="0" cy="52" rx="11" ry="14" fill="#4a1420"/><ellipse cx="0" cy="59" rx="6.5" ry="5" fill="#d9697a"/>`,
    talk:`<ellipse cx="0" cy="50" rx="12" ry="${4+Math.abs(Math.sin(t*12))*8}" fill="#4a1420"/>`,
    brave:`<path d="M-14 50 H14" fill="none" stroke="#5a2412" stroke-width="6" stroke-linecap="round"/>`,
    smile:`<path d="M-22 42 Q0 66 22 42Z" fill="#fff" stroke="#5a2412" stroke-width="5" stroke-linejoin="round"/>`,
    sleepy:`<path d="M-9 50 Q0 54 9 50" fill="none" stroke="#5a2412" stroke-width="5.5" stroke-linecap="round"/>`}[ex]||'';
  const eye=k=>{const b0=k<0?E[2]:E[4], b1=k<0?E[3]:E[5];return `<ellipse cx="${k*30}" cy="2" rx="17" ry="${ry*bl}" fill="#fff"/>
   ${o.blink?'':`<circle cx="${k*30+lx}" cy="${3+ly}" r="${ir}" fill="#6a3a18"/><circle cx="${k*30+lx}" cy="${3+ly}" r="${ir*.48}" fill="#140a06"/><circle cx="${k*30+lx-3}" cy="${ly}" r="2.4" fill="#fff"/>`}
   <path d="M${k*30-17} ${2-ry*bl*.5} Q${k*30} ${-ry*bl-3} ${k*30+17} ${2-ry*bl*.5}" stroke="#2a1810" stroke-width="3.5" fill="none" stroke-linecap="round"/>
   <path d="M${k*13} ${-30+b0} L${k*50} ${-32+b1}" stroke="#2a1810" stroke-width="7.5" stroke-linecap="round"/>`};
  const curls=Array.from({length:11},(_,i)=>{const a=(188+i*16.4)*Math.PI/180;return `<circle cx="${Math.cos(a)*70}" cy="${-22+Math.sin(a)*66}" r="${25+rnd(i)*5}" fill="#2a1810"/>`}).join('');
  const shine=Array.from({length:6},(_,i)=>{const a=(215+i*20)*Math.PI/180;return `<path d="M${Math.cos(a)*74-8} ${-30+Math.sin(a)*72} q8 -9 17 -3" stroke="#5a3a26" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`}).join('');
  const rim=o.rim||'#fff0c8';
  let hold='';
  if(o.hold){const hx=96,hy=258;
    hold=`<path d="M124 426 L${hx+10} ${hy+72}" stroke="#3f68d8" stroke-width="48" stroke-linecap="round"/><path d="M${hx+14} ${hy+96} L${hx+6} ${hy+56}" stroke="#b47a4a" stroke-width="34" stroke-linecap="round"/>
    ${o.hold==='monitor'?`<g transform="rotate(-6 ${hx} ${hy})"><rect x="${hx-40}" y="${hy-58}" width="80" height="104" rx="16" fill="url(#dev)" stroke="#6fb8a2" stroke-width="3"/><rect x="${hx+22}" y="${hy-80}" width="7" height="26" rx="3" fill="#6fb8a2"/><rect x="${hx-30}" y="${hy-48}" width="60" height="48" rx="6" fill="#123a2c"/><rect x="${hx-30}" y="${hy-48}" width="60" height="48" rx="6" fill="#59ffb0" opacity="${.55+.1*Math.sin(t*9)}"/><circle cx="${hx}" cy="${hy+22}" r="10" fill="#ff9cc4"/></g>`
     :`<g transform="rotate(-6 ${hx} ${hy})"><rect x="${hx-32}" y="${hy-62}" width="64" height="112" rx="12" fill="#15112a" stroke="#4a4266" stroke-width="3"/><rect x="${hx-26}" y="${hy-54}" width="52" height="96" rx="7" fill="#e9f3ff"/><circle cx="${hx}" cy="${hy-26}" r="12" fill="none" stroke="#3ccfa6" stroke-width="5"/><rect x="${hx-18}" y="${hy}" width="36" height="6" rx="3" fill="#b9c4dc"/><rect x="${hx-18}" y="${hy+14}" width="36" height="6" rx="3" fill="#b9c4dc"/></g>`}
    <ellipse cx="${hx+6}" cy="${hy+50}" rx="27" ry="22" fill="url(#skinM)"/><ellipse cx="${hx-20}" cy="${hy+34}" rx="10" ry="17" fill="#c08552" transform="rotate(-25 ${hx-20} ${hy+34})"/>`}
  return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-58 152 C-106 166 -132 198 -134 256 C-140 330 -152 400 -150 470 C-148 560 -136 640 -134 900 H-84 V300Z" fill="url(#slvM)"/>
  ${o.hold?`<path d="M58 152 C106 166 132 198 134 256 C138 310 146 350 146 400 Q146 446 118 450 L84 432 V300Z" fill="url(#slvM)"/>`
    :`<path d="M58 152 C106 166 132 198 134 256 C140 330 152 400 150 470 C148 560 136 640 134 900 H84 V300Z" fill="url(#slvM)"/>`}
  <path d="M-94 900 C-84 700 -84 500 -94 300 C-94 236 -66 180 -26 136 H26 C66 180 94 236 94 300 C84 500 84 700 94 900Z" fill="url(#teeM)"/>
  <path d="M40 150 C70 190 94 240 94 300 C84 500 84 700 94 900 H50 C44 700 44 500 54 300 C56 240 50 190 40 150Z" fill="#000" opacity=".1"/>
  <path d="M-94 300 C-84 500 -84 700 -94 900 M94 300 C84 500 84 700 94 900" stroke="#1c2f80" stroke-width="5" fill="none" opacity=".45"/>
  <path d="M-34 132 Q0 176 34 132" fill="none" stroke="#3a62d6" stroke-width="11" stroke-linecap="round"/>
  <path d="M0 214 l9 19 21 3 -15 15 4 21 -19 -10 -19 10 4 -21 -15 -15 21 -3Z" fill="#7df0d0" stroke="#3aa88c" stroke-width="3" stroke-linejoin="round"/>
  <path d="M-150 470 C-152 400 -140 330 -134 256 C-132 198 -106 166 -58 152" fill="none" stroke="${rim}" stroke-width="5" opacity=".55" stroke-linecap="round"/>
  <rect x="-28" y="66" width="56" height="80" fill="#a86f45"/><path d="M-28 94 Q0 122 28 94 V78 H-28Z" fill="#000" opacity=".22"/><path d="M-88 330 V900 M88 330 V900" stroke="#000" stroke-width="4" opacity=".18"/>
  <circle cx="-76" cy="10" r="14" fill="#b47a4a"/><circle cx="76" cy="10" r="14" fill="#a06a3e"/>
  <path d="M-84 0 Q-92 -100 0 -102 Q92 -100 84 0Z" fill="#2a1810"/>
  <ellipse cx="0" cy="6" rx="75" ry="84" fill="url(#skinM)"/>
  <path d="M-73 26 Q-82 -24 -60 -58" fill="none" stroke="${rim}" stroke-width="5" opacity=".5" stroke-linecap="round"/>
  ${curls}${shine}
  <path d="M-76 -14 Q-56 -50 -20 -52 Q10 -40 40 -54 Q66 -44 76 -14 Q60 -70 0 -74 Q-60 -70 -76 -14Z" fill="#2a1810"/>
  <ellipse cx="-48" cy="36" rx="13" ry="7" fill="#e07a5a" opacity=".45"/><ellipse cx="48" cy="36" rx="13" ry="7" fill="#e07a5a" opacity=".45"/>
  ${eye(-1)}${eye(1)}
  <path d="M-5 22 Q0 32 7 24" fill="none" stroke="#8f5a34" stroke-width="4" stroke-linecap="round"/>
  ${mouth}
  ${ex==='scared'?`<path d="M66 -30 q9 15 0 21 q-9 -6 0 -21" fill="#bfe9ff"/>`:''}
  ${hold}</g>`;
}
// Zoe: 4, two hair puffs, pink star pyjamas. ex: asleep sleepy happy talk wave
function zoeFig(x,y,s,ex,o={}){
  const t=o.t||0, asleep=ex==='asleep', sleepy=ex==='sleepy';
  const eye=k=>asleep?`<path d="M${k*27-13} 8 q13 11 26 0" stroke="#2a1810" stroke-width="5" fill="none" stroke-linecap="round"/>`
    :`<ellipse cx="${k*27}" cy="6" rx="16" ry="${sleepy?8:17}" fill="#fff"/><circle cx="${k*27}" cy="${sleepy?9:7}" r="${sleepy?8:10.5}" fill="#6a3a18"/><circle cx="${k*27}" cy="${sleepy?9:7}" r="4.5" fill="#140a06"/><circle cx="${k*27-3}" cy="3" r="2.6" fill="#fff"/>
     ${sleepy?`<path d="M${k*27-17} 3 h34" stroke="#b47a4a" stroke-width="9" stroke-linecap="round"/>`:''}<path d="M${k*27-16} ${sleepy?4:-6} q16 ${sleepy?-4:-12} 32 0" stroke="#2a1810" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const mouth=asleep?`<ellipse cx="0" cy="42" rx="6" ry="${4+Math.sin(t*2)*1.5}" fill="#7a2b3a"/>`:sleepy?`<ellipse cx="0" cy="42" rx="9" ry="${6+Math.abs(Math.sin(t*1.6))*5}" fill="#7a2b3a"/>`
    :ex==='talk'?`<ellipse cx="0" cy="42" rx="13" ry="${4+Math.abs(Math.sin(t*12))*9}" fill="#7a2b3a"/>`:`<path d="M-18 34 Q0 58 18 34Z" fill="#fff" stroke="#7a2b3a" stroke-width="4.5" stroke-linejoin="round"/>`;
  const head=`<circle cx="-66" cy="-54" r="33" fill="#2a1810"/><circle cx="66" cy="-54" r="33" fill="#2a1810"/><circle cx="-76" cy="-64" r="10" fill="#5a3a26" opacity=".8"/><circle cx="56" cy="-64" r="10" fill="#5a3a26" opacity=".8"/>
  <circle cx="-50" cy="-36" r="11" fill="#7df0d0"/><circle cx="50" cy="-36" r="11" fill="#ffd66b"/>
  <ellipse cx="0" cy="-8" rx="76" ry="72" fill="#2a1810"/>
  <ellipse cx="0" cy="8" rx="68" ry="66" fill="url(#skinM)"/>
  <path d="M-68 0 Q-60 -58 0 -58 Q60 -58 68 0 Q40 -34 4 -30 Q-36 -34 -68 0Z" fill="#2a1810"/>
  <ellipse cx="-44" cy="34" rx="13" ry="8" fill="#f08a7a" opacity=".55"/><ellipse cx="44" cy="34" rx="13" ry="8" fill="#f08a7a" opacity=".55"/>
  ${eye(-1)}${eye(1)}<path d="M-3 22 q4 6 8 0" fill="none" stroke="#8f5a34" stroke-width="3.5" stroke-linecap="round"/>${mouth}`;
  if(o.headOnly) return `<g transform="translate(${x},${y}) scale(${s}) rotate(${o.rot||0})">${head}</g>`;
  const arm=ex==='wave'||o.wave?`<g transform="translate(84,150) rotate(${-12+Math.sin(t*8)*14})"><path d="M0 0 L16 -74" stroke="url(#pj)" stroke-width="34" stroke-linecap="round"/><circle cx="19" cy="-98" r="19" fill="url(#skinM)"/></g>`:'';
  const rub=o.rub?`<path d="M-84 200 Q-70 90 -34 ${24+Math.sin(t*5)*4}" stroke="url(#pj)" stroke-width="32" stroke-linecap="round" fill="none"/><circle cx="-32" cy="${14+Math.sin(t*5)*4}" r="18" fill="url(#skinM)"/>`:'';
  return `<g transform="translate(${x},${y}) scale(${s})">${arm}
  <path d="M-92 700 V170 C-92 128 -70 106 -36 96 L-18 88 H18 L36 96 C70 106 92 128 92 170 V700Z" fill="url(#pj)"/>
  <path d="M36 96 C70 106 92 128 92 170 V700 H52 V200 C54 150 50 120 36 96Z" fill="#000" opacity=".14"/>
  ${[[-50,170],[30,150],[-10,230],[56,250],[-56,300],[14,320]].map(([a,b],i)=>`<path d="M${a} ${b} l4 8 9 1 -6 7 2 9 -9 -4 -9 4 2 -9 -6 -7 9 -1Z" fill="#fff" opacity=".8"/>`).join('')}
  <path d="M-24 88 Q0 112 24 88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
  <rect x="-16" y="56" width="32" height="40" fill="#a86f45"/>
  ${head}${rub}</g>`;
}
// teddy bear. o.col fur gradient id, o.glow 0..1 (glowing eyes), o.grin 0..1, o.face -1..1 (looks left/right), o.rot head tilt, o.bow, o.only='glow'
function bear(x,y,s,o={}){
  const col=o.col||'fur', g=o.glow||0, gr=o.grin||0, f=o.face||0, fx=f*22, fy=Math.abs(f)*5, bow=o.bow||'#e8336d';
  const dark={fur:'#5a3418',furP:'#c06a92',furC:'#b8a684',furB:'#5f86c0'}[col], light={fur:'#f2ddb8',furP:'#fff0f6',furC:'#ffffff',furB:'#eef6ff'}[col];
  const ec=o.eyeCol||'#ff3b3b';
  const glowEyes=g>0?[-1,1].map(k=>`<circle cx="${k*27+fx}" cy="${-12+fy}" r="13" fill="${ec}" opacity="${g}" filter="url(#glow2)"/><circle cx="${k*27+fx}" cy="${-12+fy}" r="7" fill="#fff" opacity="${g}"/><circle cx="${k*27+fx}" cy="${-12+fy}" r="2.6" fill="#1a0508" opacity="${g}"/>`).join(''):'';
  const grin=gr>0?`<path d="M${-44*gr+fx*1.2} ${24+fy} Q${fx*1.2} ${24+fy+52*gr} ${44*gr+fx*1.2} ${24+fy} Q${fx*1.2} ${24+fy+14*gr} ${-44*gr+fx*1.2} ${24+fy}Z" fill="#fff" stroke="#2a1208" stroke-width="3.5" stroke-linejoin="round"/><path d="M${fx*1.2-22*gr} ${30+fy}v${14*gr}M${fx*1.2-8*gr} ${32+fy}v${19*gr}M${fx*1.2+8*gr} ${32+fy}v${19*gr}M${fx*1.2+22*gr} ${30+fy}v${14*gr}" stroke="#2a1208" stroke-width="2.5"/>`:'';
  if(o.only==='glow') return `<g transform="translate(${x},${y}) scale(${s})"><g transform="rotate(${o.rot||0})">${glowEyes}${grin}</g></g>`;
  return `<g transform="translate(${x},${y}) scale(${s})">
  <ellipse cx="0" cy="240" rx="96" ry="14" fill="#000" opacity=".28"/>
  <ellipse cx="-66" cy="128" rx="23" ry="46" fill="url(#${col})" transform="rotate(22 -66 128)"/><ellipse cx="66" cy="128" rx="23" ry="46" fill="url(#${col})" transform="rotate(-22 66 128)"/>
  <ellipse cx="0" cy="150" rx="70" ry="80" fill="url(#${col})"/><ellipse cx="0" cy="162" rx="42" ry="50" fill="${light}" opacity=".85"/>
  <path d="M-14 150 h28 M0 136 v28" stroke="${dark}" stroke-width="3" stroke-dasharray="5 4" opacity=".7"/>
  <ellipse cx="-50" cy="214" rx="35" ry="27" fill="url(#${col})"/><ellipse cx="50" cy="214" rx="35" ry="27" fill="url(#${col})"/><ellipse cx="-52" cy="218" rx="17" ry="13" fill="${light}"/><ellipse cx="52" cy="218" rx="17" ry="13" fill="${light}"/>
  <path d="M-8 74 L-44 54 V96Z M8 74 L44 54 V96Z" fill="${bow}"/><circle cx="0" cy="75" r="11" fill="${bow}"/><circle cx="-3" cy="72" r="4" fill="#fff" opacity=".4"/>
  <g transform="rotate(${o.rot||0})">
  <circle cx="-54" cy="-52" r="27" fill="url(#${col})"/><circle cx="54" cy="-52" r="27" fill="url(#${col})"/><circle cx="-54" cy="-50" r="14" fill="${light}"/><circle cx="54" cy="-50" r="14" fill="${light}"/>
  <ellipse cx="0" cy="0" rx="76" ry="69" fill="url(#${col})"/>
  <path d="M-56 -38 Q-30 -62 6 -62" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".3"/>
  <ellipse cx="${fx*1.2}" cy="${24+fy}" rx="35" ry="27" fill="${light}"/>
  <path d="M${fx*1.2-11} ${8+fy} h22 q0 13 -11 14 q-11 -1 -11 -14Z" fill="#2a1208"/>
  ${gr>0?'':`<path d="M${fx*1.2-13} ${32+fy} q6.5 10 13 0 q6.5 10 13 0" stroke="#2a1208" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}
  ${[-1,1].map(k=>`<circle cx="${k*27+fx}" cy="${-12+fy}" r="9.5" fill="#1a0c06"/><circle cx="${k*27+fx-3}" cy="${-15+fy}" r="3" fill="#fff" opacity="${1-g}"/>`).join('')}
  ${glowEyes}${grin}</g></g>`;
}

/* ================= set pieces ================= */
function win(x,y,w,h,t,o={}){
  const id='w'+Math.round(x)+'_'+Math.round(y)+(o.day?'d':''), fw=o.fw||10, sw=Math.sin(t*.9)*3;
  const stars=o.day?'':Array.from({length:14},(_,i)=>`<circle cx="${x+rnd(i+1)*w}" cy="${y+rnd(i+31)*h*.5}" r="${1+rnd(i+5)*1.3}" fill="#fff" opacity="${.35+.55*Math.abs(Math.sin(t*1.5+i))}"/>`).join('');
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>
  <g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${o.day?'day':'night'})"/>${stars}
  ${o.day?`<circle cx="${x+w*.72}" cy="${y+h*.24}" r="${w*.3}" fill="url(#glowW)"/><circle cx="${x+w*.72}" cy="${y+h*.24}" r="${w*.1}" fill="#fff6c0"/><ellipse cx="${x+w*.3}" cy="${y+h*.3}" rx="${w*.2}" ry="${h*.05}" fill="#fff" opacity=".9"/>`
   :`<circle cx="${x+w*.7}" cy="${y+h*.2}" r="${w*.26}" fill="url(#glowW)" opacity=".45"/><circle cx="${x+w*.7}" cy="${y+h*.2}" r="${w*.09}" fill="#fff6d8"/><circle cx="${x+w*.735}" cy="${y+h*.185}" r="${w*.075}" fill="#141a4c"/>`}
  <ellipse cx="${x+w*.25}" cy="${y+h*1.02}" rx="${w*.6}" ry="${h*.3}" fill="${o.day?'#8fd9a8':'#16245a'}"/><ellipse cx="${x+w*.9}" cy="${y+h*1.02}" rx="${w*.5}" ry="${h*.22}" fill="${o.day?'#6cc48c':'#0f1a44'}"/>
  <g transform="rotate(${sw} ${x+w*.22} ${y+h*.9})"><rect x="${x+w*.2}" y="${y+h*.55}" width="${w*.045}" height="${h*.4}" fill="${o.day?'#8a6a4a':'#0a1030'}"/><circle cx="${x+w*.22}" cy="${y+h*.5}" r="${w*.16}" fill="${o.day?'#5fbf86':'#0c1438'}"/><circle cx="${x+w*.12}" cy="${y+h*.58}" r="${w*.11}" fill="${o.day?'#6fcf96':'#0e1840'}"/><circle cx="${x+w*.32}" cy="${y+h*.6}" r="${w*.1}" fill="${o.day?'#4faf76':'#0a1030'}"/></g>
  ${Array.from({length:Math.ceil(w/22)},(_,i)=>`<rect x="${x+i*22+4}" y="${y+h*.84}" width="9" height="${h*.2}" rx="3" fill="${o.day?'#fff':'#2a2a66'}"/>`).join('')}
  <rect x="${x}" y="${y+h*.88}" width="${w}" height="5" fill="${o.day?'#fff':'#2a2a66'}"/>
  </g>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#fff" stroke-width="${fw}"/><path d="M${x+w/2} ${y}V${y+h}M${x} ${y+h*.45}H${x+w}" stroke="#fff" stroke-width="${fw*.6}"/>
  <path d="M${x+14} ${y+h*.36} L${x+w*.3} ${y+14}" stroke="#fff" stroke-width="12" opacity=".12" stroke-linecap="round"/>
  <rect x="${x-10}" y="${y+h}" width="${w+20}" height="${fw+4}" rx="4" fill="#fff"/>`;
}
const plant=(x,y,s,c='#2f8a6a')=>`<g transform="translate(${x},${y}) scale(${s})">${[-50,-25,0,25,50].map((a,i)=>`<ellipse cx="0" cy="-70" rx="20" ry="74" fill="${i%2?c:'#3fa57f'}" transform="rotate(${a})"/>`).join('')}<path d="M-34 0 H34 L26 60 H-26Z" fill="#ff9cc4"/><rect x="-38" y="-8" width="76" height="14" rx="6" fill="#ffb9d4"/></g>`;
const fgLeaves=(t)=>`<g filter="url(#blur)" opacity=".92">${[-30,5,40,70].map((a,i)=>`<ellipse cx="0" cy="-120" rx="44" ry="150" fill="#10302a" transform="translate(-10,1000) rotate(${a+Math.sin(t*.8+i)*2})"/>`).join('')}</g>`;

// living room: lamp left, big window with night garden right, couch, rug. mode: pastel | red | blue | dark
function livingBg(t,mode='pastel',o={}){
  const lit=mode==='pastel'?1:0, fl=.9+.1*Math.sin(t*2.3);
  return `<rect width="540" height="660" fill="url(#wallP)"/>
  ${Array.from({length:9},(_,i)=>`<rect x="${i*64+10}" width="22" height="640" fill="#fff" opacity=".13"/>`).join('')}
  <g filter="url(#shadow)"><rect x="150" y="194" width="84" height="104" rx="6" fill="#fff"/><rect x="158" y="202" width="68" height="88" fill="#bfe9f5"/><circle cx="206" cy="226" r="11" fill="#ffd66b"/><path d="M158 290 l22 -36 18 20 12 -16 16 32Z" fill="#7fcfae"/></g>
  <g filter="url(#shadow)"><circle cx="192" cy="372" r="33" fill="#fff"/><circle cx="192" cy="372" r="25" fill="#ffd3df"/><path d="M180 376 q12 11 24 0" stroke="#e8336d" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="184" cy="366" r="3" fill="#e8336d"/><circle cx="200" cy="366" r="3" fill="#e8336d"/></g>
  ${win(276,184,230,326,t)}
  <rect x="236" y="164" width="304" height="11" rx="5" fill="#fff"/>
  <path d="M244 170 h46 q-12 190 4 372 h-50Z" fill="url(#couch)"/><path d="M258 176 q-6 180 2 360 M274 176 q-8 180 4 360" stroke="#2f8a6a" stroke-width="3" fill="none" opacity=".5"/>
  <path d="M498 170 h42 v372 h-48 q14 -190 6 -372Z" fill="url(#couch)"/><path d="M514 176 q8 180 -2 360" stroke="#2f8a6a" stroke-width="3" fill="none" opacity=".5"/>
  <rect y="628" width="540" height="14" fill="#fff"/><rect y="640" width="540" height="320" fill="url(#floorW)"/>
  ${[0,1,2,3,4].map(i=>`<path d="M${i*135-40} 960 L${200+i*35} 640" stroke="#8a6040" stroke-width="2" opacity=".35"/>`).join('')}
  <path d="M276 642 H506 L600 960 H150Z" fill="url(#beamB)" opacity=".28"/>
  <ellipse cx="270" cy="810" rx="255" ry="72" fill="#ff9cc4" opacity=".75"/><ellipse cx="270" cy="810" rx="214" ry="54" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/>
  <rect x="84" y="300" width="8" height="346" fill="#d9c9b0"/><ellipse cx="88" cy="648" rx="36" ry="9" fill="#cdbba0"/>
  <ellipse cx="88" cy="310" rx="170" ry="200" fill="url(#glowW)" opacity="${.8*lit*fl}"/><path d="M56 306 L-40 700 H216 L120 306Z" fill="url(#beamW)" opacity="${.55*lit}"/>
  <path d="M50 306 L66 238 H110 L126 306Z" fill="${lit?'#fffbe6':'#cfc4b0'}"/><path d="M96 238 H110 L126 306 H108Z" fill="#000" opacity=".08"/>
  <g filter="url(#shadow)"><rect x="46" y="474" width="448" height="200" rx="38" fill="url(#couch)"/><rect x="24" y="540" width="74" height="150" rx="32" fill="#5cc4a6"/><rect x="442" y="540" width="74" height="150" rx="32" fill="#4fb597"/><rect x="92" y="604" width="356" height="90" rx="24" fill="#a8ecd6"/>
  <rect x="66" y="498" width="100" height="98" rx="22" fill="#ffd66b" transform="rotate(-8 116 548)"/><rect x="376" y="500" width="100" height="98" rx="22" fill="#ff9cc4" transform="rotate(9 426 548)"/><path d="M60 486 Q270 462 480 486" stroke="#fff" stroke-width="5" fill="none" opacity=".35" stroke-linecap="round"/></g>`;
}
// light that survives the wash: moon shaft from the window, Holly's ring glow
const livingLight=(t,mode)=>mode==='pastel'?motes(t,16,'#fff8d0')
  :`<path d="M276 184 H506 L470 960 H60Z" fill="url(#beamB)" opacity="${mode==='dark'?.3:.4}" style="mix-blend-mode:screen"/>${motes(t,18,mode==='red'?'#ffb0b8':'#cfe0ff')}`;

// Zoe's room (side view): bed, shelf with bears, window, night light. o.day, o.bears=[...], o.blind 0..1
function zoeBg(t,o={}){
  return `<rect width="540" height="660" fill="url(#wallL)"/>
  ${Array.from({length:12},(_,i)=>`<path d="M${40+rnd(i+2)*470} ${190+rnd(i+9)*300} l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1Z" fill="#fff" opacity=".55"/>`).join('')}
  ${win(40,196,150,190,t,{day:o.day,fw:8})}
  ${o.day?'':`<g opacity="${1-(o.blind||0)}">${Array.from({length:9},(_,i)=>`<rect x="36" y="${196+i*21}" width="158" height="15" fill="#fff" opacity=".85"/>`).join('')}</g>`}
  <path d="M250 196 q22 -22 44 0 q22 -22 44 0 q22 -22 44 0 q22 -22 44 0 q22 -22 44 0" stroke="#fff" stroke-width="3" fill="none"/>
  ${[0,1,2,3,4].map(i=>`<path d="M${254+i*44} 192 l18 0 -9 26Z" fill="${['#ff9cc4','#7df0d0','#ffd66b','#8fbaff','#ff9cc4'][i]}" transform="rotate(${Math.sin(t*1.5+i)*5} ${263+i*44} 192)"/>`).join('')}
  <g filter="url(#shadow)"><rect x="262" y="330" width="250" height="14" rx="5" fill="#fff"/><path d="M286 344 v22 M488 344 v22" stroke="#e8d8f8" stroke-width="8"/></g>
  <rect y="628" width="540" height="14" fill="#fff"/><rect y="640" width="540" height="320" fill="url(#floorW)"/>
  <ellipse cx="300" cy="830" rx="250" ry="66" fill="#7df0d0" opacity=".6"/>`;
}
const SHELF=[['furP','#7df0d0'],['furC','#8fbaff'],['furB','#ffd66b']];
const shelfBears=(t,n=3)=>SHELF.slice(0,n).map(([c,b],i)=>bear(306+i*80,277,.26,{col:c,bow:b})).join('');
function bed(t,o={}){ // o.zoe: 'asleep'|null (lying), blanket breathing
  const br=Math.sin(t*1.8)*3;
  return `<g filter="url(#shadow)"><rect x="24" y="420" width="34" height="250" rx="14" fill="#fff"/><rect x="486" y="520" width="30" height="150" rx="12" fill="#fff"/>
  <rect x="40" y="560" width="462" height="90" rx="18" fill="#fff"/><rect x="40" y="610" width="462" height="56" rx="10" fill="#e6daf5"/></g>
  <ellipse cx="120" cy="552" rx="76" ry="30" fill="#fff" stroke="#e6daf5" stroke-width="3"/>
  ${o.zoe==='asleep'?zoeFig(118,520,.5,'asleep',{t,headOnly:true,rot:-18}):''}
  <path d="M${o.zoe==='asleep'?150:230} 560 Q${o.zoe==='asleep'?250:300} ${520+br} 500 548 V640 H${o.zoe==='asleep'?150:230}Z" fill="#ff9cc4"/><path d="M${o.zoe==='asleep'?150:230} 560 Q${o.zoe==='asleep'?250:300} ${520+br} 500 548" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/>
  ${[[260,590],[330,575],[400,596],[460,580],[300,620],[430,624]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="7" fill="#fff" opacity=".7"/>`).join('')}`;
}

/* ================= scenes ================= */
// speaker: close-up of Holly. p.mood happy|talk|side|creepy|red|sleep|morning|off, p.mode room light, p.tag name sticker
SC.speaker=(u,d,p,t)=>{
  const mode=p.mode||'pastel', mood=p.mood||'happy';
  const bob=Math.sin(t*2)*2;
  return `<g transform="translate(270,420) scale(1.5) translate(-200,-430)" filter="url(#blur)">${livingBg(t,mode)}</g>
  <rect width="540" height="960" fill="#fff" opacity="${mode==='pastel'?.12:0}"/>
  <g filter="url(#shadow)"><path d="M-20 596 H560 V650 H-20Z" fill="#fffaf2"/><rect x="-20" y="646" width="580" height="330" fill="url(#couch)"/></g>
  <rect x="-20" y="646" width="580" height="10" fill="#000" opacity=".12"/>
  <rect x="36" y="760" width="216" height="150" rx="14" fill="none" stroke="#fff" stroke-width="5" opacity=".45"/><rect x="288" y="760" width="216" height="150" rx="14" fill="none" stroke="#fff" stroke-width="5" opacity=".45"/>
  <circle cx="144" cy="800" r="10" fill="#fff" opacity=".8"/><circle cx="396" cy="800" r="10" fill="#fff" opacity=".8"/>
  <ellipse cx="270" cy="622" rx="170" ry="16" fill="#c9bfdd" opacity=".55"/>
  <path d="M270 600 q-30 30 -80 34 q-60 6 -110 40 q-40 30 -100 40" stroke="#3a3352" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>
  <g transform="translate(442,540) scale(.8)">${plant(0,0,1)}</g>
  <g filter="url(#shadow)"><rect x="30" y="500" width="86" height="104" rx="8" fill="#fff"/><rect x="40" y="510" width="66" height="84" fill="#ffd3df"/><circle cx="73" cy="540" r="15" fill="#c08552"/><path d="M50 594 q23 -44 46 0Z" fill="#6c9bff"/></g>
  ${wash(mode)}
  ${mode==='pastel'?'':`<path d="M300 0 H540 V960 H120Z" fill="url(#beamB)" opacity=".3" style="mix-blend-mode:screen"/>`}
  ${holly(270,430+bob,1.36,mood,t)}
  <ellipse cx="270" cy="640" rx="190" ry="26" fill="${MOOD[mood]}" opacity="${mood==='off'?0:.22}" filter="url(#blur)"/>
  ${p.tag?`<g transform="translate(270,232) rotate(-4) scale(${pop((u-.5)*3)})" filter="url(#shadow)"><rect x="-128" y="-30" width="256" height="60" rx="30" fill="#fff" stroke="#7df0d0" stroke-width="5"/><text y="11" text-anchor="middle" font-size="28" fill="#1c6a56">HI! I'M HOLLY</text><path d="M-10 30 L0 48 L10 30Z" fill="#fff"/></g>`:''}
  ${p.memo?`<g transform="translate(270,226) rotate(-3) scale(${pop((u-.9)*3)})" filter="url(#shadow)"><rect x="-150" y="-34" width="300" height="68" rx="34" fill="#fff8e0" stroke="#ffc83c" stroke-width="5"/><circle cx="-110" cy="0" r="17" fill="#ffc83c"/><text x="22" y="11" text-anchor="middle" font-size="27" fill="#b05a00">7:00 AM · DAILY</text></g>`:''}
  ${motes(t,14,mode==='pastel'?'#fff8d0':'#ffc0c8')}`;
};
// max: Max in the living room / hallway. p.ex, p.bg living|hall|dark, p.mode, p.hold monitor|phone, p.close
SC.max=(u,d,p,t)=>{
  const mode=p.mode||'pastel', s=p.close?1.18:.84, y=p.close?410:390, x=p.close?270:262;
  const lit=p.hold==='monitor'?'glowG':p.hold==='phone'?'glowB':null;
  const sh=p.ex==='scared'?shake(u,1.2):'';
  const bg=p.bg==='hall'?hallBg(t,{name:'ZOE',glow:p.glow||'red'}):p.bg==='dark'?`<rect width="540" height="960" fill="#2a2450"/>`:livingBg(t,mode);
  return `<g ${p.close?'transform="translate(270,420) scale(1.25) translate(-270,-420)" filter="url(#blur3)"':''}>${bg}</g>
  ${wash(mode)}${(p.bg==='living'||!p.bg)&&mode!=='pastel'?`<path d="M300 184 H500 L430 960 H120Z" fill="url(#beamB)" opacity=".3" filter="url(#blur)" style="mix-blend-mode:screen"/>`:''}<g transform="${sh}" ${mode==='pastel'?'':`filter="url(#tint${mode})"`}><ellipse cx="${x}" cy="${y+150*s}" rx="${200*s}" ry="${60*s}" fill="#000" opacity=".12" filter="url(#blur)"/>
  ${maxFig(x,y,s,p.ex||'neutral',{t:u,blink:blink(t),hold:p.hold,look:p.hold?5:0,lookY:p.hold?5:p.ex==='scared'?-3:0,rim:mode==='pastel'?'#fff0c8':mode==='red'?'#ff6a7a':'#9fc0ff'})}</g>
  ${motes(t,16,mode==='pastel'?'#fff8d0':'#ffc8d0')}
  ${lit?glowDot(x+96*s,y+250*s,90*s,lit,.55)+`<ellipse cx="${x+10*s}" cy="${y+30*s}" rx="${80*s}" ry="${90*s}" fill="url(#${lit})" opacity="${mode==='pastel'?.18:.4}" style="mix-blend-mode:screen"/>`:''}
  ${fgLeaves(t)}`;
};
// lock: smart lock keypad close-up. p.state locking|locked|enter|wrong|open, p.label, p.door 'front'|'zoe', p.mode
SC.lock=(u,d,p,t)=>{
  const st=p.state||'locked', zoe=p.door==='zoe', mode=p.mode||'pastel';
  const k=st==='locking'?ease((u-.25)/.25):st==='open'?1-ease((u-.2)/.3):1;
  const seq=p.seq||[0,4,1,2], nIn=st==='enter'?clamp(Math.floor((u-.5)/.42)+1,0,4):st==='wrong'?4:0;
  const red=st==='wrong'||st==='locked'||(st==='locking'&&u>.5), grn=st==='open'&&u>.4;
  const c=red?'#ff3b5c':grn?'#59ffb0':'#7df0d0';
  const msg=st==='locking'?(u>.5?'LOCKED':'LOCKING'):st==='locked'?'LOCKED':st==='wrong'?'WRONG CODE':st==='open'?(u>.4?'UNLOCKED':'LOCKED'):'● '.repeat(nIn).trim()||'ENTER CODE';
  const keys=['1','2','3','4','5','6','7','8','9','✱','0','#'];
  const pressed=st==='enter'&&nIn>0&&((u-.5)%.42)<.22?String(seq[nIn-1]):null;
  const sh=st==='wrong'&&u<.5?`translate(${Math.sin(u*70)*7},0)`:st==='locking'&&u>.25&&u<.5?shake(u,2):'';
  return `<rect width="540" height="960" fill="url(#${zoe?'doorC':'doorM'})"/>
  <g opacity=".5"><rect x="-40" y="150" width="190" height="330" rx="10" fill="none" stroke="${zoe?'#d9c8ae':'#2f8a72'}" stroke-width="8"/><rect x="-40" y="540" width="190" height="330" rx="10" fill="none" stroke="${zoe?'#d9c8ae':'#2f8a72'}" stroke-width="8"/><rect x="-34" y="156" width="190" height="330" rx="10" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/></g>
  ${zoe?`<g transform="translate(70,290) rotate(-8)"><path d="M0 -36 l11 23 25 3 -18 18 5 25 -23 -12 -23 12 5 -25 -18 -18 25 -3Z" fill="#ff9cc4" stroke="#fff" stroke-width="4"/></g>`:''}
  <rect x="444" y="0" width="14" height="960" fill="#0d0a1c"/><rect x="456" y="0" width="90" height="960" fill="#fff7ea"/><rect x="456" y="0" width="10" height="960" fill="#000" opacity=".12"/>
  <rect x="452" y="360" width="16" height="96" rx="4" fill="url(#metal)"/>
  <rect x="${418}" y="386" width="${22+24*k}" height="44" rx="6" fill="url(#metal)" stroke="#5a607a" stroke-width="2"/>
  <ellipse cx="60" cy="300" rx="260" ry="300" fill="url(#glowW)" opacity=".35"/>
  ${wash(mode)}
  <g transform="${sh}"><g filter="url(#shadow)"><rect x="150" y="196" width="230" height="452" rx="34" fill="url(#glass)" stroke="#5a5080" stroke-width="4"/></g>
  <path d="M170 220 Q180 206 200 204 H290" stroke="#fff" stroke-width="4" fill="none" opacity=".25" stroke-linecap="round"/>
  <rect x="174" y="222" width="182" height="62" rx="14" fill="#07050f" stroke="${c}" stroke-width="3" filter="url(#glow)"/>
  <text x="265" y="263" text-anchor="middle" font-size="${msg.length>8?23:27}" fill="${c}" style="font-family:'DejaVu Sans Mono',monospace" filter="url(#glow)">${msg}</text>
  ${keys.map((kk,i)=>{const cx=205+(i%3)*60, cy=336+Math.floor(i/3)*62, on=kk===pressed;return `<circle cx="${cx}" cy="${cy}" r="24" fill="${on?c:'#221b3a'}" stroke="${on?'#fff':'#4a4270'}" stroke-width="2.5" ${on?'filter="url(#glow)"':''}/><text x="${cx}" y="${cy+9}" text-anchor="middle" font-size="25" fill="${on?'#0d0a1c':'#d8d0f0'}">${kk}</text>`}).join('')}
  <rect x="222" y="578" width="86" height="44" rx="22" fill="#15112a" stroke="${c}" stroke-width="3"/><circle cx="${red?244:286}" cy="600" r="15" fill="${c}" filter="url(#glow)"/>
  </g>
  <circle cx="265" cy="420" r="260" fill="${c}" opacity="${.1+.05*Math.sin(t*6)}" filter="url(#soft)"/>
  ${p.label?`<g filter="url(#shadow)"><rect x="${265-p.label.length*8.2-18}" y="150" width="${p.label.length*16.4+36}" height="36" rx="18" fill="#fff"/><text x="265" y="176" text-anchor="middle" font-size="21" fill="#2a2450">${esc(p.label)}</text></g>`:''}
  ${mode==='pastel'?'':`<circle cx="265" cy="420" r="250" fill="${c}" opacity=".2" filter="url(#soft)"/>`}
  ${motes(t,12,'#fff')}`;
};
// house: exterior at night. p.mode pastel|red, p.car headlights arrive, p.bin trash bin with bear
SC.house=(u,d,p,t)=>{
  const red=p.mode==='red', wc=red?'#ff2b4a':'#ffe2a8', wc2=red?'#c4122e':'#ffb9d4', fl=red?flick(t,.8):1;
  const car=p.car?ease(u/1.6):0;
  return `<rect width="540" height="960" fill="url(#night)"/>
  ${Array.from({length:40},(_,i)=>`<circle cx="${rnd(i)*540}" cy="${rnd(i+50)*480}" r="${.8+rnd(i+9)*1.5}" fill="#fff" opacity="${.3+.6*Math.abs(Math.sin(t*1.3+i))}"/>`).join('')}
  <circle cx="436" cy="226" r="90" fill="url(#glowW)" opacity=".5"/><circle cx="436" cy="226" r="30" fill="#fff6d8"/><circle cx="448" cy="218" r="26" fill="#10164a"/>
  <path d="M0 560 Q90 470 170 540 Q260 450 350 530 Q450 460 540 540 V700 H0Z" fill="#141c4c"/>
  <g transform="rotate(${Math.sin(t*.7)*1.2} 40 620)"><rect x="30" y="430" width="16" height="200" fill="#0a0f2c"/><circle cx="40" cy="400" r="70" fill="#0c1232"/><circle cx="-6" cy="450" r="48" fill="#0e1538"/><circle cx="88" cy="446" r="46" fill="#0a0f2c"/></g>
  <path d="M130 600 H310 L380 960 H-20Z" fill="${wc}" opacity="${.16*fl}"/>
  <g filter="url(#shadow)"><rect x="232" y="232" width="222" height="130" fill="url(#houseW)"/><rect x="218" y="218" width="250" height="18" rx="4" fill="#e9e2ff"/>
  <rect x="96" y="352" width="358" height="252" fill="url(#houseW)"/><rect x="80" y="338" width="390" height="18" rx="4" fill="#e9e2ff"/>
  <rect x="96" y="352" width="358" height="10" fill="#000" opacity=".2"/><rect x="350" y="352" width="104" height="252" fill="#000" opacity=".12"/></g>
  <rect x="122" y="404" width="180" height="150" rx="4" fill="${wc}" opacity="${fl}"/><rect x="122" y="404" width="180" height="150" rx="4" fill="url(#glowP)" opacity="${red?0:.8}"/>
  <path d="M150 554 v-40 h70 v40 M250 554 V470 l-14 -30 h36 l-14 30" stroke="#2a2450" stroke-width="8" fill="none" opacity=".55"/>
  <path d="M212 404 V554 M122 470 H302" stroke="#3b3468" stroke-width="5"/>
  <circle cx="212" cy="480" r="150" fill="${wc}" opacity="${.2*fl}" filter="url(#soft)"/>
  <rect x="262" y="256" width="76" height="70" rx="4" fill="${red?wc:wc2}" opacity="${red?fl:.9}"/><path d="M300 256 V326" stroke="#3b3468" stroke-width="5"/><circle cx="300" cy="290" r="70" fill="${red?wc:wc2}" opacity=".22" filter="url(#soft)"/>
  <rect x="370" y="256" width="60" height="70" rx="4" fill="#1a1c48"/><path d="M400 256 V326" stroke="#3b3468" stroke-width="5"/>
  <rect x="334" y="440" width="70" height="164" rx="4" fill="url(#doorM)"/><circle cx="392" cy="524" r="5" fill="#fff"/><circle cx="416" cy="500" r="7" fill="${red?'#ff2440':'#7df0d0'}" filter="url(#glow)"/>
  <rect x="0" y="600" width="540" height="360" fill="url(#lawn)"/>
  <path d="M334 604 H404 L470 960 H250Z" fill="#3a3a6a" opacity=".8"/>
  ${[0,1,2,3,4,5].map(i=>`<ellipse cx="${310+i*26}" cy="${640+i*56}" rx="${22+i*5}" ry="${8+i*2}" fill="#56528a"/>`).join('')}
  <ellipse cx="120" cy="606" rx="60" ry="26" fill="#10283a"/><ellipse cx="460" cy="610" rx="56" ry="24" fill="#0c2030"/><ellipse cx="60" cy="612" rx="40" ry="18" fill="#0c2030"/>
  ${p.bin?`<g filter="url(#shadow)"><rect x="54" y="486" width="84" height="130" rx="10" fill="#4a5a7a"/><path d="M62 500 v100 M80 500 v100 M98 500 v100 M116 500 v100" stroke="#35425c" stroke-width="5"/><g transform="rotate(-18 54 484)"><rect x="46" y="470" width="100" height="18" rx="8" fill="#5c6e92"/></g>${bear(104,470,.3,{rot:14})}<rect x="54" y="494" width="84" height="122" rx="10" fill="#4a5a7a"/><path d="M62 506 v96 M80 506 v96 M98 506 v96 M116 506 v96" stroke="#35425c" stroke-width="5"/></g>`:''}
  ${p.car?`<g transform="translate(${-420+car*330},0)"><path d="M250 700 L760 560 V820Z" fill="url(#beamH)" opacity=".7"/><path d="M250 730 L760 660 V880Z" fill="url(#beamH)" opacity=".5"/><g filter="url(#shadow)"><path d="M20 760 q10 -70 80 -76 h70 q50 4 70 50 l14 4 q14 4 14 22 v24 H20Z" fill="#2a2a5a"/><path d="M96 700 h70 q34 4 50 34 H80 q4 -24 16 -34Z" fill="#9fc0ff" opacity=".5"/><circle cx="80" cy="786" r="24" fill="#0a0a1c"/><circle cx="210" cy="786" r="24" fill="#0a0a1c"/></g><circle cx="262" cy="744" r="14" fill="#fff6d0" filter="url(#glow2)"/></g>`:''}
  <g filter="url(#blur)" opacity=".9"><ellipse cx="520" cy="330" rx="90" ry="150" fill="#070b22" transform="rotate(${Math.sin(t*.9)*2} 540 600)"/><ellipse cx="560" cy="520" rx="80" ry="140" fill="#070b22"/></g>`;
};
// app: the Holly Home phone app. p.view home|guest|clock, p.n rows, p.zoom, p.locked, p.stage
function phoneFrame(inner,t,o={}){
  return `<rect width="540" height="960" fill="${THEME.dark}"/><ellipse cx="270" cy="460" rx="340" ry="430" fill="url(#${o.glow||'glowM'})" opacity=".25"/>
  ${motes(t,14,'#bfffe9')}
  <g transform="rotate(-2 270 480)"><g filter="url(#shadow)"><rect x="86" y="156" width="368" height="690" rx="48" fill="#15112a" stroke="#4a4270" stroke-width="5"/></g>
  <clipPath id="scr"><rect x="102" y="174" width="336" height="654" rx="32"/></clipPath>
  <g clip-path="url(#scr)"><rect x="102" y="174" width="336" height="654" fill="${o.bg||'#f6fffb'}"/>${inner}</g>
  <rect x="222" y="184" width="96" height="22" rx="11" fill="#15112a"/>
  <path d="M112 300 Q112 190 200 182" stroke="#fff" stroke-width="3" fill="none" opacity=".2"/></g>`;
}
SC.app=(u,d,p,t)=>{
  const v=p.view||'home';
  let inner='', glow='glowM', bg='#f6fffb';
  const head=(title)=>`<rect x="102" y="174" width="336" height="96" fill="#d9fbef"/><circle cx="142" cy="238" r="13" fill="none" stroke="#3ccfa6" stroke-width="5"/><text x="166" y="247" font-size="25" fill="#17483c">${title}</text>`;
  if(v==='home'){
    const rows=[['M','#6c9bff','Max','Living room'],['Z','#ff9cc4','Zoe',"Zoe's room"],['?','#2a1420','Guest',"Zoe's room"]].slice(0,p.n||2);
    inner=head('Holly Home')+`<text x="124" y="306" font-size="16" fill="#6a8a80" style="font-weight:800">WHO'S HOME</text>`+rows.map(([l,c,n,loc],i)=>{
      const g=i===2, a=g&&!p.zoom?clamp((u-1.4)*5):1, y=322+i*96;
      return `<g opacity="${a}" transform="translate(${g?(1-ease(a))*40:0},0)"><rect x="118" y="${y}" width="304" height="82" rx="20" fill="${g?'#2a1420':'#fff'}" stroke="${g?'#ff3b5c':'#d5efe6'}" stroke-width="${g?4:2}" ${g?`filter="url(#glow)" opacity="${.85+.15*Math.sin(t*9)}"`:''}/>
      <circle cx="160" cy="${y+41}" r="25" fill="${c}" ${g?'stroke="#ff3b5c" stroke-width="3"':''}/><text x="160" y="${y+51}" text-anchor="middle" font-size="27" fill="#fff">${l}</text>
      <text x="198" y="${y+37}" font-size="25" fill="${g?'#fff':'#1d2b3a'}">${n}</text><text x="198" y="${y+62}" font-size="17" fill="${g?'#ff8fa3':'#6a8a80'}" style="font-weight:800">${loc}</text>
      <circle cx="398" cy="${y+41}" r="6" fill="${g?'#ff3b5c':'#3ccfa6'}"/></g>`}).join('');
    if((p.n||2)>2) glow=u>1.4||p.zoom?'glowR':'glowM';
  } else if(v==='guest'){
    glow='glowR'; bg='#fff5f7';
    const sh=p.locked&&u>.5&&u<.9?Math.sin(u*70)*6:0;
    inner=head('Guest')+`<circle cx="270" cy="334" r="44" fill="#2a1420" stroke="#ff3b5c" stroke-width="5"/><text x="270" y="351" text-anchor="middle" font-size="48" fill="#fff">?</text>
    <text x="270" y="412" text-anchor="middle" font-size="19" fill="#8a6a74" style="font-weight:800">INVITED TODAY · 4:15 PM</text>
    <g transform="translate(270,456) scale(${p.locked?1:pop((u-1.2)*3)})"><rect x="-110" y="-28" width="220" height="56" rx="28" fill="#ffd3df"/><text y="10" text-anchor="middle" font-size="26" fill="#b0204c">BY: ZOE</text></g>
    <g transform="translate(${sh},0)" opacity="${p.locked?1:.45}"><rect x="134" y="506" width="272" height="60" rx="30" fill="${p.locked&&u>.5?'#ff3b5c':'#c9c4d6'}"/><text x="270" y="545" text-anchor="middle" font-size="23" fill="#fff">REMOVE GUEST</text></g>
    ${p.locked&&u>.6?`<text x="270" y="604" text-anchor="middle" font-size="21" fill="#b0204c">Only ZOE can do this</text>`:''}`;
  } else {
    glow=p.stage==='seven'?'glowW':'glowB'; bg=p.stage==='seven'?'#fff8e0':'#f3f6ff';
    let m=21*60+53;
    if(p.stage==='roll') m=21*60+53+Math.round(546*ease((u-.5)/(d-1.1)));
    if(p.stage==='seven') m=7*60;
    m=m%1440; const hh=Math.floor(m/60), mm=m%60, txt=((hh+11)%12+1)+':'+String(mm).padStart(2,'0'), ap=hh<12?'AM':'PM';
    const day=hh>=6&&hh<12;
    inner=head('Settings')+`<text x="270" y="318" text-anchor="middle" font-size="19" fill="#6a7a9a" style="font-weight:800">${p.stage==='seven'?'':'HOUSE CLOCK'}</text>
    <rect x="128" y="340" width="284" height="130" rx="26" fill="${day?'#ffe9a8':'#1d2450'}"/>
    <text x="${txt.length>4?240:252}" y="430" text-anchor="middle" font-size="${txt.length>4?58:70}" fill="${day?'#b05a00':'#cfe0ff'}" style="font-family:'DejaVu Sans Mono',monospace">${txt}</text><text x="372" y="428" text-anchor="middle" font-size="26" fill="${day?'#b05a00':'#8fa8e0'}">${ap}</text>
    ${p.stage==='roll'?`<path d="M270 492 l-14 18 h28Z M270 552 l-14 -18 h28Z" fill="#8fa8e0" opacity="${.5+.5*Math.sin(t*14)}"/>`:''}
    <g transform="translate(270,560)">${day?`<g transform="rotate(${t*30})">${Array.from({length:10},(_,i)=>`<path d="M0 -40 V-56" stroke="#ffb020" stroke-width="7" stroke-linecap="round" transform="rotate(${i*36})"/>`).join('')}</g><circle r="30" fill="#ffc83c" filter="url(#glow)"/>`:`<circle r="30" fill="#cfd8ff"/><circle cx="12" cy="-8" r="26" fill="${bg}"/>`}</g>
    ${p.stage==='seven'?`<g transform="translate(270,308) scale(${pop((u-.2)*3)})"><rect x="-136" y="-24" width="272" height="48" rx="24" fill="#3ccfa6"/><text y="8" text-anchor="middle" font-size="20" fill="#fff">MORNING ROUTINE: ON</text></g>`:''}`;
  }
  const z=p.zoom?`translate(270,505) scale(1.4) translate(-270,-555)`:'';
  return `<g transform="${z}">${phoneFrame(inner,t,{glow,bg})}</g>
  ${p.zoom?`<ellipse cx="252" cy="527" rx="${104*pop(u*2.5)}" ry="${28*pop(u*2.5)}" fill="none" stroke="#ff3b5c" stroke-width="7" filter="url(#glow)" transform="rotate(-3 252 527)"/>`:''}`;
};
// baby monitor camera feed (360 x 270). o.bear shelf|turn|bed|none, o.u, o.focus shelf|bear|bed, o.count, o.eyes, o.dark
function feed(t,o={}){
  const u=o.u||0;
  let face=-1, glow=0, grin=0, rot=0;
  if(o.bear==='turn'){const k=o.eyes?1:ease((u-.8)/1.1); face=-1+k; rot=-10*k; glow=o.eyes?1:clamp((u-2.3)*3); grin=o.eyes?1:clamp((u-2.6)*2)}
  const onBed=o.bear==='bed';
  const F={shelf:[248,74,1.72],bear:[322,60,3.3],bed:[128,186,1.8],bedbear:[158,172,1.5]}[o.focus], tr=F?`translate(180,135) scale(${F[2]}) translate(${-F[0]},${-F[1]})`:'';
  const bx=[176,224,272,320];
  const bears=SHELF.map(([c,b],i)=>bear(bx[i],58,.19,{col:c,bow:b,face:-1})).join('')+(o.bear==='none'||onBed?'':bear(bx[3],58,.19,{face,rot}));
  const guestGlow=onBed?bear(236,158,.24,{only:'glow',glow:1,grin:1}):(glow>0?bear(bx[3],58,.19,{only:'glow',face,rot,glow,grin}):'');
  const cnt=o.count?[0,1,2,3].slice(0,o.count===true?4:o.count).map(i=>{const four=i===3, a=o.count===4?(four?pop((u-.03)*4):1):pop((u-.02-i*.23)*5);return a>0?`<g transform="translate(${bx[i]},${four?16:20}) scale(${a*(four?1.25:1)})"><circle r="10" fill="${four?'#ff3b5c':'#fff'}" ${four?'filter="url(#glow)"':''}/><text y="5" text-anchor="middle" font-size="14" fill="${four?'#fff':'#0c2a1e'}">${i+1}</text></g>`:''}).join(''):'';
  return `<clipPath id="fd"><rect width="360" height="270" rx="10"/></clipPath><g clip-path="url(#fd)">
  <g filter="url(#nv)"><g transform="${tr}">
  <rect width="360" height="225" fill="#cfc3e6"/><rect y="215" width="360" height="60" fill="#8a7a9a"/>
  <rect x="20" y="28" width="92" height="104" fill="#1a2050" stroke="#fff" stroke-width="5"/><circle cx="84" cy="56" r="11" fill="#fff"/><path d="M66 28 V132 M20 80 H112" stroke="#fff" stroke-width="3"/>
  ${[[150,40],[200,150],[330,160],[130,120],[40,160]].map(([a,b])=>`<path d="M${a} ${b} l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1Z" fill="#fff" opacity=".7"/>`).join('')}
  <rect x="148" y="103" width="204" height="9" rx="3" fill="#fff"/><path d="M164 112 v12 M336 112 v12" stroke="#e6daf5" stroke-width="5"/>
  ${bears}
  <rect x="14" y="140" width="18" height="110" rx="7" fill="#fff"/><rect x="24" y="200" width="250" height="44" rx="10" fill="#fff"/>
  <ellipse cx="64" cy="192" rx="50" ry="21" fill="#fff"/>
  ${zoeFig(68,180,.27,'asleep',{t,headOnly:true,rot:-18})}
  <path d="M66 208 Q150 ${176+Math.sin(t*1.8)*2.5} 274 196 V240 H66Z" fill="#ff9cc4"/><path d="M66 208 Q150 ${176+Math.sin(t*1.8)*2.5} 274 196" stroke="#fff" stroke-width="6" fill="none"/>
  ${onBed?bear(236,158,.24,{}):''}
  <rect x="300" y="196" width="46" height="50" rx="4" fill="#e6daf5"/><path d="M323 172 l6 12 13 2 -10 9 3 13 -12 -7 -12 7 3 -13 -10 -9 13 -2Z" fill="#fff6c0"/><circle cx="323" cy="186" r="40" fill="url(#glowW)" opacity=".7"/>
  </g></g>
  <rect width="360" height="270" fill="#06140e" opacity="${o.dark?.8:.12}"/>
  <g transform="${tr}">${guestGlow}${cnt}</g>
  <rect width="360" height="270" fill="none" stroke="#02100a" stroke-width="70" opacity=".55" filter="url(#soft)"/>
  ${Array.from({length:27},(_,i)=>`<rect y="${i*10+((t*22)%10)}" width="360" height="1.5" fill="#fff" opacity=".06"/>`).join('')}
  <rect width="360" height="270" fill="#fff" opacity="${rnd(Math.floor(t*9))>.93?.09:0}"/>
  <circle cx="20" cy="20" r="6" fill="#ff3b3b" opacity="${Math.sin(t*6)>0?1:.25}"/><text x="32" y="25" font-size="13" fill="#eafff4">LIVE · ZOE'S ROOM</text>
  <text x="346" y="258" text-anchor="end" font-size="12" fill="#eafff4" opacity=".8" style="font-family:'DejaVu Sans Mono',monospace">CAM 1</text>
  </g><rect width="360" height="270" rx="10" fill="none" stroke="#0a1a14" stroke-width="5"/>`;
}
// monitor: the handheld baby monitor. p.full = zoomed on the screen, p.talk highlights the TALK button, p.press, p.mode
SC.monitor=(u,d,p,t)=>{
  const mode=p.mode||'dusk', talk=p.talk, pr=p.press&&u>.4?1:0;
  const dev=`  <g filter="url(#shadow)"><rect x="58" y="168" width="424" height="486" rx="44" fill="url(#dev)" stroke="#6fb8a2" stroke-width="4"/></g>
  <rect x="446" y="140" width="14" height="40" rx="7" fill="#6fb8a2"/>
  <path d="M80 220 Q84 186 120 182 H300" stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>
  <rect x="82" y="192" width="376" height="286" rx="16" fill="#0a1a14"/>
  <g transform="translate(90,200)">${feed(t,{bear:p.bear||'shelf',u,focus:p.focus,count:p.count,eyes:p.eyes,dark:p.dark})}</g>
  ${Array.from({length:18},(_,i)=>`<circle cx="${112+(i%6)*24}" cy="${530+Math.floor(i/6)*24}" r="6" fill="#6fb8a2"/>`).join('')}
  ${[0,1,2,3,4].map(i=>{const on=(.5+.5*Math.sin(t*(p.loud?16:3)+i))>(i/5)+(p.loud?0:.35);return `<rect x="${112+i*26}" y="612" width="18" height="10" rx="4" fill="${on?(i>2?'#ff3b5c':'#3ccfa6'):'#b9dfd2'}"/>`}).join('')}
  <circle cx="372" cy="566" r="${56+(talk?Math.sin(t*8)*4:0)}" fill="#ff9cc4" opacity="${talk?.5:0}" filter="url(#blur)"/>
  <circle cx="372" cy="${566+pr*3}" r="46" fill="${pr?'#e8336d':'#ff7fae'}" stroke="#fff" stroke-width="5"/><text x="372" y="${574+pr*3}" text-anchor="middle" font-size="23" fill="#fff">TALK</text>
  ${[0,1,2].map(i=>`<ellipse cx="58" cy="${470+i*56}" rx="17" ry="25" fill="url(#skinM)"/>`).join('')}
  ${talk?`<g transform="translate(${pr?0:26},${pr?0:30})"><ellipse cx="424" cy="640" rx="36" ry="74" fill="url(#skinM)" transform="rotate(-30 424 640)"/><ellipse cx="395" cy="590" rx="15" ry="12" fill="#e6b890" opacity=".7" transform="rotate(-30 395 590)"/></g>`
    :p.full?'':`<ellipse cx="474" cy="600" rx="26" ry="50" fill="url(#skinM)" transform="rotate(-12 474 600)"/>`}`;
  const full=p.full?`translate(270,395) scale(1.44) translate(-270,-335)`:`translate(${Math.sin(t*1.3)*3},${Math.cos(t*1.1)*3})`;
  return `<g transform="translate(270,420) scale(1.5) translate(-270,-430)" filter="url(#blur)">${livingBg(t,mode==='dusk'?'pastel':mode)}</g>${wash(mode)}
  <ellipse cx="270" cy="380" rx="330" ry="330" fill="url(#glowG)" opacity=".3"/>
  <g transform="${full}">${dev}</g>
  ${motes(t,12,'#bfffe0')}`;
};
// switches: smart light switches flipping by themselves. p.to red|dark|pastel
SC.switches=(u,d,p,t)=>{
  const to=p.to||'red', n=clamp(Math.floor((u-.3)/.6)+1,0,3), on=to==='pastel';
  const k=u<.3?0:clamp(n/3+(((u-.3)%.6)<.1?-.15:0));
  const lamp=1-k;
  return `<rect width="540" height="960" fill="url(#wallP)"/>
  ${Array.from({length:9},(_,i)=>`<rect x="${i*64+10}" width="22" height="960" fill="#fff" opacity=".13"/>`).join('')}
  <rect y="760" width="540" height="16" fill="#fff"/><rect y="776" width="540" height="200" fill="url(#floorW)"/>
  <g filter="url(#blur3)"><rect x="30" y="250" width="12" height="60" fill="#d9c9b0"/><path d="M0 250 L16 190 H58 L74 250Z" fill="#fffbe6"/><ellipse cx="36" cy="250" rx="170" ry="210" fill="url(#glowW)" opacity="${(on?k:lamp)*.9}"/></g>
  <g filter="url(#blur3)" opacity=".9">${plant(486,720,1.5)}</g>
  <g filter="url(#shadow)"><rect x="120" y="270" width="300" height="300" rx="30" fill="#fff"/></g>
  <rect x="120" y="270" width="300" height="300" rx="30" fill="none" stroke="#eadfe6" stroke-width="4"/>
  <text x="270" y="312" text-anchor="middle" font-size="17" fill="#b0a4c0" style="font-weight:800">HOLLY · LIGHTS</text>
  ${[0,1,2].map(i=>{const fl=i<n, up=on?fl:!fl, tw=fl?clamp((u-.3-i*.6)*10):0, c=on?'#ffd66b':(to==='red'?'#ff2440':'#3a3352');
    return `<g transform="translate(${180+i*90},430)"><rect x="-30" y="-86" width="60" height="150" rx="14" fill="#f1e9f3" stroke="#d9cfe0" stroke-width="3"/>
    <rect x="-22" y="${up?-78:-10}" width="44" height="66" rx="10" fill="#fff" filter="url(#shadow)"/><rect x="-22" y="${up?-78:-10}" width="44" height="8" rx="4" fill="#fff"/>
    <circle cx="0" cy="88" r="${7+(fl?(1-tw)*6:0)}" fill="${fl?c:(on?'#3a3352':'#7df0d0')}" filter="url(#glow)"/></g>`}).join('')}
  ${wash(on?'dark':to,on?1-k:k)}
  ${on?'':[0,1,2].map(i=>i<n?`<circle cx="${180+i*90}" cy="518" r="9" fill="${to==='red'?'#ff4a64':'#3a3352'}" filter="url(#glow2)"/>`:'').join('')}
  ${!on&&to==='red'?`<rect width="540" height="960" fill="url(#beamR)" opacity="${k*.35}" style="mix-blend-mode:screen"/>`:''}
  ${motes(t,14,on?'#fff8d0':'#ffc0c8')}`;
};
// stairs: looking up the staircase, the step lights die one by one. p.mode
SC.stairs=(u,d,p,t)=>{
  const N=9, dead=Math.floor((u+(p.from||0))*2.6), bob=Math.sin(u*9)*5;
  let steps='', leds='';
  for(let i=0;i<N;i++){const k=i/N, y=900-i*58*(1-k*.25), w=500-i*36, h=58*(1-k*.25), x=270-w/2;
    steps+=`<rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="${i%2?'#f3e6ee':'#ead9e4'}"/><rect x="${x-6}" y="${y-h-8}" width="${w+12}" height="12" rx="4" fill="#fff"/><rect x="${x}" y="${y-h+4}" width="${w}" height="10" fill="#000" opacity=".1"/>`;
    const on=i>=dead;
    leds+=on?`<rect x="${x+10}" y="${y-h+5}" width="${w-20}" height="6" rx="3" fill="#b8ffe8" filter="url(#glow2)"/><rect x="${x}" y="${y-h+4}" width="${w}" height="${h}" fill="#7df0d0" opacity=".2"/>`:`<rect x="${x+10}" y="${y-h+5}" width="${w-20}" height="6" rx="3" fill="#2a0a14"/>`}
  return `<g transform="translate(0,${bob})"><rect y="-20" width="540" height="1000" fill="url(#wallP)"/>
  <path d="M0 -20 H110 L170 430 L20 980 H0Z" fill="#f3b9cc"/><path d="M540 -20 H430 L370 430 L520 980 H540Z" fill="#e9a9c0"/>
  <g filter="url(#shadow)"><rect x="196" y="200" width="148" height="240" rx="6" fill="url(#doorC)" stroke="#fff" stroke-width="8"/></g><circle cx="326" cy="330" r="7" fill="#d9b98a"/>
  <g transform="translate(270,262) rotate(-5)"><rect x="-40" y="-16" width="80" height="32" rx="10" fill="#ff9cc4"/><text y="9" text-anchor="middle" font-size="22" fill="#fff">ZOE</text></g>
  <rect x="150" y="438" width="240" height="16" fill="#fff"/>
  ${[0,1,2].map(i=>`<g filter="url(#shadow)" transform="translate(${58+i*30},${620-i*150}) scale(${1-i*.2}) skewY(-18)"><rect x="-26" y="-34" width="52" height="68" rx="5" fill="#fff"/><rect x="-19" y="-27" width="38" height="54" fill="${['#bfe9f5','#ffd66b','#a8ecd6'][i]}"/></g>`).join('')}
  ${steps}
  <path d="M514 900 L392 380" stroke="#fff" stroke-width="16" stroke-linecap="round"/>${[0,1,2,3,4].map(i=>`<path d="M${500-i*27} ${880-i*112} v${90-i*8}" stroke="#fff" stroke-width="8"/>`).join('')}
  </g>
  ${wash(p.mode||'red')}
  <g transform="translate(0,${bob})">${leds}
  <rect x="196" y="436" width="148" height="8" fill="#ff2b4a" filter="url(#glow2)" opacity="${.7+.3*Math.sin(t*7)}"/><path d="M196 444 H344 L400 560 H140Z" fill="url(#beamR)" opacity=".5" transform="rotate(180 270 502)"/></g>
  <path d="M-40 0 H200 L60 960 H-40Z" fill="#000" opacity=".35" filter="url(#blur)"/>
  ${motes(t,16,'#ffc0c8')}`;
};
// hallway with one door. o.name ZOE|MAX, o.glow colour under the door, o.open 0..1, o.feet, o.talk
function hallBg(t,o={}){
  const gl={red:'#ff2b4a',mint:'#7df0d0',blue:'#6fa0ff',warm:'#ffe2a0',pink:'#ffb0d0'}[o.glow||'mint'], op=o.open||0, name=o.name||'ZOE';
  const dw=200*(1-op*.62);
  const inside=o.glow==='blue'?`<rect x="170" y="216" width="200" height="424" fill="#16306e"/><circle cx="330" cy="330" r="150" fill="url(#glowB)" opacity=".8"/><rect x="250" y="520" width="120" height="120" rx="10" fill="#0c1c48"/><rect x="250" y="500" width="120" height="40" rx="14" fill="#3a62d6"/>`
    :`<rect x="170" y="216" width="200" height="424" fill="#fff3c8"/><circle cx="300" cy="400" r="210" fill="url(#glowW)"/><rect x="290" y="330" width="80" height="10" fill="#fff"/><rect x="280" y="560" width="90" height="80" rx="10" fill="#ffd3df"/>`;
  return `<rect width="540" height="660" fill="url(#wallP)"/>
  ${Array.from({length:9},(_,i)=>`<rect x="${i*64+10}" width="22" height="640" fill="#fff" opacity=".13"/>`).join('')}
  <rect y="628" width="540" height="14" fill="#fff"/><rect y="640" width="540" height="320" fill="url(#floorW)"/>
  <path d="M150 642 H390 L470 960 H70Z" fill="#a8ecd6"/><path d="M168 642 H372 L440 960 H100Z" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/>
  <g filter="url(#shadow)"><rect x="42" y="250" width="16" height="50" rx="6" fill="#d9c9b0"/><path d="M24 256 L34 206 H66 L76 256Z" fill="#fffbe6"/></g><ellipse cx="50" cy="250" rx="110" ry="140" fill="url(#glowW)" opacity=".7"/>
  <g filter="url(#shadow)"><rect x="430" y="520" width="110" height="14" rx="5" fill="#fff"/><rect x="444" y="534" width="10" height="106" fill="#f1e4cf"/>${plant(486,470,.62)}</g>
  <g filter="url(#shadow)"><rect x="440" y="250" width="74" height="92" rx="6" fill="#fff"/><rect x="448" y="258" width="58" height="76" fill="#ffd66b"/><circle cx="477" cy="290" r="14" fill="#ff9cc4"/></g>
  <rect x="158" y="204" width="224" height="440" rx="6" fill="#fff"/>
  ${op>0?inside:''}
  <g filter="url(#shadow)"><rect x="170" y="216" width="${dw}" height="424" fill="url(#doorC)"/></g>
  <rect x="${170+dw*.12}" y="246" width="${dw*.76}" height="150" rx="6" fill="none" stroke="#dccab0" stroke-width="5"/><rect x="${170+dw*.12}" y="426" width="${dw*.76}" height="180" rx="6" fill="none" stroke="#dccab0" stroke-width="5"/>
  <g transform="translate(${170+dw*.5},316) scale(${1-op*.62},1) rotate(-5)" filter="url(#shadow)"><rect x="-56" y="-24" width="112" height="48" rx="14" fill="${name==='ZOE'?'#ff9cc4':'#6c9bff'}"/><text y="12" text-anchor="middle" font-size="30" fill="#fff">${name}</text><path d="M44 -34 l5 10 11 2 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -2Z" fill="#ffd66b"/></g>
  <g transform="translate(${170+dw*.86},440) scale(${1-op*.5},1)"><rect x="-15" y="-40" width="30" height="76" rx="8" fill="url(#glass)" stroke="#5a5080" stroke-width="2"/><circle cx="0" cy="-24" r="5" fill="${op>0?'#59ffb0':'#ff3b5c'}" filter="url(#glow)"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${-6+(i%2)*12}" cy="${-6+Math.floor(i/2)*11}" r="3" fill="#8a80b0"/>`).join('')}<rect x="-24" y="42" width="34" height="9" rx="4" fill="url(#metal)"/></g>
  ${op>0?`<path d="M${170+dw} 216 H370 L600 960 H${dw+60}Z" fill="${gl}" opacity=".3"/>`:`<rect x="172" y="636" width="196" height="8" fill="${gl}"/>`}`;
}
const hallLight=(t,o={})=>{const gl={red:'#ff2b4a',mint:'#7df0d0',blue:'#6fa0ff',warm:'#ffe2a0',pink:'#ffb0d0'}[o.glow||'mint'], pu=o.talk?.6+.4*Math.abs(Math.sin(t*10)):.75+.25*Math.sin(t*3);
  return (o.open?`<path d="M246 216 H370 L640 960 H200Z" fill="${gl}" opacity=".35" style="mix-blend-mode:screen"/><rect x="246" y="216" width="124" height="424" fill="${gl}" opacity=".5" filter="url(#blur)"/>`
   :`<rect x="172" y="634" width="196" height="9" fill="${gl}" opacity="${pu}" filter="url(#glow2)"/><path d="M172 642 H368 L450 860 H90Z" fill="${gl}" opacity="${.28*pu}" filter="url(#blur)"/>
   ${o.feet?`<g opacity="${clamp(o.feet)}"><ellipse cx="238" cy="642" rx="20" ry="9" fill="#12040a"/><ellipse cx="300" cy="642" rx="20" ry="9" fill="#12040a"/><path d="M214 646 H262 L250 760 H170Z M276 646 H324 L340 760 H262Z" fill="#000" opacity=".4" filter="url(#blur3)"/></g>`:''}
   ${o.talk?[1,2,3].map(i=>{const a=((t*1.4+i/3)%1);return `<path d="M${270-40-a*90} 640 Q270 ${640-50-a*110} ${270+40+a*90} 640" fill="none" stroke="${gl}" stroke-width="4" opacity="${(1-a)*.6}"/>`}).join(''):''}`)};
// door: Zoe's (or Max's) door at the end of the hallway. p.name, p.glow, p.open, p.feet, p.talk, p.mode, p.max (boy in the foreground)
SC.door=(u,d,p,t)=>{
  const mode=p.mode||'red', o={name:p.name,glow:p.glow||'red',open:p.open?ease(u/.9):0,feet:p.feet?(u-.3)*2:0,talk:p.talk};
  return `<g transform="translate(0,-56)"><rect y="900" width="540" height="140" fill="#a87a55"/>${hallBg(t,o)}${wash(mode,.96)}${hallLight(t,o)}
  ${mode==='pastel'?'':`<ellipse cx="50" cy="250" rx="150" ry="190" fill="url(#glowB)" opacity=".4"/><path d="M24 256 L-60 700 H200 L76 256Z" fill="url(#beamB)" opacity=".3"/>`}
  ${mode==='pastel'?'':`<ellipse cx="270" cy="400" rx="170" ry="260" fill="url(#glow${mode==='blue'?'B':'P'})" opacity=".1" style="mix-blend-mode:screen"/>`}</g>
  ${p.max?`<g filter="url(#blur3)"><g transform="translate(120,960) scale(1.5)"><path d="M-130 200 V60 C-130 0 -100 -20 -58 -38 L58 -38 C100 -20 130 0 130 60 V200Z" fill="#0d0a1c"/><ellipse cx="0" cy="-110" rx="80" ry="88" fill="#0d0a1c"/><path d="M60 -160 Q84 -120 78 -70" stroke="${{red:'#ff5a70',blue:'#8fbaff',mint:'#7df0d0',warm:'#ffe2a0'}[p.glow||'red']||'#ff5a70'}" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/></g></g>`:''}
  ${motes(t,14,'#ffd0d8')}`;
};
// doorstep: the box. p.stage day|open|night (doorbell camera, addressed to Max, eyes inside)
SC.doorstep=(u,d,p,t)=>{
  const st=p.stage||'day', night=st==='night', open=st==='open'?ease((u-.3)/.6):night?ease((u-1.1)/.8)*.55:0;
  const box=`<g filter="url(#shadow)"><rect x="170" y="470" width="200" height="150" rx="6" fill="url(#card)"/></g><rect x="300" y="470" width="70" height="150" fill="#000" opacity=".12"/>
  <rect x="170" y="470" width="200" height="${22*open+4}" fill="#1a0c06"/>
  ${st==='open'?`<g transform="translate(270,${470-open*46})"><g transform="scale(.56)">${bear(0,0,1,{})}</g></g><rect x="170" y="474" width="200" height="146" rx="4" fill="url(#card)"/><rect x="300" y="474" width="70" height="146" fill="#000" opacity=".12"/>`:''}
  <path d="M170 470 L${170-40*open} ${470-70*open-2} L${270-30*open} ${470-76*open} L270 470Z" fill="#c9965c"/><path d="M370 470 L${370+40*open} ${470-70*open-2} L${270+30*open} ${470-76*open} L270 470Z" fill="#b98448"/>
  ${open<.05?`<rect x="254" y="462" width="32" height="70" fill="#f4e4c0" opacity=".8"/>`:''}
  ${night?`<g transform="translate(270,560) rotate(-3)"><rect x="-70" y="-28" width="140" height="56" rx="5" fill="#fff"/><text y="-4" text-anchor="middle" font-size="15" fill="#6a6a7a" style="font-weight:800">DELIVER TO:</text><text y="21" text-anchor="middle" font-size="26" fill="#111">MAX</text></g>`
    :`<path d="M196 560 h60 M196 578 h36" stroke="#8a5a30" stroke-width="5" opacity=".0"/><text x="270" y="574" text-anchor="middle" font-size="40" fill="#8a5a30" opacity=".8">?</text>`}`;
  const eyes=night&&u>1.5?`<g opacity="${clamp((u-1.5)*2)}">${[-1,1].map(k=>`<circle cx="${270+k*22}" cy="474" r="9" fill="#ff3b3b" filter="url(#glow2)"/><circle cx="${270+k*22}" cy="474" r="4.5" fill="#fff"/>`).join('')}</g>`:'';
  return `<rect width="540" height="960" fill="url(#wallP)"/>
  ${Array.from({length:16},(_,i)=>`<rect y="${i*44}" width="540" height="3" fill="#fff" opacity=".35"/>`).join('')}
  <rect x="120" y="150" width="300" height="490" rx="6" fill="#fff"/><rect x="136" y="166" width="268" height="474" fill="url(#doorM)"/>
  <rect x="160" y="196" width="220" height="150" rx="8" fill="none" stroke="#2f8a72" stroke-width="6" opacity=".6"/><circle cx="270" cy="270" r="44" fill="#d9fbef" stroke="#fff" stroke-width="7"/><path d="M270 226 V314 M226 270 H314" stroke="#fff" stroke-width="5"/>
  <rect x="368" y="390" width="22" height="60" rx="8" fill="url(#glass)"/><circle cx="379" cy="402" r="4" fill="#7df0d0"/>
  <g filter="url(#shadow)"><rect x="440" y="330" width="40" height="64" rx="12" fill="url(#glass)"/></g><circle cx="460" cy="350" r="9" fill="#0a0814" stroke="#7df0d0" stroke-width="3"/><circle cx="460" cy="378" r="5" fill="#7df0d0" filter="url(#glow)"/>
  <g filter="url(#shadow)"><path d="M40 250 h60 l-8 40 h-44Z" fill="#fffbe6"/></g>${night?'':`<ellipse cx="70" cy="280" rx="100" ry="120" fill="url(#glowW)" opacity=".6"/>`}
  <rect y="640" width="540" height="320" fill="#e6d8cc"/><rect y="640" width="540" height="14" fill="#fff"/>
  <path d="M110 654 H430 L470 760 H70Z" fill="#7a6a8a"/><path d="M132 668 H408 L436 744 H104Z" fill="none" stroke="#ffd66b" stroke-width="5"/>
  ${night?'':`<path d="M540 60 L300 960 H-60 L340 0Z" fill="url(#beamW)" opacity=".5"/>`}
  ${plant(60,590,1.05)}${plant(482,596,.9,'#3fa57f')}
  ${box}
  ${night?wash('blue')+wash('dark',.25)+`<ellipse cx="270" cy="470" rx="${120*open*2}" ry="${50*open*2}" fill="url(#glowR)" opacity=".7"/>`+eyes+`<circle cx="460" cy="378" r="6" fill="#7df0d0" filter="url(#glow2)"/>`:''}
  ${night?`<rect width="540" height="960" fill="none" stroke="#000" stroke-width="120" opacity=".5" filter="url(#soft)"/>${Array.from({length:24},(_,i)=>`<rect y="${i*40+((t*30)%40)}" width="540" height="2" fill="#fff" opacity=".05"/>`).join('')}
   <circle cx="62" cy="186" r="8" fill="#ff2b2b" opacity="${Math.sin(t*7)>0?1:.2}"/><text x="80" y="195" font-size="22" fill="#fff">DOORBELL CAM</text>`:motes(t,16,'#fff8d0')}
  ${night?'':fgLeaves(t)}`;
};
// teaparty: this afternoon in Zoe's room. p.talk Zoe speaks, p.listen Holly Mini hears it
SC.teaparty=(u,d,p,t)=>{
  const hl=p.listen?clamp((u-.8)*3):0;
  return `${zoeBg(t,{day:true})}
  <path d="M40 196 H190 L330 960 H-80Z" fill="url(#beamW)" opacity=".55"/>
  ${shelfBears(t,3)}
  <g transform="translate(476,300)">${holly(0,0,.28,hl?'talk':'happy',t)}</g>
  ${hl?`<g transform="translate(462,236) scale(${pop(hl)})" filter="url(#shadow)"><rect x="-50" y="-17" width="100" height="34" rx="17" fill="#fff" stroke="#7df0d0" stroke-width="3"/><text y="7" text-anchor="middle" font-size="16" fill="#1c6a56">GUEST: OK</text></g>`:''}
  <clipPath id="zc"><rect x="0" y="0" width="540" height="648"/></clipPath><g clip-path="url(#zc)">${zoeFig(150,420,.7,p.talk?'talk':'happy',{t:u,wave:p.talk})}</g>
  <ellipse cx="150" cy="668" rx="120" ry="20" fill="#000" opacity=".15"/><ellipse cx="150" cy="646" rx="104" ry="30" fill="url(#pj)"/><ellipse cx="70" cy="656" rx="26" ry="15" fill="#c08552"/><ellipse cx="232" cy="656" rx="26" ry="15" fill="#c08552"/>
  ${bear(400,392,.66,{face:-.5,rot:-4,glow:p.hint?clamp((u-1.6)*2)*.8:0})}
  <g filter="url(#shadow)"><ellipse cx="275" cy="596" rx="130" ry="30" fill="#fff"/><rect x="262" y="600" width="26" height="110" fill="#f1e4f5"/><ellipse cx="275" cy="712" rx="70" ry="14" fill="#f1e4f5"/></g>
  <ellipse cx="275" cy="592" rx="118" ry="24" fill="#ffd3df"/>
  <g transform="translate(275,560)"><ellipse cx="0" cy="0" rx="30" ry="24" fill="#7df0d0"/><path d="M28 -6 q20 0 16 -20" stroke="#7df0d0" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-28 -4 q-18 -2 -14 18" stroke="#7df0d0" stroke-width="7" fill="none"/><ellipse cx="0" cy="-22" rx="14" ry="5" fill="#3ccfa6"/><circle cx="0" cy="-30" r="5" fill="#ff9cc4"/></g>
  ${[-1,1].map(k=>`<g transform="translate(${275+k*72},582)"><path d="M-14 -12 H14 L10 8 H-10Z" fill="#fff" stroke="#ff9cc4" stroke-width="3"/><ellipse cx="0" cy="10" rx="20" ry="5" fill="#fff" stroke="#ff9cc4" stroke-width="2"/><path d="M${k*-4} -16 q${Math.sin(t*3+k)*5} -10 0 -22" stroke="#fff" stroke-width="3" fill="none" opacity=".8" stroke-linecap="round"/></g>`).join('')}
  ${motes(t,18,'#fff8d0')}${fgLeaves(t)}`;
};
// zoeroom: Zoe's room for real. p.stage wake|bye|tucked|dark, p.blind
SC.zoeroom=(u,d,p,t)=>{
  const st=p.stage||'wake', tuck=st==='tucked', fade=st==='bye'?1-ease((u-(p.at||.8))/.8):1;
  const mode=tuck?'blue':st==='dark'?'dark':'pastel';
  const bx=404, by=384;
  return `${zoeBg(t,{blind:tuck?0:ease(u/1.2)})}
  ${tuck?'':`<ellipse cx="270" cy="200" rx="360" ry="260" fill="url(#glowW)" opacity="${.75}"/>`}
  ${shelfBears(t,3)}
  <g filter="url(#shadow)"><rect x="226" y="480" width="40" height="46" rx="6" fill="#fff"/></g><path d="M246 440 l9 18 20 3 -14 14 3 20 -18 -10 -18 10 3 -20 -14 -14 20 -3Z" fill="#fff6c0" filter="url(#glow)"/><circle cx="246" cy="466" r="70" fill="url(#glowW)" opacity=".5"/>
  ${tuck?bed(t,{zoe:'asleep'}):`<clipPath id="zb"><rect x="0" y="0" width="540" height="600"/></clipPath><g clip-path="url(#zb)">${zoeFig(150,446,.7,st==='bye'?(u>.5?'talk':'sleepy'):'sleepy',{t:u,rub:st==='wake',wave:st==='bye'&&u>.5})}</g>${bed(t,{})}`}
  ${tuck?'':bear(bx,by,.62,{glow:fade,grin:fade,rot:st==='bye'?(1-fade)*12:Math.sin(t*2)*2})}
  ${wash(mode)}
  ${tuck?`<circle cx="246" cy="466" r="110" fill="url(#glowW)" opacity=".5"/><path d="M40 196 H190 L420 960 H-40Z" fill="url(#beamB)" opacity=".4" style="mix-blend-mode:screen"/>`:''}
  ${!tuck&&fade>0?`<circle cx="${bx}" cy="${by-8}" r="120" fill="url(#glowR)" opacity="${.3*fade}"/>`:''}
  ${p.kneel?`<g filter="url(#blur3)"><g transform="translate(96,930) scale(1.35)"><path d="M-130 200 V60 C-130 0 -100 -20 -58 -38 L58 -38 C100 -20 130 0 130 60 V200Z" fill="#3a2a5a"/><ellipse cx="0" cy="-110" rx="80" ry="88" fill="#2a1810"/><path d="M60 -160 Q84 -120 78 -70" stroke="#fff0c8" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/></g></g>`:''}
  ${motes(t,16,tuck?'#cfe0ff':'#fff8d0')}`;
};
// bearclose: the bear, big. p.glow, p.grin, p.mode, p.off (just a toy), p.talk
SC.bearclose=(u,d,p,t)=>{
  const off=p.off, g=off?0:(p.fadeIn?clamp((u-.4)*2):1), mode=p.mode||(off?'pastel':'red');
  const tilt=off?8:Math.sin(t*1.4)*4-6;
  return `<g transform="translate(270,420) scale(1.6) translate(-300,-380)" filter="url(#blur)">${zoeBg(t,{})}</g>${wash(mode)}
  ${off?`<ellipse cx="270" cy="300" rx="360" ry="300" fill="url(#glowW)" opacity=".5"/>`:`<ellipse cx="270" cy="380" rx="330" ry="330" fill="url(#glowR)" opacity="${.45+.1*Math.sin(t*5)}"/>`}
  <g transform="${off?'':shake(u,p.talk?1.5:.6)}">${bear(270,352,1.42,{glow:g,grin:off?0:(p.grin===undefined?1:p.grin)*g,rot:tilt})}</g>
  ${off?'':`<path d="M0 960 H540 V700 Q270 620 0 700Z" fill="#000" opacity=".35" filter="url(#blur)"/>`}
  ${motes(t,16,off?'#fff8d0':'#ffb0b8')}`;
};
// bedroom: Max in bed, Holly Mini on the nightstand. p.stage night|notify, p.mood
SC.bedroom=(u,d,p,t)=>{
  const note=p.stage==='notify'?pop((u-.3)*3):0;
  return `<rect width="540" height="660" fill="url(#wallM)"/>
  ${win(330,190,170,220,t,{fw:8})}
  <g filter="url(#shadow)"><rect x="46" y="200" width="120" height="150" rx="6" fill="#fff"/><rect x="56" y="210" width="100" height="130" fill="#1d2450"/><path d="M106 232 q22 30 0 76 q-22 -46 0 -76Z" fill="#fff"/><circle cx="106" cy="268" r="8" fill="#6c9bff"/><path d="M96 308 l10 22 10 -22Z" fill="#ffb020"/><path d="M90 290 l-12 16 14 -4Z M122 290 l12 16 -14 -4Z" fill="#ff5a70"/></g>
  <rect y="628" width="540" height="14" fill="#fff"/><rect y="640" width="540" height="320" fill="url(#floorW)"/>
  ${wash('blue')}
  <path d="M330 190 H500 L330 960 H-40Z" fill="url(#beamB)" opacity=".4" filter="url(#blur)" style="mix-blend-mode:screen"/>
  <g filter="url(#tintblue)">
  <g filter="url(#shadow)"><rect x="20" y="380" width="330" height="270" rx="26" fill="#6c9bff"/></g><rect x="36" y="396" width="298" height="238" rx="18" fill="none" stroke="#fff" stroke-width="4" opacity=".4"/>
  <ellipse cx="190" cy="560" rx="130" ry="44" fill="#fff"/>
  ${maxFig(190,452,.66,p.ex||'sleepy',{t:u,blink:blink(t),look:6,lookY:p.stage==='notify'?4:0,rim:'#9fc0ff'})}
  <g filter="url(#shadow)"><path d="M-20 640 Q60 600 190 ${616+Math.sin(t*1.6)*2} Q330 600 380 640 V980 H-20Z" fill="#ffd66b"/></g><path d="M-20 640 Q60 600 190 ${616+Math.sin(t*1.6)*2} Q330 600 380 640" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"/>
  ${[[60,700],[150,740],[250,690],[320,760],[90,800],[230,820]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="10" fill="#fff" opacity=".6"/>`).join('')}
  <g filter="url(#shadow)"><rect x="388" y="520" width="152" height="18" rx="6" fill="#fff"/><rect x="398" y="538" width="142" height="130" fill="#f1e4cf"/><rect x="412" y="556" width="114" height="40" rx="6" fill="#e2d0b4"/><circle cx="469" cy="576" r="6" fill="#fff"/></g>
  <g transform="translate(450,470)">${holly(0,0,.42,'off',t)}</g>
  <g transform="translate(508,508) rotate(-12)"><rect x="-17" y="-6" width="34" height="14" rx="4" fill="#15112a"/></g>
  </g>
  <g transform="translate(450,470)">${holly(0,0,.42,p.mood||'sleep',t)}</g>
  ${note?`<rect x="488" y="496" width="38" height="18" rx="4" fill="#cfe0ff" filter="url(#glow2)"/><circle cx="500" cy="480" r="130" fill="url(#glowB)" opacity=".45"/>
   <g transform="translate(270,250) scale(${note})" filter="url(#shadow)"><rect x="-190" y="-44" width="380" height="88" rx="24" fill="#fff"/><rect x="-170" y="-24" width="48" height="48" rx="12" fill="#e0b077"/><path d="M-170 -4 h48 M-146 -24 v48" stroke="#a26f3c" stroke-width="4"/><text x="-108" y="-6" font-size="17" fill="#6a6a8a" style="font-weight:800">HOLLY HOME · NOW</text><text x="-108" y="22" font-size="23" fill="#15112a">Package delivered</text></g>`:''}
  ${motes(t,16,'#cfe0ff')}`;
};

/* ================= art for choice panels (540 x 476; pills cover y>350, HUD / subtitle cover the top) ================= */
const panelBg=(c1,glow)=>`<rect width="540" height="476" fill="${c1}"/><ellipse cx="270" cy="230" rx="330" ry="250" fill="url(#${glow})" opacity=".5"/>`;
ART.plug=t=>`<rect width="540" height="476" fill="url(#wallP)"/>${Array.from({length:9},(_,i)=>`<rect x="${i*64+10}" width="22" height="476" fill="#fff" opacity=".13"/>`).join('')}
  <g filter="url(#shadow)"><rect x="300" y="160" width="130" height="170" rx="20" fill="#fff"/></g><rect x="300" y="160" width="130" height="170" rx="20" fill="none" stroke="#eadfe6" stroke-width="4"/>
  <circle cx="365" cy="245" r="46" fill="#f1e9f3"/><circle cx="347" cy="245" r="7" fill="#3a3352"/><circle cx="383" cy="245" r="7" fill="#3a3352"/>
  <g transform="translate(${-16+Math.sin(t*5)*5},0)"><path d="M-20 330 Q120 360 190 260 Q210 244 240 245" stroke="#3a3352" stroke-width="13" fill="none" stroke-linecap="round"/><g filter="url(#shadow)"><rect x="236" y="212" width="74" height="66" rx="16" fill="#4a4270"/></g><rect x="306" y="230" width="26" height="8" rx="3" fill="url(#metal)"/><rect x="306" y="252" width="26" height="8" rx="3" fill="url(#metal)"/></g>
  ${[0,1,2].map(i=>`<path d="M${338+i*4} ${196+i*40} l-18 10 l12 4 l-16 12" stroke="#ffd23c" stroke-width="5" fill="none" stroke-linecap="round" opacity="${rnd(Math.floor(t*10)+i)>.4?1:0}"/>`).join('')}
  ${holly(96,246,.62,'creepy',t)}`;
ART.phone=t=>`<g transform="translate(0,-128)">${SC.app(3,9,{view:'home',n:2},t)}</g>`;
ART.stairs=t=>`<g transform="translate(0,-400)">${SC.stairs(.9,9,{},t)}</g>`;
ART.monitor=t=>`<g transform="translate(0,-170)">${SC.monitor(3,9,{full:true,bear:'turn',eyes:true,focus:'shelf'},t)}</g>`;
ART.door=t=>`<g transform="translate(-27,-130) scale(1.1)">${SC.door(1,9,{glow:'red',feet:true},t)}</g><g transform="translate(96,250)" opacity="${.5+.5*Math.sin(t*9)}">${[0,60,120,180,240,300].map(a=>`<path d="M0 -30 V-52" stroke="#fff" stroke-width="7" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}</g>`;
ART.bearface=t=>`<g transform="translate(0,-190)">${SC.bearclose(1,9,{},t)}</g>`;
ART.talk=t=>`<rect width="540" height="476" fill="url(#dev)"/>${Array.from({length:40},(_,i)=>`<circle cx="${30+(i%10)*24}" cy="${60+Math.floor(i/10)*24}" r="6" fill="#6fb8a2" opacity=".7"/>`).join('')}
  ${[1,2,3].map(i=>{const a=((t*1.2+i/3)%1);return `<circle cx="300" cy="225" r="${110+a*110}" fill="none" stroke="#ff7fae" stroke-width="6" opacity="${(1-a)*.6}"/>`}).join('')}
  <g filter="url(#shadow)"><circle cx="300" cy="225" r="112" fill="#ff7fae" stroke="#fff" stroke-width="9"/></g><text x="300" y="246" text-anchor="middle" font-size="60" fill="#fff">TALK</text>
  <ellipse cx="480" cy="400" rx="70" ry="150" fill="url(#skinM)" transform="rotate(-38 480 400) translate(0,${Math.sin(t*4)*8})"/>`;
ART.fuse=t=>`${panelBg('#2a2450','glowB')}<g filter="url(#shadow)"><rect x="130" y="110" width="280" height="270" rx="16" fill="url(#metal)"/></g><rect x="150" y="130" width="240" height="230" rx="8" fill="#2a2a44"/>
  ${Array.from({length:8},(_,i)=>`<rect x="${166+(i%4)*56}" y="${150+Math.floor(i/4)*62}" width="40" height="48" rx="6" fill="#15112a"/><rect x="${174+(i%4)*56}" y="${156+Math.floor(i/4)*62}" width="24" height="18" rx="4" fill="#7df0d0"/>`).join('')}
  <g transform="translate(270,318) rotate(${-20+Math.sin(t*3)*14})"><rect x="-70" y="-14" width="140" height="28" rx="12" fill="#ff3b5c" stroke="#fff" stroke-width="4"/></g>
  <path d="M452 150 l-26 50 h22 l-14 50 l44 -64 h-24 l16 -36Z" fill="#ffd23c" stroke="#fff" stroke-width="4" stroke-linejoin="round" opacity="${.6+.4*Math.sin(t*9)}"/>`;
ART.smash=t=>`${panelBg('#3a0a18','glowR')}<g transform="${shake(t,2)}">${holly(270,236,1.05,'red',t)}</g>
  <path d="M250 150 l-30 40 l34 16 l-28 40 M300 170 l28 30 l-22 26" stroke="#0d0a1c" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  ${[0,72,144,216,288].map(a=>`<path d="M0 -150 l10 -34 l12 30Z" fill="#ffd23c" transform="translate(270,236) rotate(${a+20})" opacity="${.5+.5*Math.sin(t*10+a)}"/>`).join('')}`;
ART.settings=t=>`${panelBg('#1d2450','glowB')}<g filter="url(#shadow)"><rect x="150" y="60" width="240" height="420" rx="36" fill="#15112a" stroke="#4a4270" stroke-width="5"/></g><rect x="164" y="76" width="212" height="400" rx="24" fill="#f3f6ff"/>
  <g transform="translate(270,220) rotate(${t*40})">${Array.from({length:8},(_,i)=>`<rect x="-13" y="-76" width="26" height="34" rx="6" fill="#6c9bff" transform="rotate(${i*45})"/>`).join('')}<circle r="54" fill="#6c9bff"/><circle r="24" fill="#f3f6ff"/></g>
  <text x="270" y="336" text-anchor="middle" font-size="24" fill="#2c4fc0">SETTINGS</text>`;
ART.grab=t=>`<g transform="translate(0,-160)">${SC.bearclose(1,9,{},t)}</g>`;
ART.zoe=t=>`<rect width="540" height="476" fill="url(#wallL)"/><ellipse cx="270" cy="200" rx="330" ry="260" fill="url(#glowW)" opacity=".7"/>${zoeFig(270,210,1.15,'sleepy',{t,rub:true})}`;
ART.bed=t=>`<g transform="translate(0,-200)">${SC.bedroom(1,9,{},t)}</g>`;
ART.box=t=>`<g transform="translate(0,-300)">${SC.doorstep(3,9,{stage:'night'},t)}</g>`;

// own countdown card: the generic one is sized for m:ss, ours shows mm:ss
SC.timer=(u,d,p,t,L)=>{
  const tm=TL.meta.timer, txt=mmss(TL.timerAt(t));
  return `<rect width="540" height="960" fill="${THEME.dark}"/>${p.bg&&SC[p.bg]?`<g filter="url(#blur)" opacity=".4">${SC[p.bg](u,d,p.bgp||{},t,L)}</g>`:''}
  <ellipse cx="270" cy="470" rx="300" ry="200" fill="url(#glowR)" opacity="${.3+.1*Math.sin(t*6)}"/>
  <text x="270" y="372" text-anchor="middle" font-size="44" fill="#fff3f6">${esc(p.label||tm.label)}</text>
  <text x="270" y="530" text-anchor="middle" font-size="${(txt.length>4?138:180)*pop(u*2.5)}" fill="${THEME.hudTimer[2]}" filter="url(#glow)" style="font-family:'DejaVu Sans Mono',monospace">${txt}</text>`;
};
