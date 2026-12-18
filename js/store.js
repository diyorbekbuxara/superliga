/* store.js — Saytning holati (S) va uni saqlash: liga, bandlar, arizalar, xabarlar (toast). */
let S=null;
try{S=JSON.parse(localStorage.getItem(K))}catch(x){}
if(!S||S.v!==4)S=seed();
const SITE='https://diyorbekbuxara.github.io/superliga/';let RO=false;
let MODE='local',DB=null,OWNER=false,LG=null,LGok=false,APPS=[],BK=[];
/** Domla (ko'rib chiquvchi) rejimi: admin panel hamma uchun ochiq, lekin o'zgarishlar faqat shu oynada qoladi. */
let DEMO=false;
/** Ko'rib chiqish rejimidagi mahalliy o'zgarishlar: qo'shilgan/o'zgargan bandlar va liga o'zgarganmi. */
const DEMO_OV={add:[],upd:{},league:false};let DEMO_SKIP=false;
const save=()=>{if(DEMO){if(!DEMO_SKIP)DEMO_OV.league=true;return}if(MODE=='local'){try{localStorage.setItem(K,JSON.stringify(S))}catch(x){}}else saveLeague()};
let lgW=false,lgP=false;
function lgPayload(){const keep=S.season-1;return {v:S.v,deadline:S.deadline,teams:S.teams.filter(t=>!t.app),matches:S.matches.filter(m=>(m.season||1)>=keep),fines:S.fines,season:S.season,history:S.history,autoSim:S.autoSim}}
async function saveLeague(){if(MODE=='local'||!OWNER)return;if(lgW){lgP=true;return}lgW=true;try{await DB.doc('league/state').set(clean(lgPayload()))}catch(e){dbErr(e)}lgW=false;if(lgP){lgP=false;saveLeague()}}
const clean=o=>JSON.parse(JSON.stringify(o));
function dbErr(e){toast(e&&e.code=='taken'?"Bu vaqt hozirgina boshqa odam tomonidan band qilindi.":e&&(MODE=='fb'||MODE=='srv')&&e.code=='permission-denied'?"Saqlab bo'lmadi: bu amal uchun ruxsat yo'q.":e&&e.code=='invalid_argument'?"Saqlab bo'lmadi: sizda yozish huquqi yo'q. Sayt egasidan sizni Editor sifatida qo'shishini so'rang.":"Saqlab bo'lmadi, birozdan keyin qayta urinib ko'ring.",true)}
async function bookAdd(list){if(MODE!='local'){for(const b of list){try{await DB.collection('bookings').doc(b.id).set(clean(b))}catch(e){dbErr(e);return false}}return true}S.bookings.push(...list);save();return true}
async function bookUpd(ids,patch){if(MODE!='local'){for(const id of ids){try{await DB.doc('bookings/'+id).update(patch)}catch(e){dbErr(e);return}}return}S.bookings.filter(b=>ids.includes(b.id)).forEach(b=>Object.assign(b,patch));save();renderAll()}
async function appAdd(t){if(MODE!='local'){try{await DB.collection('apps').doc(t.id).set(clean(t))}catch(e){dbErr(e);return false}return true}S.teams.push(t);save();return true}
async function teamDecide(t,ok){
  if(MODE!='local'&&t.app){
    if(ok){const nt={...t,status:'approved',str:t.str||(.9+Math.random()*.25)};delete nt.app;S.teams=S.teams.map(x=>x.id==t.id?nt:x);await saveLeague();try{await DB.doc('apps/'+t.id).delete()}catch(e){}}
    else{try{await DB.doc('apps/'+t.id).update({status:'rejected'})}catch(e){dbErr(e)}}
  }else{t.status=ok?'approved':'rejected';if(ok&&!t.str)t.str=.9+Math.random()*.25;save()}
  renderAll()}
const slotBusy=(f,d,h)=>S.bookings.some(b=>b.status=='active'&&b.field==f&&b.date==d&&b.hour==h)||S.matches.some(m=>m.field==f&&m.date==d&&+m.time.slice(0,2)==h&&(m.season||1)>=S.season-1);
function groupB(list){const l=list.slice().sort((a,b)=>(a.date+a.field+pad(a.hour)).localeCompare(b.date+b.field+pad(b.hour)));const out=[];
  for(const b of l){const g=out[out.length-1];if(g&&g.phone==b.phone&&g.name==b.name&&g.field==b.field&&g.date==b.date&&g.to==b.hour){g.ids.push(b.id);g.to=b.hour+1;g.price+=b.price||0;g.paid=g.paid&&!!b.prepaid}
    else out.push({ids:[b.id],phone:b.phone,name:b.name,field:b.field,date:b.date,from:b.hour,to:b.hour+1,price:b.price||0,paid:!!b.prepaid,agreedAt:b.agreedAt,email:b.email||""})}
  return out}
const hhm=h=>pad(h%24)+':00';
const pwGet=()=>{try{return localStorage.getItem('fms-adminpw')}catch(x){return null}};
async function hashPw(p){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('fms:'+p));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(x){let h=5381;for(const ch of 'fms:'+p)h=(h*33+ch.charCodeAt(0))>>>0;return 'd'+h}}
let logoN=0,logoT=0;

let revM=today().slice(0,7),lt='jadval',at='jamoalar',bField=1,bDate=today(),draft=null,pend=null,res=null,myPhone='',tPhone='';
const sel=new Set(),bf={name:'',phone:'+998',email:''};
let tt;
function toast(m,err){const t=$('#toast');t.textContent=m;t.className='show'+(err?' err':'');clearTimeout(tt);tt=setTimeout(()=>t.className=err?'err':'',3800);return false}
const err=m=>toast(m,true);

const team=id=>S.teams.find(t=>t.id==id);
const tn=id=>team(id)?.name||'—';
const byDT=(x,y)=>(x.date+x.time).localeCompare(y.date+y.time);
const start=b=>new Date(`${b.date}T${pad(b.hour)}:00:00`);
function debt(phone){return S.fines.filter(f=>!f.paid&&(f.phone==phone||(f.team&&team(f.team)?.phone==phone)))}

const curM=()=>S.matches.filter(m=>(m.season||1)==S.season);
const finWin=m=>m.ga>m.gb?m.a:m.gb>m.ga?m.b:m.pen;
