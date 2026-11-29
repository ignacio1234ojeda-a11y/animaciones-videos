const fs=require('fs'),vm=require('vm');
const ctx={Math,console,window:{T:{},STYLE:{cel:1}},document:{}};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(process.argv[2],'utf8')+';this.L={guy,twinkle:typeof twinkle!=="undefined"?twinkle:null};',ctx);
const {guy}=ctx.L;
const INK='#1c1c1e',PUR='#4b2f9e',ACC='#ff5a5f',FONT='font-family="Poppins" font-weight="bold"';
const HOOD='#ff8a3d',JEANS='#2b3a67';
function phone(x,y,s,glow=1){return `<g transform="translate(${x} ${y}) scale(${s}) rotate(-8)"><rect x="-34" y="-58" width="68" height="116" rx="14" fill="#2b2b30" stroke="${INK}" stroke-width="7"/><rect x="-26" y="-46" width="52" height="88" rx="6" fill="#bfe9ff"/><rect x="-20" y="-38" width="40" height="8" rx="3" fill="#fff"/><rect x="-20" y="-24" width="32" height="6" rx="3" fill="#7fb8d8"/><rect x="-20" y="-12" width="38" height="6" rx="3" fill="#7fb8d8"/><rect x="-20" y="0" width="26" height="6" rx="3" fill="#7fb8d8"/></g>`;}
function phones(){return `<path d="M-62,-300 Q-70,-380 0,-388 Q70,-380 62,-300" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M-62,-300 Q-70,-380 0,-388 Q70,-380 62,-300" fill="none" stroke="#e8413a" stroke-width="7" stroke-linecap="round"/><rect x="-80" y="-318" width="28" height="48" rx="10" fill="#e8413a" stroke="${INK}" stroke-width="6"/><rect x="52" y="-318" width="28" height="48" rx="10" fill="#e8413a" stroke="${INK}" stroke-width="6"/>`;}
function host(x,y,sc,expr){return `<g transform="translate(${x} ${y}) scale(${sc})">${guy({expr,body:HOOD,legs:JEANS,armR:[120,-236],bendR:-30,armL:[-70,-130],headWear:phones(),propFront:phone(134,-252,0.9),lookX:6,lookY:-2})}<path d="M-30,-212 Q0,-196 30,-212" fill="none" stroke="#c96a26" stroke-width="7" stroke-linecap="round"/></g>`;}
function star(x,y,r,col='#ffd23f'){let d='';for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?r*0.4:r;d+=(i?'L':'M')+(x+rr*Math.cos(a-Math.PI/2)).toFixed(1)+','+(y+rr*Math.sin(a-Math.PI/2)).toFixed(1);}return `<path d="${d}Z" fill="${col}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;}
function dot(x,y,r){return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff6c8"/>`;}
function bubble(x,y,w,h,txt,fs,col='#fff',tc=INK,flip=false,ang=0){const tx=flip?w*0.75:w*0.25;return `<g transform="translate(${x} ${y}) rotate(${ang})"><path d="M${-w/2+24},${-h/2} L${w/2-24},${-h/2} Q${w/2},${-h/2} ${w/2},${-h/2+24} L${w/2},${h/2-24} Q${w/2},${h/2} ${w/2-24},${h/2} L${-w/2+tx+30},${h/2} L${-w/2+tx+(flip?40:-10)},${h/2+34} L${-w/2+tx+10},${h/2} L${-w/2+24},${h/2} Q${-w/2},${h/2} ${-w/2},${h/2-24} L${-w/2},${-h/2+24} Q${-w/2},${-h/2} ${-w/2+24},${-h/2} Z" fill="${col}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><text x="0" y="${fs*0.36}" ${FONT} font-size="${fs}" text-anchor="middle" fill="${tc}">${txt}</text></g>`;}
function dots(x,y){return `<g transform="translate(${x} ${y})"><path d="M-70,-40 L50,-40 Q70,-40 70,-20 L70,20 Q70,40 50,40 L-20,40 L-50,66 L-46,40 L-50,40 Q-70,40 -70,20 L-70,-20 Q-70,-40 -50,-40 Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>${[-30,0,30].map(c=>`<circle cx="${c}" cy="0" r="10" fill="${PUR}"/>`).join('')}</g>`;}
function lamp(x,y){return `<g transform="translate(${x} ${y})"><circle cx="0" cy="-330" r="190" fill="#ffd27a" opacity="0.18"/><line x1="0" y1="0" x2="0" y2="-300" stroke="${INK}" stroke-width="12"/><path d="M-80,-300 L80,-300 L50,-420 L-50,-420 Z" fill="#ffd23f" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><ellipse cx="0" cy="0" rx="70" ry="16" fill="#3a2a6a" stroke="${INK}" stroke-width="7"/></g>`;}
function plant(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,-90 Q-80,-200 -120,-170 Q-60,-150 0,-90 M0,-90 Q60,-230 110,-200 Q60,-170 0,-90 M0,-90 Q-10,-260 30,-280 Q30,-200 0,-90" fill="#5fbf6a" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-60,-90 L60,-90 L45,0 L-45,0 Z" fill="${ACC}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/></g>`;}
function windowNight(x,y,w,h){let s=`<g transform="translate(${x} ${y})"><rect x="0" y="0" width="${w}" height="${h}" rx="14" fill="#1b1442" stroke="${INK}" stroke-width="10"/>`;s+=`<circle cx="${w*0.68}" cy="${h*0.32}" r="${w*0.16}" fill="#fff1b8" stroke="${INK}" stroke-width="6"/><circle cx="${w*0.62}" cy="${h*0.28}" r="${w*0.16}" fill="#1b1442"/>`;s+=dot(w*0.2,h*0.2,5)+dot(w*0.35,h*0.55,4)+dot(w*0.15,h*0.75,5)+dot(w*0.85,h*0.7,4);s+=`<line x1="${w/2}" y1="0" x2="${w/2}" y2="${h}" stroke="${INK}" stroke-width="10"/><line x1="0" y1="${h/2}" x2="${w}" y2="${h/2}" stroke="${INK}" stroke-width="10"/>`;return s+`</g>`;}
function lights(y){let s=`<path d="M-20,${y} Q640,${y+90} 1280,${y} Q1920,${y+90} 2580,${y}" fill="none" stroke="${INK}" stroke-width="5"/>`;const cols=['#ffd23f','#ff5a5f','#7ee07a','#5fb8ec','#ffffff'];for(let i=0;i<28;i++){const x=-20+i*96,u=((x+20)%1300)/1300,yy=y+90*4*u*(1-u)*0.9;s+=`<ellipse cx="${x}" cy="${yy+16}" rx="10" ry="15" fill="${cols[i%5]}" stroke="${INK}" stroke-width="4"/><circle cx="${x}" cy="${yy+16}" r="22" fill="${cols[i%5]}" opacity="0.25"/>`;}return s;}
function couch(x,y,w){return `<g transform="translate(${x} ${y})"><rect x="0" y="-150" width="${w}" height="110" rx="34" fill="#6a4fd0" stroke="${INK}" stroke-width="9"/><rect x="-30" y="-90" width="${w+60}" height="90" rx="26" fill="#7d63e0" stroke="${INK}" stroke-width="9"/><rect x="-60" y="-140" width="80" height="140" rx="30" fill="#6a4fd0" stroke="${INK}" stroke-width="9"/><rect x="${w-20}" y="-140" width="80" height="140" rx="30" fill="#6a4fd0" stroke="${INK}" stroke-width="9"/></g>`;}

// ---------------- banner 2560x1440 (safe area 507..2053 x 508..931)
let b=`<svg xmlns="http://www.w3.org/2000/svg" width="2560" height="1440" viewBox="0 0 2560 1440"><defs><linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2580"/><stop offset="1" stop-color="#6b4fc8"/></linearGradient><filter id="soft"><feGaussianBlur stdDeviation="6"/></filter></defs><rect width="2560" height="1440" fill="url(#wall)"/>`;
for(let x=0;x<2560;x+=160)b+=`<rect x="${x}" y="0" width="80" height="1000" fill="#ffffff" opacity="0.035"/>`;
b+=lights(40);
b+=windowNight(140,300,300,380)+windowNight(2130,260,300,380);
b+=`<rect x="0" y="1000" width="2560" height="440" fill="#2a1d5c"/><rect x="0" y="990" width="2560" height="22" fill="#1f1548" stroke="${INK}" stroke-width="6"/>`;
b+=`<ellipse cx="1280" cy="1090" rx="900" ry="60" fill="#ff8a3d" opacity="0.35"/>`;
b+=lamp(2120,1000)+plant(395,1000,1.1)+couch(1150,1000,720);
b+=`<ellipse cx="700" cy="992" rx="120" ry="18" fill="#000" opacity="0.25"/>`+host(700,990,1.18,'surprised');
b+=bubble(560,470,190,96,'¿QUÉ?',46,'#fff',INK,false,-6)+dots(880,420)+bubble(960,600,130,90,'!?',60,ACC,'#fff',true,8);
// title
b+=`<g transform="rotate(-3 1500 650)"><rect x="1000" y="560" width="1040" height="180" rx="40" fill="#fff" stroke="${INK}" stroke-width="12"/>`;
b+=`<text x="1520" y="690" ${FONT} font-size="120" text-anchor="middle" fill="${INK}">Historias <tspan fill="${ACC}">Club</tspan></text></g>`;
b+=`<rect x="1140" y="772" width="760" height="92" rx="24" fill="#ffd23f" stroke="${INK}" stroke-width="9"/><text x="1520" y="834" ${FONT} font-size="48" text-anchor="middle" fill="${INK}">¡No vas a creer el final!</text>`;
b+=star(2010,570,44)+star(1090,830,30,'#fff')+bubble(2010,840,120,84,'?!',54,ACC,'#fff',false,-10);
b+=`</svg>`;
fs.writeFileSync('banner.svg',b);

// ---------------- avatar 800x800
let a=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800"><defs><clipPath id="c"><circle cx="400" cy="400" r="388"/></clipPath><filter id="soft"><feGaussianBlur stdDeviation="6"/></filter></defs>`;
a+=`<g clip-path="url(#c)"><rect width="800" height="800" fill="#6b4fc8"/><circle cx="400" cy="400" r="300" fill="#7d63e0"/>`;
a+=star(140,180,38,'#ffd23f')+star(680,620,28,'#fff')+bubble(610,200,180,110,'!?',72,ACC,'#fff',false,10);
a+=host(360,1180,2.3,'surprised');
a+=`</g><circle cx="400" cy="400" r="388" fill="none" stroke="${INK}" stroke-width="16"/></svg>`;
fs.writeFileSync('avatar.svg',a);
