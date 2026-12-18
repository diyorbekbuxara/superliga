/* events.js — Sahifadagi tugma bosish, forma yuborish va fayl yuklash hodisalari. */
document.addEventListener('submit',ev=>{ev.preventDefault();const f=ev.target,h=H[f.id];if(h)h(f,Object.fromEntries(new FormData(f)))});

function onInput(ev){const t=ev.target;
  if(t.dataset.pf&&draft)draft.players[+t.dataset.pi][t.dataset.pf]=t.value;
  else if(t.id=='tname'&&draft)draft.name=t.value;
  else if(t.dataset.tf&&draft)draft[t.dataset.tf]=t.value;
  else if(t.dataset.bf)bf[t.dataset.bf]=t.value;
  else if(t.dataset.rg&&res)res[t.dataset.rg][+t.dataset.i]=t.value;
}
document.addEventListener('input',onInput);
document.addEventListener('change',ev=>{const t=ev.target;if(t.id!='tlogo'||!t.files[0]||!draft)return;const u=URL.createObjectURL(t.files[0]),img=new Image();
  img.onload=()=>{const sz=Math.min(img.width,img.height),c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,128,128);g.drawImage(img,(img.width-sz)/2,(img.height-sz)/2,sz,sz,0,0,128,128);URL.revokeObjectURL(u);draft.logo=c.toDataURL('image/png');renderLiga()};
  img.onerror=()=>err('Rasmni ochib bo\'lmadi');img.src=u});
document.addEventListener('change',ev=>{const t=ev.target;onInput(ev);
  if(t.dataset.rs&&res){const k=t.dataset.rs,n=Math.max(0,Math.min(30,Math.floor(+t.value||0)));res[k]=n;const a=k=='ga'?'sa':'sb';res[a]=Array.from({length:n},(_,i)=>res[a][i]||'');renderAdmin()}
  if(t.id=='freason'){const r=FR.find(x=>x[0]==t.value);if(r)$('#famount').value=r[1]}
});

let resetArm=0,upKey=null,fineTo='';
function refreshImgs(){applyStar();applyClub();applyLogo();if(!$('#modal').hidden&&$('#pkact')){const k=$('#modal').dataset.kind;$('#plist').innerHTML=pickHTML(k);$('#pkact').innerHTML=k=='p'?pkActions():clubActions()}liveRender()}
async function saveImg(key,data){if(MODE=='local'){if(!ls('fms-ph-'+key,data))return err('Rasm juda katta, kichikroq rasm tanlang')}else{try{await DB.doc('photos/'+key).set({img:data});PH[key]=data}catch(x){return dbErr(x)}}refreshImgs();toast('Logotip yuklandi')}
async function delImg(key){if(MODE=='local')ls('fms-ph-'+key);else{try{await DB.doc('photos/'+key).delete();delete PH[key]}catch(x){return dbErr(x)}}refreshImgs();toast('Logotip o\'chirildi')}
document.addEventListener('change',ev=>{const t=ev.target;if(t.id!='logoup'||!t.files[0]||!upKey||!canUp())return;const key=upKey;
  const u=URL.createObjectURL(t.files[0]),img=new Image();
  img.onload=()=>{const S0=256,c=document.createElement('canvas');c.width=c.height=S0;const g=c.getContext('2d');const k=Math.min(S0/img.width,S0/img.height);const w=img.width*k,h=img.height*k;g.drawImage(img,(S0-w)/2,(S0-h)/2,w,h);URL.revokeObjectURL(u);
    let d=c.toDataURL('image/png');if(d.length>200000)d=c.toDataURL('image/webp',.9);if(d.length>200000)d=c.toDataURL('image/jpeg',.85);saveImg(key,d)};
  img.onerror=()=>err('Rasmni ochib bo\'lmadi');img.src=u});
