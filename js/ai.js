/* ai.js — Sun'iy intellekt yordamchisi (Gemini, Firebase AI Logic). */
/* =====================================================================
   SUN'IY INTELLEKT YORDAMCHISI
   Gemini modeli Firebase AI Logic orqali chaqiriladi (kalit saytda
   saqlanmaydi, so'rov Firebase loyihasi nomidan ketadi).
   AI'ga har safar saytdagi eng yangi ma'lumot "kontekst" sifatida beriladi:
   jadval, o'yinlar, bombardirlar, bo'sh vaqtlar, narxlar va qoidalar.
   ===================================================================== */
const AI_VER='12.19.0',AI_MODEL='gemini-3.5-flash-lite';
/* App Check (reCAPTCHA Enterprise) — AI'ni faqat shu sayt chaqira olishi uchun himoya kaliti (ochiq kalit) */
const APPCHECK_SITE_KEY='6LeaxkouAAAAALf5CyNOdqkryxse7N5K1lgtFCvF';
let aiChat=null,aiBusy=false,aiCount=0;

/** Saytdagi hozirgi holatni AI uchun qisqa matnga aylantiradi. */
function aiContext(){
  const td=today(),rows=table();
  const st=rows.map((r,i)=>`${i+1}. ${r.t.name} — o'yin ${r.o}, g'alaba ${r.g}, durang ${r.d}, mag'lubiyat ${r.m}, gollar ${r.gf}:${r.ga}, ochko ${r.p}`).join('\n');
  const cm=curM();
  const next=cm.filter(m=>!m.played).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,8).map(m=>`${m.date} ${m.time}, ${fn(m.field)}: ${tn(m.a)} — ${tn(m.b)}${m.final?' (FINAL)':''}`).join('\n')||'yo\'q';
  const last=cm.filter(m=>m.played).sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time)).slice(0,8).map(m=>`${m.date}: ${tn(m.a)} ${m.ga}:${m.gb} ${tn(m.b)}`).join('\n')||'yo\'q';
  const sc={};cm.filter(m=>m.played).forEach(m=>m.goals.forEach(g=>{const k=g.player+' ('+tn(g.team)+')';sc[k]=(sc[k]||0)+1}));
  const top=Object.entries(sc).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,n],i)=>`${i+1}. ${k} — ${n} gol`).join('\n')||'yo\'q';
  const now=new Date(),free=[];
  for(let d=0;d<3;d++){const dt=new Date(now);dt.setDate(dt.getDate()+d);const ds=`${dt.getFullYear()}-${pad(dt.getMonth()+1)}-${pad(dt.getDate())}`;
    FIELDS.forEach(f=>{const hs=Array.from({length:16},(_,i)=>i+8).filter(h=>!slotBusy(f.id,ds,h)&&!(d==0&&h<=now.getHours()));
      free.push(`${ds}, ${f.n}: ${hs.length?hs.map(h=>pad(h)+':00').join(', '):'bo\'sh vaqt yo\'q'}`)})}
  return `Bugun: ${td}. Mavsum: ${S.season}.
SUPER LIGA JADVALI:
${st||'hali jamoa yo\'q'}
KEYINGI O'YINLAR:
${next}
OXIRGI NATIJALAR:
${last}
BOMBARDIRLAR:
${top}
MAYDONLAR: ${FIELDS.map(f=>`${f.id}. ${f.n} (${f.d})`).join('; ')}.
NARX: 08:00–18:00 soatiga 150 000 so'm, 18:00–24:00 soatiga 200 000 so'm. Oldindan to'lov yo'q, o'yindan keyin naqd to'lanadi.
BO'SH VAQTLAR (3 kun):
${free.join('\n')}
QOIDALAR: jamoa 5–7 o'yinchi; g'alaba 3 ochko, durang 1; qizil kartochka — keyingi o'yinga avtomatik diskvalifikatsiya; band va ariza Gmail kod bilan tasdiqlanadi; bandni o'yindan 3 soat oldingacha bekor qilish mumkin.
ALOQA: +998 93 825 65 07, +998 94 507 42 06, Telegram @diyorbekshukurov11.`;
}

/** Gemini chat sessiyasini (bir marta) tayyorlaydi. */
async function aiInit(){
  if(aiChat)return aiChat;
  if(RO||!(typeof firebase!='undefined'&&firebase.apps&&firebase.apps.length))throw new Error('ai-off');
  const A=await import(`https://www.gstatic.com/firebasejs/${AI_VER}/firebase-app.js`);
  const X=await import(`https://www.gstatic.com/firebasejs/${AI_VER}/firebase-ai.js`);
  const C=await import(`https://www.gstatic.com/firebasejs/${AI_VER}/firebase-app-check.js`);
  let app=A.getApps().find(a=>a.name=='ai');
  if(!app){app=A.initializeApp(FIREBASE_CONFIG,'ai');C.initializeAppCheck(app,{provider:new C.ReCaptchaEnterpriseProvider(APPCHECK_SITE_KEY),isTokenAutoRefreshEnabled:true})}
  const ai=X.getAI(app,{backend:new X.GoogleAIBackend()});
  const sys=`Sen "Super Liga" saytining yordamchisisan (Toshkentdagi mini-futbol ligasi va maydon band qilish).
Faqat o'zbek tilida (lotin yozuvida), qisqa va aniq javob ber: odatda 1–5 jumla yoki qisqa ro'yxat.
Faqat quyida beriladigan sayt ma'lumotlariga tayan; bilmasang, "bu ma'lumot saytda yo'q" deb ayt va aloqa raqamlarini taklif qil.
O'yin natijasini so'rashsa, jadval va oxirgi natijalarga qarab taxmin qil va bu faqat taxmin ekanini ayt.
Band qilishni so'rashsa, bo'sh vaqtlarni ayt va saytdagi "Maydon band qilish" bo'limiga yo'naltir — o'zing band qila olmaysan.
Futbol va sayt mavzusidan tashqari savollarga qisqa javob berib, suhbatni sayt mavzusiga qaytar.`;
  const model=X.getGenerativeModel(ai,{model:AI_MODEL,systemInstruction:sys,generationConfig:{maxOutputTokens:700,temperature:.5}});
  aiChat=model.startChat({history:[]});return aiChat;
}

