/* players.js — Sevimli futbolchi va klub, fon rasmlari, logotiplar. */
/* ---------- FUTBOLCHI VA KLUB ---------- */
const PL=[
 {id:'cr7',s:'Cristiano Ronaldo',f:'Cristiano Ronaldo dos Santos Aveiro',n:'7',t:'CR7',c:['#c8102e','#046a38'],k:'Portugaliya'},
 {id:'messi',s:'Lionel Messi',f:'Lionel Andrés Messi Cuccittini',n:'10',t:'MESSI',c:['#4f8fc8','#9cc8ec'],k:'Argentina'},
 {id:'neymar',s:'Neymar Jr',f:'Neymar da Silva Santos Júnior',n:'10',t:'NEYMAR',c:['#009c3b','#e0c200'],k:'Braziliya'},
 {id:'mbappe',s:'Kylian Mbappé',f:'Kylian Mbappé Lottin',n:'10',t:'MBAPPÉ',c:['#002654','#ef4135'],k:'Fransiya'},
 {id:'haaland',s:'Erling Haaland',f:'Erling Braut Haaland',n:'9',t:'HAALAND',c:['#ba0c2f','#00205b'],k:'Norvegiya'},
 {id:'kdb',s:'Kevin De Bruyne',f:'Kevin De Bruyne',n:'7',t:'DE BRUYNE',c:['#1a1a1a','#ef3340'],k:'Belgiya'},
 {id:'salah',s:'Mohamed Salah',f:'Mohamed Salah Hamed Mahrous Ghaly',n:'10',t:'SALAH',c:['#ce1126','#1a1a1a'],k:'Misr'},
 {id:'modric',s:'Luka Modrić',f:'Luka Modrić',n:'10',t:'MODRIĆ',c:['#e30613','#1d3a8a'],k:'Xorvatiya'},
 {id:'vini',s:'Vinícius Júnior',f:'Vinícius José Paixão de Oliveira Júnior',n:'7',t:'VINI JR',c:['#d9b800','#009c3b'],k:'Braziliya'},
 {id:'bellingham',s:'Jude Bellingham',f:'Jude Victor William Bellingham',n:'10',t:'BELLINGHAM',c:['#1d2a5b','#cf081f'],k:'Angliya'},
 {id:'zidane',s:'Zinedine Zidane',f:'Zinedine Yazid Zidane',n:'10',t:'ZIDANE',c:['#002654','#ef4135'],k:'Fransiya'},
 {id:'r10',s:'Ronaldinho',f:'Ronaldo de Assis Moreira',n:'10',t:'R10',c:['#d9b800','#009c3b'],k:'Braziliya'},
 {id:'r9',s:'Ronaldo Nazário',f:'Ronaldo Luís Nazário de Lima',n:'9',t:'R9',c:['#009c3b','#d9b800'],k:'Braziliya'},
 {id:'shomurodov',s:'Eldor Shomurodov',f:'Eldor Shomurodov',n:'',t:'SHOMURODOV',c:['#0099b5','#1eb53a'],k:"O'zbekiston"}
];
const P_=(n,r,x,y)=>({n,r,x,y});
const CL=[
 {id:'rm',s:'Real Madrid',era:'2016/17',fm:'4-3-1-2',src:'FIFA 17',c:['#ffffff','#febe10'],tx:'#1b2a4a',xi:[P_('Navas',85,6,50),P_('Carvajal',84,24,84),P_('Varane',84,20,62),P_('Ramos',89,20,38),P_('Marcelo',86,24,16),P_('Modrić',89,44,70),P_('Casemiro',82,38,50),P_('Kroos',88,44,30),P_('Isco',84,62,50),P_('Ronaldo',94,80,32),P_('Benzema',87,80,68)]},
 {id:'barca',s:'Barcelona',era:'2014/15',fm:'4-3-3',src:'FIFA 15',c:['#a50044','#004d98'],tx:'#fff',xi:[P_('ter Stegen',82,6,50),P_('Dani Alves',83,24,84),P_('Piqué',84,20,62),P_('Mascherano',83,20,38),P_('Jordi Alba',81,24,16),P_('Rakitić',83,46,72),P_('Busquets',85,38,50),P_('Iniesta',89,46,28),P_('Messi',93,76,84),P_('Suárez',89,82,50),P_('Neymar',86,76,16)]},
 {id:'bayern',s:'Bayern München',era:'2012/13',fm:'4-2-3-1',src:'FIFA 13',c:['#dc052d','#ffffff'],tx:'#fff',xi:[P_('Neuer',86,6,50),P_('Lahm',87,24,84),P_('Boateng',79,20,62),P_('Dante',84,20,38),P_('Alaba',79,24,16),P_('J. Martínez',83,38,64),P_('Schweinsteiger',87,38,36),P_('Robben',87,62,84),P_('Müller',84,62,50),P_('Ribéry',90,62,16),P_('Mandžukić',83,82,50)]},
 {id:'lfc',s:'Liverpool',era:'2018/19',fm:'4-3-3',src:'FIFA 19',c:['#c8102e','#f6eb61'],tx:'#fff',xi:[P_('Alisson',87,6,50),P_('Alexander-Arnold',80,24,84),P_('Matip',81,20,62),P_('van Dijk',89,20,38),P_('Robertson',83,24,16),P_('Henderson',82,46,72),P_('Fabinho',85,38,50),P_('Wijnaldum',83,46,28),P_('Salah',89,76,84),P_('Firmino',86,82,50),P_('Mané',87,76,16)]},
 {id:'city',s:'Manchester City',era:'2022/23',fm:'3-2-4-1',src:'FIFA 23',c:['#6cabdd','#1c2c5b'],tx:'#0d1a3a',xi:[P_('Ederson',88,6,50),P_('Akanji',82,20,78),P_('Rúben Dias',88,18,50),P_('Aké',80,20,22),P_('Stones',83,38,64),P_('Rodri',87,38,36),P_('Bernardo',88,62,86),P_('De Bruyne',91,62,62),P_('Gündoğan',85,62,38),P_('Grealish',84,62,14),P_('Haaland',90,82,50)]}
];
const norm=t=>String(t).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
let star=null,club=null,pq='',boardDefault='',PH={},DEFSTAR=null,PHC=false;
/* telefon tez ochilishi uchun: oxirgi yuklangan rasmlar shu qurilmada saqlanadi */
if(typeof FIREBASE_CONFIG!='undefined'&&FIREBASE_CONFIG.projectId&&!(window.claude&&window.claude.use)){try{const c=JSON.parse(localStorage.getItem('fms-phc')||'null');if(c&&c.p){PH=c.p;DEFSTAR=c.d||null;PHC=true}}catch(x){}}
const phCache=()=>{try{localStorage.setItem('fms-phc',JSON.stringify({d:DEFSTAR,p:PH}))}catch(x){try{const k=bgStar();localStorage.setItem('fms-phc',JSON.stringify({d:DEFSTAR,p:k&&PH[k]?{[k]:PH[k]}:{}}))}catch(y){}}};
try{star=localStorage.getItem('fms-star');club=localStorage.getItem('fms-club')}catch(x){}
const canUp=()=>MODE=='local'||OWNER;
const effStar=()=>star||DEFSTAR;
const bgStar=()=>{const s1=star||DEFSTAR;if(!s1||!phGet(s1)){if(DEFSTAR&&phGet(DEFSTAR))return DEFSTAR;if(MODE!='local'){const any=PL.find(x=>phGet(x.id));if(any)return any.id}}return s1};
const phGet=id=>{if(!id)return null;if(MODE=='local'&&!PHC){try{return localStorage.getItem('fms-ph-'+id)}catch(x){return null}}return PH[id]||null};
const ls=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(x){return false}return true};
const SIL='<svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true"><circle cx="20" cy="14" r="7" fill="#fff"/><path d="M6 36c1-8 7-12 14-12s13 4 14 12z" fill="#fff"/></svg>';
const SHD=(a,b)=>`<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true"><path d="M20 4l13 5v10c0 9-6 14-13 17C13 33 7 28 7 19V9z" fill="${a}" stroke="${b}" stroke-width="3"/><path d="M20 8v24" stroke="${b}" stroke-width="3"/></svg>`;
function applyStar(){
  const p=PL.find(x=>x.id==bgStar()),bg=$('#starbg'),root=document.documentElement,photo=p?phGet(p.id):null;
  root.classList.toggle('has-star',!!(p||photo));
  $('#orb1').style.background=p?`linear-gradient(135deg,${p.c[0]},${p.c[1]})`:'rgba(255,255,255,.15)';
  $('#orb1').innerHTML=p?e(p.n||p.t.slice(0,3)):SIL;
  if(!p&&!photo){bg.innerHTML='';bg.style.backgroundImage='';return}
  const c=p?p.c:['#0d5a34','#0a4729'];
  const big=p?(p.n||''):'',t=p?p.t:'',w=Math.min(t.length*150,1500);
  bg.style.backgroundImage=photo?`linear-gradient(rgba(0,0,0,.15),rgba(0,0,0,.45)),url("${photo}")`:'';
  bg.innerHTML=`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${photo?'':`<defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><pattern id="sh" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="18" height="44" fill="#fff" opacity=".07"/></pattern><radialGradient id="sl" cx=".75" cy=".25" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="900" fill="url(#sg)"/><rect width="1600" height="900" fill="url(#sh)"/><rect width="1600" height="900" fill="url(#sl)"/><rect width="1600" height="900" fill="#000" opacity=".3"/>`}
  <text x="1580" y="860" text-anchor="end" font-family="'Barlow Condensed',Impact,sans-serif" font-weight="800" font-size="820" fill="#fff" opacity=".16">${e(big)}</text>
  <defs><radialGradient id="au" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="${c[1]}" stop-opacity=".45"/><stop offset=".7" stop-color="${c[0]}" stop-opacity=".18"/><stop offset="1" stop-color="${c[0]}" stop-opacity="0"/></radialGradient></defs>
  <g class="aura">${Array.from({length:14},(_,i)=>{const a=i/14*Math.PI*2,x2=1150+Math.cos(a)*900,y2=400+Math.sin(a)*900,a2=a+.09,x3=1150+Math.cos(a2)*900,y3=400+Math.sin(a2)*900;return `<path d="M1150 400L${x2.toFixed(0)} ${y2.toFixed(0)}L${x3.toFixed(0)} ${y3.toFixed(0)}Z" fill="#fff" opacity="${photo?.05:.07}"/>`}).join('')}<ellipse cx="1150" cy="400" rx="520" ry="460" fill="url(#au)"/>${[170,260,350].map((r,i)=>`<circle cx="1150" cy="400" r="${r}" fill="none" stroke="${i%2?c[1]:'#fff'}" stroke-width="2" opacity=".28" stroke-dasharray="${8+i*6} ${10+i*4}"/>`).join('')}</g>
  ${t?`<text x="40" y="800" font-family="'Barlow Condensed',Impact,sans-serif" font-weight="800" font-size="250" fill="none" stroke="#fff" stroke-width="3" opacity=".3" ${t.length>6?`textLength="${w}" lengthAdjust="spacingAndGlyphs"`:''}>${e(t)}</text>`:''}
  ${p?`<text x="44" y="870" font-family="Barlow,sans-serif" font-weight="600" font-size="34" fill="#fff" opacity=".55">${e(p.f)}</text>`:''}</svg>`;
}
function boardSVG(c){
  const X=x=>20+x*5.6,Y=y=>20+y*3.4;
  return `<svg viewBox="0 0 600 380" role="img" aria-label="${e(c.s)} ${e(c.era)} tarkibi, ${e(c.fm)} sxemasi">
  <rect width="600" height="380" rx="20" fill="#16924f"/><g fill="#14864a">${[20,160,300,440].map(x=>`<rect x="${x}" y="20" width="70" height="340"/>`).join('')}</g>
  <g fill="none" stroke="#fff" stroke-width="3" opacity=".9"><rect x="20" y="20" width="560" height="340"/><line x1="300" y1="20" x2="300" y2="360"/><circle cx="300" cy="190" r="52"/><path d="M20 105a85 85 0 0 1 0 170M580 105a85 85 0 0 0 0 170"/></g>
  <g fill="#fff"><circle cx="300" cy="190" r="4"/><rect x="6" y="155" width="14" height="70" rx="3" opacity=".9"/><rect x="580" y="155" width="14" height="70" rx="3" opacity=".9"/></g>
  ${c.xi.map((p,i)=>{const x=X(p.x),y=Y(p.y),ph=ppGet(c.id,i);return `<g data-pp="${i}" role="button" tabindex="0" aria-label="${e(p.n)}: rasm qo'shish">${ph?`<clipPath id="cp${i}"><circle cx="${x}" cy="${y}" r="21"/></clipPath><circle cx="${x}" cy="${y}" r="21" fill="${c.c[0]}"/><image href="${ph}" x="${x-21}" y="${y-21}" width="42" height="42" clip-path="url(#cp${i})" preserveAspectRatio="xMidYMid slice"/><circle class="ring" cx="${x}" cy="${y}" r="21" fill="none" stroke="${c.c[1]}" stroke-width="3.5"/><circle cx="${x+18}" cy="${y-17}" r="11" fill="#ffd23f" stroke="#16200f" stroke-width="1.5"/><text x="${x+18}" y="${y-12.5}" text-anchor="middle" font-family="'Barlow Condensed',sans-serif" font-weight="800" font-size="13" fill="#16200f">${p.r}</text>`:`<circle class="ring" cx="${x}" cy="${y}" r="19" fill="${c.c[0]}" stroke="${c.c[1]}" stroke-width="3.5"/><text x="${x}" y="${y+5.5}" text-anchor="middle" font-family="'Barlow Condensed',sans-serif" font-weight="800" font-size="17" fill="${c.tx}">${p.r}</text>`}<text x="${X(p.x)}" y="${Y(p.y)+37}" text-anchor="middle" font-family="Barlow,sans-serif" font-weight="700" font-size="12.5" fill="#fff" stroke="rgba(0,0,0,.65)" stroke-width="3" paint-order="stroke">${e(p.n)}</text></g>`}).join('')}</svg>`;
}
const LOGO_SVG=document.querySelector('.logo svg')?.outerHTML||'';
function applyLogo(){const a=document.querySelector('.logo');if(!a)return;const L=phGet('site');const cur=a.firstElementChild;const html=L?`<img src="${L}" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;border-radius:6px">`:LOGO_SVG;if(cur&&cur.outerHTML!==html){cur.outerHTML=html}}
function applyClub(){
  const c=CL.find(x=>x.id==club);
  if(!boardDefault)boardDefault=$('#board').innerHTML;
  $('#orb2').style.background=c?`linear-gradient(135deg,${c.c[1]},${c.c[0]})`:'rgba(255,255,255,.15)';
  const CLG=c?phGet('club_'+c.id):null;
  $('#orb2').innerHTML=CLG?`<img src="${CLG}" alt="" style="width:78%;height:78%;object-fit:contain">`:c?SHD(c.c[0],c.c[1]):SHD('transparent','#fff');
  if(CLG)$('#orb2').style.background='rgba(255,255,255,.92)';
  $('#clubsec').hidden=!c;
  if(!c){$('#board').innerHTML=boardDefault;$('#bhead').innerHTML='';return}
  const avg=Math.round(c.xi.reduce((s,p)=>s+p.r,0)/11);
  $('#bhead').innerHTML=`${CLG?`<img src="${CLG}" alt="" style="width:40px;height:40px;object-fit:contain;align-self:center">`:''}<b>${e(c.s)}</b><span>${e(c.era)} mavsumi · ${e(c.fm)} · reyting: ${e(c.src)}</span><span class="avg">O'rtacha ${avg}</span>`;
  $('#board').innerHTML=boardSVG(c)+'<p class="bhint">O\'yinchi doirasini bosing va unga o\'zingiz tanlagan rasmni yuklang.</p>';
}
const ppGet=(cid,i)=>{try{return localStorage.getItem(`fms-pp-${cid}-${i}`)}catch(x){return null}};
let ppIdx=-1;
function ppOpen(g){ppIdx=+g.dataset.pp;$('#ppup').value='';$('#ppup').click()}
document.addEventListener('click',ev=>{const g=ev.target.closest('#board [data-pp]');if(g)ppOpen(g)});
document.addEventListener('keydown',ev=>{const g=ev.target.closest&&ev.target.closest('#board [data-pp]');if(g&&(ev.key=='Enter'||ev.key==' ')){ev.preventDefault();ppOpen(g)}});
document.addEventListener('change',ev=>{if(ev.target.id!='ppup'||!ev.target.files[0]||!club||ppIdx<0)return;
  const u=URL.createObjectURL(ev.target.files[0]),img=new Image();
  img.onload=()=>{const sz=Math.min(img.width,img.height),cv2=document.createElement('canvas');cv2.width=cv2.height=160;cv2.getContext('2d').drawImage(img,(img.width-sz)/2,(img.height-sz)/2*.6,sz,sz,0,0,160,160);URL.revokeObjectURL(u);
    if(!ls(`fms-pp-${club}-${ppIdx}`,cv2.toDataURL('image/jpeg',.85)))return err('Rasmni saqlab bo\'lmadi');applyClub();toast('Rasm qo\'shildi')};
  img.onerror=()=>err('Rasmni ochib bo\'lmadi');img.src=u});
