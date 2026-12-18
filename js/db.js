/* db.js — Ma'lumotlar bazasi: Firebase, o'z server yoki brauzer xotirasi bilan ishlash. */
/* ---------- UMUMIY MA'LUMOTLAR (db) ---------- */
let needR=false;
let lrQ=0;function liveRender(){if(lrQ)return;lrQ=requestAnimationFrame(()=>{lrQ=0;const a=document.activeElement;if(a&&a.matches&&a.matches('input,select,textarea')&&a.closest('main,#modal')){needR=true;return}renderAll()})}
document.addEventListener('focusout',()=>{if(needR)setTimeout(()=>{const a=document.activeElement;if(!(a&&a.matches&&a.matches('input,select,textarea'))){needR=false;renderAll()}},80)});
function mergeDb(){if(LG){['v','deadline','matches','fines','season','history','autoSim'].forEach(k=>{if(LG[k]!==undefined)S[k]=LG[k]});const base=(LG.teams||[]).slice();S.teams=[...base,...APPS.filter(a=>!base.some(t=>t.id==a.id)).map(a=>({...a,app:true}))]}S.bookings=BK}
const setBanner=t=>{const d=$('#demo');if(d)d.textContent=t};
let FBUSER=null;
const dcopy=o=>o==null?o:JSON.parse(JSON.stringify(o));
function navAdmin(){const l=document.querySelector('#nav a[href="#admin"]');if((OWNER||DEMO)&&!l)$('#nav').insertAdjacentHTML('beforeend','<a href="#admin">Admin</a>');if(!OWNER&&!DEMO&&l)l.remove()}
function subscribe(db,OK){
  const tmr=setTimeout(()=>{if(!LGok)setBanner("Umumiy ma'lumotlarga hozircha ulanib bo'lmadi. Internetni tekshiring.")},10000);
  db.doc('league/state').onSnapshot(sn=>{if(DEMO){if(sn.exists&&!DEMO_OV.league){LG=dcopy(sn.data());demoMerge()}liveRender();return}
    if(!sn.exists){if(!sn.metadata.fromCache){clearTimeout(tmr);LGok=true;setBanner(OK);liveRender()}return}
    LG=dcopy(sn.data());if(!sn.metadata.fromCache){clearTimeout(tmr);setBanner(OK)}LGok=true;mergeDb();
    if(OWNER&&!sn.metadata.fromCache&&processAuto())saveLeague();
    liveRender()},()=>{clearTimeout(tmr);setBanner("Umumiy ma'lumotlarni o'qib bo'lmadi.")});
  db.collection('bookings').onSnapshot(q=>{if(DEMO){BK=q.docs.map(d=>({...dcopy(d.data()),id:d.id}));demoMerge();liveRender();return}BK=q.docs.map(d=>({...dcopy(d.data()),id:d.id}));S.bookings=BK;liveRender()},()=>{});
  db.collection('apps').onSnapshot(q=>{if(DEMO){APPS=q.docs.map(d=>({...dcopy(d.data()),id:d.id}));demoMerge();liveRender();return}APPS=q.docs.map(d=>({...dcopy(d.data()),id:d.id}));mergeDb();liveRender()},()=>{});
  db.collection('photos').onSnapshot(q=>{PH={};DEFSTAR=null;q.docs.forEach(d=>{const v=d.data()||{};if(d.id=='default')DEFSTAR=v.star||null;else if(v.img&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v.img))PH[d.id]=v.img});PHC=true;if(MODE=='fb')phCache();refreshImgs()},()=>{});
}
const srvTok=()=>{try{return localStorage.getItem('fms-token')}catch(x){return null}};
function srvDB(){
  const H=()=>{const t=srvTok();return t?{Authorization:'Bearer '+t}:{}};
  const req=async(m,u,b)=>{const r=await fetch(u,{method:m,headers:{'Content-Type':'application/json',...H()},body:b===undefined?undefined:JSON.stringify(b)});
    if(!r.ok){const er=new Error('http '+r.status);er.code=r.status==403?'permission-denied':r.status==409?'taken':'unavailable';throw er}return r.json()};
  const loaders=[];const es=new EventSource('/api/events');
  es.onmessage=ev=>{let p='';try{p=JSON.parse(ev.data).path}catch(x){}loaders.forEach(l=>l.match(p)&&l.load())};
  let first=true;es.onopen=()=>{if(first){first=false;return}loaders.forEach(l=>l.load())};
  const docRef=p=>({set:d=>req('PUT','/api/doc/'+p,d),update:d=>req('PATCH','/api/doc/'+p,d),delete:()=>req('DELETE','/api/doc/'+p),
    onSnapshot(next,error){const load=async()=>{try{const r=await fetch('/api/doc/'+p,{cache:'no-store'});if(r.status==404)return next({exists:false,metadata:{fromCache:false}});if(!r.ok)throw new Error('http');const d=await r.json();next({exists:true,data:()=>d,metadata:{fromCache:false}})}catch(x){error&&error(x)}};
      loaders.push({match:x=>x==p,load});load();return()=>{}}});
  return {doc:docRef,collection:c=>({doc:id=>docRef(c+'/'+id),
    onSnapshot(next,error){const load=async()=>{try{const r=await fetch('/api/col/'+c,{cache:'no-store'});if(!r.ok)throw new Error('http');const a=await r.json();next({docs:a.map(x=>({id:x.id,data:()=>x.data})),metadata:{fromCache:false}})}catch(x){error&&error(x)}};
      loaders.push({match:x=>x.startsWith(c+'/'),load});load();return()=>{}}})};
}
async function initServer(){
  try{const r=await fetch('/api/ping',{cache:'no-store'});if(!r.ok)return false;const j=await r.json();if(j.app!=='superliga')return false}catch(x){return false}
  DB=srvDB();MODE='srv';S.bookings=[];BK=[];setBanner('Serverga ulanmoqda…');
  try{const t=srvTok();if(t){const m=await (await fetch('/api/me',{headers:{Authorization:'Bearer '+t}})).json();OWNER=!!m.owner;if(!OWNER)localStorage.removeItem('fms-token')}}catch(x){}
  navAdmin();subscribe(DB,"Server rejimi: band qilish va arizalar hamma foydalanuvchiga ko'rinadi. Tasdiqlash Gmail orqali.");renderAll();route();return true}