/** AI javobidagi oddiy markdown'ni (**qalin**, *qiya*) xavfsiz HTML'ga aylantiradi. */
const aiMd=t=>e(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(^|\s)\*(?!\s)(.+?)\*(?=\s|$|[.,!?])/g,'$1<i>$2</i>').replace(/^\s*[-*] /gm,'• ');
/** Xabarni oynaga qo'shadi va elementni qaytaradi. */
function aiMsg(txt,who,cls){const d=document.createElement('div');d.className='ai-m '+(who=='u'?'ai-u':'ai-a')+(cls?' '+cls:'');d.textContent=txt;$('#ai-log').appendChild(d);d.scrollIntoView({block:'end'});return d}

/** Foydalanuvchi savolini Gemini'ga yuboradi va javobni oqim (stream) bilan chiqaradi. */
async function aiAsk(q){
  q=String(q||'').trim();if(!q||aiBusy)return;
  if(aiCount>=25)return aiMsg('Bu sessiyada savollar chegarasiga yetdingiz. Sahifani yangilab, yana so\'rashingiz mumkin.','a','err');
  aiBusy=true;aiCount++;$('#ai-send').disabled=true;aiMsg(q,'u');const out=aiMsg('…','a');
  try{
    const chat=await aiInit();
    const res=await chat.sendMessageStream(`[Sayt ma'lumotlari, ${new Date().toLocaleString('uz-UZ')}]\n${aiContext()}\n\n[Savol]\n${q}`);
    let t='';for await(const ch of res.stream){t+=ch.text();out.innerHTML=aiMd(t);out.scrollIntoView({block:'end'})}
    if(!t.trim())out.textContent='Javob bo\'sh keldi. Savolni boshqacha yozib ko\'ring.';
  }catch(x){
    const m=String(x&&x.message||x);aiChat=null;out.classList.add('err');
    out.textContent=m=='ai-off'?'AI yordamchi asosiy saytda ishlaydi: diyorbekbuxara.github.io/superliga'
      :/quota|429|exhausted/i.test(m)?'AI hozir band (bepul limit). Bir daqiqadan keyin qayta urinib ko\'ring.'
      :/network|fetch|Failed to/i.test(m)?'Internet bilan muammo. Ulanishni tekshirib, qayta urinib ko\'ring.'
      :'AI javob bera olmadi. Birozdan keyin qayta urinib ko\'ring.';
    console.warn('AI xato:',m);
  }finally{aiBusy=false;$('#ai-send').disabled=false}
}

/** Panelni ochadi/yopadi va birinchi ochilganda salomlashadi. */
function aiToggle(open){const b=$('#ai-box'),f=$('#ai-fab');const o=open??b.hidden;b.hidden=!o;f.setAttribute('aria-expanded',String(o));
  if(o&&!$('#ai-log').children.length){aiMsg('Salom! Men Super Liga AI yordamchisiman. Jadval, o\'yinlar, bo\'sh maydonlar, narxlar va qoidalar haqida so\'rang.','a');
    $('#ai-chips').innerHTML=['Jadvalda kim birinchi?','Bugun qaysi maydon bo\'sh?','Keyingi o\'yinni taxmin qil','Eng ko\'p gol urgan kim?','Narxlar qancha?'].map(t=>`<button type="button" data-aiq="${e(t)}">${e(t)}</button>`).join('')}
  if(o)setTimeout(()=>$('#ai-q').focus(),50)}

$('#ai-fab').addEventListener('click',()=>aiToggle());
$('#ai-x').addEventListener('click',()=>aiToggle(false));
$('#ai-chips').addEventListener('click',ev=>{const b=ev.target.closest('[data-aiq]');if(b)aiAsk(b.dataset.aiq)});
$('#ai-f').addEventListener('submit',ev=>{ev.preventDefault();ev.stopPropagation();const i=$('#ai-q');const q=i.value;i.value='';aiAsk(q)});
document.addEventListener('keydown',ev=>{if(ev.key=='Escape'&&!$('#ai-box').hidden)aiToggle(false)});
H['f-code']=async(f,d)=>{if(!pend||!OTP||OTP.email!=pend.email)return err('Avval kod so\'rang');
  if(Date.now()>OTP.exp)return err('Kod muddati tugadi. «Qayta yuborish» ni bosing');
  if(++OTP.tries>5)return err('Juda ko\'p urinish. «Qayta yuborish» ni bosing');
  const c=String(d.code||'').replace(/\D/g,'');if(c.length!=6)return err('6 xonali kodni kiriting');
  if(await sha(c+'|'+pend.email)!==OTP.h)return err('Kod noto\'g\'ri');
  try{if(!firebase.auth().currentUser)await firebase.auth().signInAnonymously()}catch(x){return err('Ulanib bo\'lmadi: '+(x.code||'xato'))}
  VERIFIED.add(pend.email);OTP=null;finishPend()};