function pickHTML(kind){
  const q=norm(pq.trim());
  if(kind=='p'){
    const l=PL.filter(p=>!q||norm(p.s+' '+p.f+' '+p.t+' '+p.k).includes(q));
    return l.map(p=>`<button type="button" class="pi ${effStar()==p.id?'on':''}" data-pick="p:${p.id}"><i style="background:linear-gradient(135deg,${p.c[0]},${p.c[1]})">${e(p.n||p.t.slice(0,2))}</i><span><b>${e(p.s)}${phGet(p.id)?' <span class="badge b-ok" style="font-size:12px">rasm bor</span>':''}${DEFSTAR==p.id&&MODE!='local'?' <span class="badge b-w" style="font-size:12px">asosiy fon</span>':''}</b><small>${e(p.f)} · ${e(p.k)}</small></span></button>`).join('')||'<p class="mut">Hech narsa topilmadi.</p>';
  }
  const l=CL.filter(c=>!q||norm(c.s+' '+c.era).includes(q));
  return l.map(c=>`<button type="button" class="pi ${club==c.id?'on':''}" data-pick="c:${c.id}"><i style="background:${phGet('club_'+c.id)?'#fff':`linear-gradient(135deg,${c.c[1]},${c.c[0]})`}">${phGet('club_'+c.id)?`<img src="${phGet('club_'+c.id)}" alt="" style="width:80%;height:80%;object-fit:contain">`:SHD(c.c[0],c.c[1])}</i><span><b>${e(c.s)}</b><small>${e(c.era)} mavsumi · ${e(c.fm)} · ${e(c.src)} reytingi</small></span></button>`).join('')||'<p class="mut">Hech narsa topilmadi.</p>';
}
function pkActions(){
  const id=effStar(),p=PL.find(x=>x.id==id);
  if(!canUp())return `<p class="mut" style="margin:0;font-size:14px">Fon rasmlarini sayt egasi yuklaydi. Futbolchini tanlasangiz, uning uchun yuklangan rasm chiqadi.</p>${star?'<button type="button" class="btn sm g2" data-act="starx">Asosiy fonga qaytish</button>':''}`;
  if(!p)return `<p class="mut" style="margin:0;font-size:14px">Rasm yuklash uchun avval ro'yxatdan futbolchini tanlang.</p>`;
  return `<p class="mut" style="margin:0;font-size:13px;width:100%">Tanlangan futbolchini yana bir marta bossangiz, oyna yopiladi.</p><label class="btn sm" style="margin:0">${e(p.s)} uchun fon rasmini yuklash<input type="file" accept="image/*" id="pup" hidden></label>${phGet(id)?'<button type="button" class="btn sm g2" data-act="photox">Rasmni o\'chirish</button>':''}${MODE!='local'&&DEFSTAR!=id?'<button type="button" class="btn sm acc" data-act="defstar">Hamma uchun asosiy fon qilish</button>':''}<button type="button" class="btn sm g2" data-act="starx">Fonni olib tashlash</button>`;
}
function clubActions(){
  const c=CL.find(x=>x.id==club),k=c?'club_'+c.id:'';
  return `${canUp()&&c?`<label class="btn sm" style="margin:0" data-act="logoup" data-key="${k}">${e(c.s)} logotipini yuklash</label>${phGet(k)?`<button type="button" class="btn sm g2" data-act="logodel" data-key="${k}">Logotipni o'chirish</button>`:''}`:canUp()?'<p class="mut" style="margin:0;font-size:14px">Logotip yuklash uchun avval klubni tanlang.</p>':''}<button type="button" class="btn sm g2" data-act="clubx">Oddiy sxemaga qaytarish</button>`;
}
function openPick(kind){
  pq='';const m=$('#modal');m.hidden=false;m.dataset.kind=kind;
  m.innerHTML=`<div class="card pk" role="dialog" aria-label="${kind=='p'?'Futbolchi tanlash':'Klub tanlash'}"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${kind=='p'?'Sevimli futbolchingiz':'Sevimli klubingiz'}</h3><button type="button" class="xb" data-act="close" aria-label="Yopish">×</button></div>
  <input id="pq" type="search" placeholder="${kind=='p'?'Qidirish: Ronaldo, Messi, Haaland…':'Qidirish: Real, Barcelona, Liverpool…'}" autocomplete="off">
  <div class="plist" id="plist">${pickHTML(kind)}</div>
  <div class="row" id="pkact">${kind=='p'?pkActions():clubActions()}</div>
  ${kind=='c'?'<p class="mut" style="margin:0;font-size:14px">Tarkib — o\'sha mavsumdagi Chempionlar ligasi finali asosiy tarkibi. Reyting — EA FIFA o\'yinidagi umumiy reyting (fifaindex va boshqa manbalar).</p>':''}</div>`;
  m.querySelector('#pq').focus();
}
document.addEventListener('input',ev=>{if(ev.target.id=='pq'){pq=ev.target.value;$('#plist').innerHTML=pickHTML($('#modal').dataset.kind)}});
document.addEventListener('change',ev=>{if(ev.target.id=='revm'&&ev.target.value){revM=ev.target.value;renderAdmin()}});
document.addEventListener('change',ev=>{const t=ev.target;if(t.id!='pup'||!t.files[0]||!canUp())return;
  const id=effStar();if(!id)return err('Avval futbolchini tanlang');
  const f=t.files[0];const img=new Image();const u=URL.createObjectURL(f);
  img.onload=async()=>{let side=1280,q=.74,data='';
    do{const k=Math.min(1,side/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);data=c.toDataURL('image/webp',q);if(!data.startsWith('data:image/webp'))data=c.toDataURL('image/jpeg',q);side=Math.round(side*.85);q=Math.max(.55,q-.05)}while(data.length>150000&&side>500);
    URL.revokeObjectURL(u);
    if(MODE=='local'){if(!ls('fms-ph-'+id,data))return err('Rasm juda katta, kichikroq rasm tanlang')}
    else{try{await DB.doc('photos/'+id).set({img:data});PH[id]=data;if(!DEFSTAR)await DB.doc('photos/default').set({star:id})}catch(x){return dbErr(x)}}
    star=id;ls('fms-star',id);applyStar();$('#modal').hidden=true;toast(MODE=='local'?'Rasm orqa fonga qo\'yildi':'Rasm yuklandi: bu futbolchini tanlagan hamma shu rasmni ko\'radi')};
  img.onerror=()=>err('Rasmni ochib bo\'lmadi');img.src=u});