const loadJs=src=>new Promise((ok,no)=>{const t=document.createElement('script');t.src=src;t.async=false;t.onload=ok;t.onerror=no;document.head.appendChild(t)});
let SEEDED=false;
async function fbSeed(){if(SEEDED)return;SEEDED=true;try{const sn=await DB.doc('league/state').get({source:'server'});if(sn.exists)return;
  const r=await fetch('https://raw.githubusercontent.com/diyorbekbuxara/superliga/seedtmp/seed.json',{cache:'no-store'});if(!r.ok)return;const d=await r.json();
  toast("Eski ma'lumotlar ko'chirilmoqda…");
  for(const [id,v] of Object.entries(d.photos||{})){try{await DB.collection('photos').doc(id).set(v)}catch(x){}}
  if(d.league)await DB.doc('league/state').set(d.league);toast("Jadval va rasmlar yangi bazaga ko'chirildi")}catch(x){}}
async function initFirebase(){
  try{const B='https://www.gstatic.com/firebasejs/10.12.2/';
    await Promise.all([loadJs(B+'firebase-app-compat.js'),loadJs(B+'firebase-auth-compat.js'),loadJs(B+'firebase-firestore-compat.js')]);
    firebase.initializeApp(FIREBASE_CONFIG);DB=firebase.firestore();MODE='fb';try{firebase.auth().languageCode='uz'}catch(x){}S.bookings=[];BK=[];
    setBanner("Serverga ulanmoqda…");
    if(!PHC)DB.doc('photos/default').get().then(d=>{const dv=d.exists?d.data().star:null;if(!DEFSTAR)DEFSTAR=dv;const id=star&&PH[star]?null:(dv||star);if(id&&!PH[id])return DB.doc('photos/'+id).get().then(x=>{const v=x.exists?x.data():null;if(v&&v.img&&!PH[id]){PH[id]=v.img;PHC=true;applyStar()}})}).catch(()=>{});
    firebase.auth().onAuthStateChanged(u=>{FBUSER=u;OWNER=!!u&&((!!OWNER_UID&&u.uid===OWNER_UID)||(u.emailVerified&&OWNER_EMAILS.includes((u.email||'').toLowerCase())));navAdmin();if(OWNER)fbSeed();if(OWNER&&LGok&&processAuto())saveLeague();renderAll()});
    subscribe(DB,"Server rejimi: band qilish va arizalar hamma foydalanuvchiga ko'rinadi. Tasdiqlash Gmail orqali.");
    renderAll();route();
  }catch(x){setBanner("Serverga ulanib bo'lmadi, ma'lumotlar faqat shu brauzerda saqlanadi.")}
}

