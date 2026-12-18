/* seasons.js — Fasllar (qish, bahor, yoz, kuz) va qor/barg animatsiyasi. */
/* ---------- FASLLAR ---------- */
const SE={winter:'Qish',spring:'Bahor',summer:'Yoz',autumn:'Kuz'};
const NOTE={winter:'Qishki mavsum: yopiq zalda issiq o\'yinlar',spring:'Bahorgi mavsum boshlandi',summer:'Yozgi mavsum: kechki o\'yinlar salqinda',autumn:'Kuzgi mavsum: ligada qizg\'in kurash'};
const autoSe=()=>{const m=new Date().getMonth();return m==11||m<2?'winter':m<5?'spring':m<8?'summer':'autumn'};
let sePick='auto';try{sePick=localStorage.getItem('fms-season')||'auto'}catch(x){}
function bumps(y0,w,step,h,seedN){let d=`M0 ${y0+h}`,r=seedN;for(let x=0;x<=w;x+=step){r=(r*9301+49297)%233280;const hh=h*(.4+.6*r/233280);d+=` Q${x+step/2} ${y0-hh} ${x+step} ${y0+2}`}return d+` L${w} ${y0+h} Z`}
function stadium(se){
  const night=tv=='night',snow=se=='winter';
  const sky=night?{winter:['#06122a','#1e3d63'],spring:['#0b1a3a','#28406b'],summer:['#0a1840','#2b4a7c'],autumn:['#1d1533','#4a3360']}[se]:{winter:['#8fb3d6','#e6eef6'],spring:['#4f9fdc','#d6ecf7'],summer:['#1f7fd8','#a6d8f7'],autumn:['#d98b4e','#f4d3a1']}[se];
  const glow=night?1:.35;
  let g='';
  for(let i=0;i<10;i++){const x0=-200+i*200,x1=250+i*110;g+=`<path d="M${x0} 600 L${x0+200} 600 L${x1+110} 372 L${x1} 372Z" fill="${i%2?'#1c8f4f':'#22a059'}"/>`}
  const tower=x=>`<rect x="${x-4}" y="70" width="8" height="300" fill="#24302b"/><rect x="${x-46}" y="44" width="92" height="38" rx="4" fill="#3a4741"/><g fill="#fffbe0">${[0,1,2,3].map(i=>`<rect x="${x-40+i*21}" y="50" width="16" height="11" rx="2"/><rect x="${x-40+i*21}" y="65" width="16" height="11" rx="2"/>`).join('')}</g><circle cx="${x}" cy="64" r="260" fill="url(#l)" opacity="${glow}"/>${snow?`<path d="M${x-50} 46 Q${x-30} 32 ${x-8} 42 Q${x+20} 30 ${x+50} 45 L${x+50} 48 L${x-50} 48Z" fill="#fff"/>`:''}`;
  const sv=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><radialGradient id="l"><stop offset="0" stop-color="#fffbe6" stop-opacity=".9"/><stop offset=".2" stop-color="#fff3b0" stop-opacity=".4"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient><pattern id="c" width="16" height="13" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="3.2" fill="#d94c3a"/><circle cx="12" cy="10" r="3.2" fill="#eeeeee"/><circle cx="12" cy="3.5" r="2.8" fill="#ffd23f"/><circle cx="4" cy="10.5" r="2.8" fill="#2c6fb5"/></pattern></defs>
  <rect width="1600" height="600" fill="url(#k)"/>
  ${night?`<circle cx="1180" cy="90" r="28" fill="#f4f1e0" opacity=".9"/>${Array.from({length:40},(_,i)=>`<circle cx="${(i*397)%1600}" cy="${(i*173)%200}" r="${i%3?1:1.6}" fill="#fff" opacity=".7"/>`).join('')}`:`<circle cx="1180" cy="95" r="48" fill="#fff7c9"/><circle cx="1180" cy="95" r="80" fill="#fff7c9" opacity=".25"/>`}
  <path d="M-20 212 L1620 212 L1600 252 L0 252Z" fill="#2a3833"/>
  ${snow?`<path d="${bumps(212,1600,40,12,7)}" fill="#fff"/>`:''}
  <rect x="0" y="252" width="1600" height="108" fill="#18241f"/><rect x="0" y="258" width="1600" height="96" fill="url(#c)" opacity="${night?.7:.85}"/>
  ${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${i*200}" y="352" width="196" height="20" fill="${['#ffd23f','#ffffff','#d94c3a','#2c6fb5'][i%4]}"/>`).join('')}
  ${snow?`<path d="${bumps(350,1600,30,8,3)}" fill="#fff"/>`:''}
  ${g}
  <g fill="none" stroke="#fff" stroke-width="3" opacity=".9"><path d="M60 590 L300 380 L1300 380 L1540 590"/><path d="M800 380 L800 600"/><ellipse cx="800" cy="470" rx="150" ry="42"/></g>
  ${snow?`<path d="M-10 600 L250 372 L300 372 L40 600Z" fill="#fff" opacity=".92"/><path d="M1610 600 L1350 372 L1300 372 L1560 600Z" fill="#fff" opacity=".92"/>`:''}
  ${se=='autumn'?Array.from({length:60},(_,i)=>`<ellipse cx="${(i*263)%1600}" cy="${560+(i*37)%40}" rx="7" ry="3.5" fill="${['#d9622b','#e8a33a','#b8431f'][i%3]}" transform="rotate(${i*47%180} ${(i*263)%1600} ${560+(i*37)%40})"/>`).join(''):''}
  ${se=='spring'?Array.from({length:50},(_,i)=>`<circle cx="${(i*263)%1600}" cy="${565+(i*37)%35}" r="3.5" fill="${['#f7b6c8','#ffffff','#ffe066'][i%3]}"/>`).join(''):''}
  ${tower(170)}${tower(1430)}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(sv)}")`;
}
const cv=$('#fx'),cx=cv.getContext&&cv.getContext('2d');let parts=[],W=0,Hh=0,raf=0,cur='';
const CFG={winter:{n:90,r:[1.4,3.8],vy:[.5,1.4],c:['#ffffff']},autumn:{n:26,r:[6,10],vy:[.7,1.4],c:['#d9622b','#e8a33a','#b8431f','#c9792e']},spring:{n:34,r:[4,6.5],vy:[.5,1],c:['#f7b6c8','#fbd3df','#ffffff']},summer:{n:26,r:[1.4,2.8],vy:[-.45,-.15],c:['#ffe680']}};
const rnd=(a,b)=>a+Math.random()*(b-a);
function sizeFx(){const r=Math.min(devicePixelRatio||1,MOB?1.5:2);W=innerWidth;Hh=innerHeight;cv.width=W*r;cv.height=Hh*r;cx.setTransform(r,0,0,r,0,0)}
function mk(c,top){return {x:Math.random()*W,y:top?(c.vy[0]<0?Hh+10:-12):Math.random()*Hh,r:rnd(...c.r),vy:rnd(...c.vy),vx:rnd(-.3,.3),a:Math.random()*6.28,va:rnd(-.03,.03),c:c.c[Math.floor(Math.random()*c.c.length)]}}
let fLt=0;
function frame(t){
  if(MOB&&t&&t-fLt<32){raf=requestAnimationFrame(frame);return}fLt=t||0;
  const c=CFG[cur];cx.clearRect(0,0,W,Hh);
  for(const p of parts){p.x+=p.vx+Math.sin(p.a)*.6;p.y+=p.vy;p.a+=p.va;
    if(p.y>Hh+14||p.y<-14||p.x<-20||p.x>W+20)Object.assign(p,mk(c,true));
    cx.fillStyle=p.c;
    if(cur=='winter'){cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill();if(!MOB){cx.strokeStyle='rgba(70,110,150,.35)';cx.lineWidth=.8;cx.stroke()}}
    else if(cur=='summer'){cx.globalAlpha=.75;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill();cx.globalAlpha=1}
    else{cx.save();cx.translate(p.x,p.y);cx.rotate(p.a*2);cx.beginPath();cx.ellipse(0,0,p.r,p.r*(cur=='autumn'?.48:.62),0,0,6.283);cx.fill();if(cur=='autumn'){cx.strokeStyle='rgba(90,40,10,.5)';cx.lineWidth=1;cx.beginPath();cx.moveTo(-p.r,0);cx.lineTo(p.r,0);cx.stroke()}cx.restore()}
  }
  raf=requestAnimationFrame(frame);
}
const still=matchMedia('(prefers-reduced-motion: reduce)');
function startFx(){cancelAnimationFrame(raf);if(!cx)return;sizeFx();cx.clearRect(0,0,W,Hh);if(still.matches||document.hidden)return;const c=CFG[cur];const n=Math.round(c.n*Math.min(1,W/1200+.3)*(MOB?.6:1));parts=Array.from({length:n},()=>mk(c,false));frame()}
function applySeason(){
  cur=sePick=='auto'?autoSe():sePick;
  const root=document.documentElement;
  root.classList.remove(...Object.keys(SE).map(k=>'se-'+k));root.classList.add('se-'+cur);
  root.style.setProperty('--stad',stadium(cur));
  $('#snote').textContent=NOTE[cur];
  $('#sesw').innerHTML=[['auto','Avtomatik'],...Object.entries(SE)].map(([k,v])=>`<button type="button" data-se="${k}" class="${sePick==k?'on':''}">${v}</button>`).join('');
  startFx();
}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-se]');if(!b)return;sePick=b.dataset.se;try{localStorage.setItem('fms-season',sePick)}catch(x){}applySeason()});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(startFx,200)});
document.addEventListener('visibilitychange',startFx);