document.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-pick],[data-act=pickp],[data-act=pickc],[data-act=starx],[data-act=clubx],[data-act=photox],[data-act=defstar]');if(!b)return;
  const a=b.dataset.act;
  if(a=='pickp')return openPick('p');if(a=='pickc')return openPick('c');
  if(a=='starx'){star=null;ls('fms-star');if(OWNER&&MODE!='local'&&DEFSTAR){DEFSTAR=null;DB.doc('photos/default').delete().catch(dbErr)}applyStar();$('#modal').hidden=true;return}
  if(a=='photox'){const id=effStar();if(!canUp()||!id)return;if(MODE=='local')ls('fms-ph-'+id);else{delete PH[id];DB.doc('photos/'+id).delete().catch(dbErr)}applyStar();openPick('p');return}
  if(a=='defstar'){const id=effStar();if(!OWNER||!id)return;DEFSTAR=id;DB.doc('photos/default').set({star:id}).then(()=>toast('Endi hamma saytda shu futbolchi fonini ko\'radi')).catch(dbErr);openPick('p');return}
  if(a=='clubx'){club=null;ls('fms-club');applyClub();$('#modal').hidden=true;return}
  const [k,id]=b.dataset.pick.split(':');
  if(k=='p'&&id==effStar()){if(!star){star=id;ls('fms-star',id);applyStar()}$('#modal').hidden=true;return}
  if(k=='p'){star=id;ls('fms-star',id);applyStar();toast(PL.find(x=>x.id==id).f+' tanlandi');if(canUp()){$('#plist').innerHTML=pickHTML('p');$('#pkact').innerHTML=pkActions();return}}
  else{if(canUp()&&club!=id){club=id;ls('fms-club',id);applyClub();$('#plist').innerHTML=pickHTML('c');$('#pkact').innerHTML=clubActions();return}
    club=id;ls('fms-club',id);applyClub();if(location.hash!='#bosh')location.hash='bosh';setTimeout(()=>$('#clubsec').scrollIntoView({behavior:'smooth'}),120)}
  $('#modal').hidden=true;
});