/* ---------- DOMLA UCHUN KO'RIB CHIQISH REJIMI ----------
   Havola: .../superliga/#domla  yoki Admin sahifasidagi «Ko'rib chiqish» tugmasi.
   Saytdagi joriy ma'lumotlarning nusxasi olinadi va Admin panel to'liq ochiladi.
   Har qanday o'zgarish faqat shu brauzer oynasida qoladi, haqiqiy bazaga yozilmaydi.
   Sahifa yangilansa, sayt odatdagi holatiga qaytadi. */
/** Ko'rib chiqish rejimida: haqiqiy (jonli) ma'lumotlarni domlaning mahalliy o'zgarishlari bilan birlashtiradi.
    Boshqa telefondan kelgan yangi band va arizalar darhol ko'rinadi; domlaning o'zgarishlari esa ustidan qo'yiladi. */
function demoMerge(){
  if(!DEMO_OV.league){const keep={admin:S.admin};mergeDb();Object.assign(S,keep)}
  else{const have=new Set(S.teams.map(t=>t.id));APPS.forEach(a=>{if(!have.has(a.id))S.teams.push({...a,app:true})})}
  const list=BK.map(b=>DEMO_OV.upd[b.id]?{...b,...DEMO_OV.upd[b.id]}:b);
  DEMO_OV.add.forEach(b=>{if(!list.some(x=>x.id==b.id))list.push(DEMO_OV.upd[b.id]?{...b,...DEMO_OV.upd[b.id]}:b)});
  S.bookings=list;
}
function enterDemo(){
  if(RO||DEMO)return;
  DEMO=true;S=dcopy(S);S.admin=true;MODE='local';
  /* band qo'shish/o'zgartirish faqat shu oynada eslab qolinadi */
  const oAdd=bookAdd,oUpd=bookUpd;
  bookAdd=async list=>{DEMO_OV.add.push(...list.map(dcopy));DEMO_SKIP=true;try{return await oAdd(list)}finally{DEMO_SKIP=false}};
  bookUpd=async(ids,patch)=>{ids.forEach(id=>DEMO_OV.upd[id]={...(DEMO_OV.upd[id]||{}),...patch});DEMO_SKIP=true;try{return await oUpd(ids,patch)}finally{DEMO_SKIP=false}};
  setBanner("Ko'rib chiqish rejimi: Admin panel to'liq ochiq. Boshqa telefonlardan kelgan band va arizalar shu yerda jonli ko'rinadi. Sizning o'zgarishlaringiz faqat shu oynada qoladi.");
  const d=$('#demo');if(d){d.hidden=false;d.classList.add('demo-on')}
  navAdmin();toast("Admin panel ochildi (ko'rib chiqish rejimi)");
}