document.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-act],[data-lt],[data-at],[data-f],[data-d]');if(!b)return;
  if(b.dataset.lt){lt=b.dataset.lt;renderLiga();if(!b.closest('#liga-tabs')){if(location.hash=='#liga')setTimeout(()=>$('#liga-tabs').scrollIntoView({behavior:'smooth'}),30);else scrollTabs=true}return}
  if(b.dataset.at){at=b.dataset.at;res=null;renderAdmin();return}
  if(b.dataset.f){const nf=+b.dataset.f;if(nf!=bField||!mapZoom)mapRot=mapRot==-15?345:-15;if(nf!=bField)sel.clear();bField=nf;mapZoom=true;renderBand();return}
  if(b.dataset.d){bDate=b.dataset.d;sel.clear();renderBand();return}
  const id=b.dataset.id,a=b.dataset.act;
  if(a=='tlogox'&&draft){draft.logo=null;renderLiga()}
  else if(a=='addp'&&draft.players.length<7){draft.players.push({name:'',num:'',pos:'Hujumchi'});renderLiga()}
  else if(a=='delp'&&draft.players.length>5){draft.players.splice(+b.dataset.i,1);renderLiga()}
  else if(a=='slot'){const h=+b.dataset.h;sel.has(h)?sel.delete(h):sel.add(h);renderBand()}
  else if(a=='close'){$('#modal').hidden=true;pend=null;stopPoll()}
  else if(a=='cancel'){const ids=id.split(',');const x=S.bookings.find(y=>y.id==ids[0]);if(!x)return;if((start(x)-new Date())/36e5<3)return err('O\'yinga 3 soatdan kam qoldi, bekor qilib bo\'lmaydi');
    if(MODE=='fb'&&!OWNER&&x.email){pend={kind:'cancel',ids,email:x.email};startMail();return}bookUpd(ids,{status:'cancelled'}).then(()=>toast('Band bekor qilindi'))}
  else if(a=='mresend'){resendMail()}
  else if(a=='cresend'){if(OTP&&Date.now()-OTP.sent<30000)return err('Kod yuborildi. 30 soniyadan keyin qayta yuborish mumkin');sendCode().then(()=>toast('Yangi kod yuborildi')).catch(ejErr)}
  else if(a=='mgoogle'){googleVerify()}
  else if(a=='mcheck'){checkMail(true)}
  else if(a=='approve'||a=='reject'){const t=team(id);if(!t)return;teamDecide(t,a=='approve');toast(a=='approve'?`${t.name} Super Ligaga qo'shildi, keyingi mavsumdan o'ynaydi`:`${t.name} arizasi rad etildi`)}
  else if(a=='res'){res={id,ga:0,gb:0,sa:[],sb:[],cards:[]};renderAdmin()}
  else if(a=='resx'){res=null;renderAdmin()}
  else if(a=='addc'){const v=$('#cp').value;if(!v)return err('O\'yinchini tanlang');const [t,p]=v.split('|');res.cards.push({team:t,player:p,type:$('#ct').value});renderAdmin()}
  else if(a=='delc'){res.cards.splice(+b.dataset.i,1);renderAdmin()}
  else if(a=='pay'){const f=S.fines.find(x=>x.id==id);f.paid=!f.paid;f.paidAt=f.paid?today():null;save();renderAll()}
  else if(a=='bpay'){const v=b.dataset.v=='1';bookUpd(id.split(','),{prepaid:v,paidAt:v?today():null})}
  else if(a=='bcancel'){bookUpd(id.split(','),{status:'cancelled'}).then(()=>toast('Band bekor qilindi'))}
  else if(a=='fbin'){const pr=new firebase.auth.GoogleAuthProvider();pr.setCustomParameters({prompt:'select_account'});firebase.auth().signInWithPopup(pr).catch(x=>{const c=x.code||'';if(c=='auth/popup-blocked'||c=='auth/operation-not-supported-in-this-environment')firebase.auth().signInWithRedirect(pr);else if(c!='auth/popup-closed-by-user'&&c!='auth/cancelled-popup-request')err('Kirib bo\'lmadi: '+(c||'xato'))})}
  else if(a=='fbout'){firebase.auth().signOut()}
  else if(a=='srvout'){const t=srvTok();fetch('/api/logout',{method:'POST',headers:t?{Authorization:'Bearer '+t}:{}}).catch(()=>{});try{localStorage.removeItem('fms-token')}catch(x){}OWNER=false;navAdmin();renderAll()}
  else if(a=='initdb'){const nb=S.bookings;S=seed();S.bookings=nb;saveLeague().then(()=>toast('Liga boshlandi'))}
  else if(a=='logoup'){if(!canUp())return;upKey=b.dataset.key;$('#logoup').value='';$('#logoup').click()}
  else if(a=='logodel'){if(!canUp())return;delImg(b.dataset.key)}
  else if(a=='mapall'){mapZoom=false;updateMap()}
  else if(a=='autotog'){S.autoSim=!S.autoSim;if(processAuto());save();renderAll()}
  else if(a=='alogout'){if(DEMO){location.hash='#bosh';location.reload();return}S.admin=false;save();renderAdmin()}
  else if(a=='demo'){enterDemo();at='jamoalar';renderAdmin()}
  else if(a=='reset'){if(Date.now()-resetArm>4000){resetArm=Date.now();b.textContent='Tasdiqlash uchun yana bosing';return}{const nb=S.bookings,na=S.teams.filter(t=>t.app);S=seed();S.admin=true;if(MODE!='local'){S.bookings=nb;S.teams=[...S.teams,...na]}}draft=null;res=null;sel.clear();save();toast('Namuna ma\'lumotlar tiklandi');renderAll()}
});
document.querySelector('.logo').addEventListener('click',ev=>{const n=Date.now();if(n-logoT>2500)logoN=0;logoT=n;if(++logoN>=5){ev.preventDefault();logoN=0;location.hash='admin'}});
$('#modal').addEventListener('click',ev=>{if(ev.target.id=='modal'){ev.currentTarget.hidden=true;pend=null}});


