/* gmail-verify.js — Gmail'ni 6 xonali kod bilan tasdiqlash (EmailJS). */
/* ---------- GMAIL TASDIQLASH ---------- */
const normE=v=>String(v||'').trim().toLowerCase();
const okE=v=>/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(v);
const mpw=em=>'SL!'+em.split('').reverse().join('')+'#2026x';
let mPoll=null,mSentAt=0;
function stopPoll(){if(mPoll){clearInterval(mPoll);mPoll=null}}
const curE=()=>{const u=MODE=='fb'&&firebase.auth().currentUser;return u&&u.emailVerified?normE(u.email):''};
let OTP=null;const VERIFIED=new Set();
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function ensureEJ(){if(!window.emailjs)await loadJs('https://cdn.jsdelivr.net/npm/@emailjs/browser@4.4.1/dist/email.min.js');emailjs.init({publicKey:EMAILJS.publicKey})}
async function sendCode(){const em=pend.email;const code=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
  await ensureEJ();await emailjs.send(EMAILJS.serviceId,EMAILJS.templateId,{to_email:em,code,name:pend.name||(pend.team&&pend.team.captain)||''});
  OTP={h:await sha(code+'|'+em),email:em,exp:Date.now()+10*60e3,tries:0,sent:Date.now()}}
function openCode(){const m=$('#modal');m.hidden=false;
  m.innerHTML=`<form class="card" id="f-code"><h3>Gmail'ni tasdiqlash</h3><p><b>${e(pend.email)}</b> manziliga 6 xonali kod yuborildi. Xat ko'rinmasa «Spam» papkasini ham qarang. Kod 10 daqiqa amal qiladi.</p>
  <input name="code" inputmode="numeric" pattern="[0-9]*" maxlength="6" required aria-label="Gmail kod" autocomplete="one-time-code" placeholder="••••••" style="font-size:24px;letter-spacing:.4em;text-align:center">
  <div class="row"><button class="btn acc">Tasdiqlash</button><button type="button" class="btn g2" data-act="cresend">Qayta yuborish</button><button type="button" class="btn g2" data-act="close">Bekor qilish</button></div></form>`;
  m.querySelector('input').focus()}
async function ejErr(x){err('Kod yuborilmadi: '+((x&&(x.text||x.message))||'internetni tekshiring'))}
async function startMail(){
  if(!pend)return;const em=pend.email;
  if(MODE!='fb'){pend.code=String(100000+Math.floor(Math.random()*900000));openMailDemo();return}
  if(OWNER||curE()==em||VERIFIED.has(em))return finishPend();
  if(EMAILJS.publicKey){try{toast('Kod yuborilmoqda…');await sendCode();openCode()}catch(x){ejErr(x)}return}
  const A=firebase.auth();
  try{
    if(A.currentUser&&normE(A.currentUser.email)!=em)await A.signOut();
    let u=A.currentUser;
    if(!u){try{u=(await A.createUserWithEmailAndPassword(em,mpw(em))).user}
      catch(x){if(x.code!='auth/email-already-in-use')throw x;
        try{u=(await A.signInWithEmailAndPassword(em,mpw(em))).user}catch(y){openMail(true);return}}}
    await u.reload();if(A.currentUser.emailVerified){await A.currentUser.getIdToken(true);return finishPend()}
    await A.currentUser.sendEmailVerification({url:location.origin+location.pathname});mSentAt=Date.now();
    openMail(false);
  }catch(x){mailErr(x)}
}
function mailErr(x){const c=x&&x.code||'';
  err(c=='auth/too-many-requests'?'Juda ko\'p urinish. Birozdan keyin qayta urinib ko\'ring':c=='auth/invalid-email'?'Gmail manzili noto\'g\'ri':c=='auth/network-request-failed'?'Internetni tekshiring':'Tasdiqlab bo\'lmadi: '+(c||'xato'))}
function openMail(googleOnly){
  const m=$('#modal');m.hidden=false;const em=pend.email;
  m.innerHTML=`<div class="card" role="dialog" aria-label="Gmail tasdiqlash"><h3>Gmail'ni tasdiqlash</h3>
  ${googleOnly?`<p><b>${e(em)}</b> manzili Google akkaunti orqali ro'yxatdan o'tgan. Uni Google bilan bir bosishda tasdiqlang.</p>`
  :`<p><b>${e(em)}</b> manziliga tasdiqlash xati yuborildi.</p><ol class="mut" style="padding-left:20px;line-height:1.6"><li>Gmail'ni oching (xat ko'rinmasa «Spam» papkasini ham qarang).</li><li>Xatdagi havolani bosing.</li><li>Shu sahifaga qayting: tasdiqlangach band o'zi saqlanadi.</li></ol><p class="mut" id="mstat" style="font-size:14px">Tasdiqlash kutilmoqda…</p>`}
  <div class="row">${googleOnly?'':'<button type="button" class="btn acc" data-act="mcheck">Tasdiqladim</button><button type="button" class="btn g2" data-act="mresend">Qayta yuborish</button>'}<button type="button" class="btn ${googleOnly?'acc':'g2'}" data-act="mgoogle">Google bilan tasdiqlash</button><button type="button" class="btn g2" data-act="close">Bekor qilish</button></div></div>`;
  stopPoll();if(!googleOnly)mPoll=setInterval(()=>checkMail(false),3000);
}
async function checkMail(manual){const u=firebase.auth().currentUser;if(!u||!pend)return stopPoll();
  try{await u.reload();const v=firebase.auth().currentUser;if(v&&v.emailVerified&&normE(v.email)==pend.email){stopPoll();await v.getIdToken(true);finishPend();return}
    if(manual){const st=$('#mstat');if(st)st.textContent='Hali tasdiqlanmagan. Xatdagi havolani bosing va biroz kuting.'}}catch(x){if(manual)mailErr(x)}}
async function resendMail(){const u=firebase.auth().currentUser;if(!u)return;if(Date.now()-mSentAt<30000)return err('Xat yuborildi. 30 soniyadan keyin qayta yuborish mumkin');
  try{await u.sendEmailVerification({url:location.origin+location.pathname});mSentAt=Date.now();toast('Xat qayta yuborildi')}catch(x){mailErr(x)}}
async function googleVerify(){if(!pend)return;const em=pend.email;const pr=new firebase.auth.GoogleAuthProvider();pr.setCustomParameters({login_hint:em,prompt:'select_account'});
  try{const r=await firebase.auth().signInWithPopup(pr);const got=normE(r.user.email);
    if(got!=em){await firebase.auth().signOut();return err(`Siz ${got} bilan kirdingiz. ${em} akkauntini tanlang`)}
    await r.user.getIdToken(true);finishPend()}catch(x){const c=x.code||'';if(c!='auth/popup-closed-by-user'&&c!='auth/cancelled-popup-request')mailErr(x)}}
function openMailDemo(){
  const m=$('#modal');m.hidden=false;
  m.innerHTML=`<form class="card" id="f-sms"><h3>Gmail'ni tasdiqlash</h3><p>${e(pend.email)} manziliga 6 xonali kod yuborildi.</p>
  <p class="dbox">Namuna rejimi: haqiqiy xat yuborilmaydi. Kod: <b>${pend.code}</b></p>
  <input name="code" inputmode="numeric" maxlength="6" required aria-label="Gmail kod" autocomplete="one-time-code">
  <div class="row"><button class="btn acc">Tasdiqlash</button><button type="button" class="btn g2" data-act="close">Bekor qilish</button></div></form>`;
  m.querySelector('input').focus();
}
