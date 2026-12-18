/* forms.js — Formalar: ariza, band, o'yin natijasi, jarima va boshqalarni qabul qilish. */
/* ---------- FORMS ---------- */
const H={
  'f-team'(f){
    const nm=draft.name.trim().replace(/\s+/g,' '),cap=draft.cap.trim().replace(/\s+/g,' '),phone=normP(draft.phone);
    if(!nm)return err('Jamoa nomini kiriting');
    if(!cap)return err('Kapitan ismini kiriting');
    if(!okPhone(phone))return err('Telefon raqamni +998901234567 ko\'rinishida kiriting');
    if(S.teams.some(t=>t.status!='rejected'&&t.phone==phone))return err('Bu raqam bilan boshqa jamoa ro\'yxatda bor');
    if(debt(phone).length)return err('Bu raqamda to\'lanmagan jarima bor');
    if(S.teams.some(t=>t.status!='rejected'&&t.name.toLowerCase()==nm.toLowerCase()))return err('Bu nomdagi jamoa allaqachon bor');
    const ps=draft.players.map(p=>({name:p.name.trim().replace(/\s+/g,' '),num:String(p.num).trim(),pos:p.pos}));
    if(ps.length<5||ps.length>7)return err('Jamoada 5 tadan 7 tagacha o\'yinchi bo\'lishi kerak');
    if(ps.some(p=>!p.name||!p.num))return err('Har bir o\'yinchining ismi va raqamini kiriting');
    if(ps.some(p=>!/^\d{1,2}$/.test(p.num)||+p.num<1))return err('O\'yinchi raqami 1 dan 99 gacha bo\'lsin');
    if(new Set(ps.map(p=>+p.num)).size<ps.length)return err('Ikki o\'yinchining raqami bir xil bo\'lmasin');
    if(new Set(ps.map(p=>p.name.toLowerCase())).size<ps.length)return err('Bitta o\'yinchi ikki marta yozilgan');
    const busy=ps.find(p=>S.teams.some(t=>t.status!='rejected'&&t.players.some(q=>q.name.toLowerCase()==p.name.toLowerCase())));
    if(busy)return err(`${busy.name} boshqa jamoada o'ynaydi. Bitta o'yinchi faqat bitta jamoada bo'la oladi`);
    if(today()>S.deadline)return err('Ro\'yxatdan o\'tish muddati tugagan');
    const email=normE(draft.email);if(!okE(email))return err('Gmail manzilini to\'g\'ri kiriting (masalan ism@gmail.com)');
    pend={kind:'team',phone,email,team:{name:nm,captain:cap,phone,email,players:ps.map(p=>({...p,num:+p.num}))}};startMail()},
  'f-tl'(f,d){const p=normP(d.phone);if(!okPhone(p))return err('Telefon raqamni to\'g\'ri kiriting');tPhone=p;renderLiga()},
  'f-book'(f,d){const phone=normP(d.phone),name=d.name.trim();
    if(!name)return err('Ismingizni kiriting');if(!okPhone(phone))return err('Telefon raqamni +998901234567 ko\'rinishida kiriting');
    const dv=debt(phone);if(dv.length)return err(`Sizda to'lanmagan jarima bor (${som(dv.reduce((s,x)=>s+x.amount,0))}). To'langach band qilish mumkin`);
    const hs=[...sel].sort((a,b)=>a-b);
    if(hs.some(h=>slotBusy(bField,bDate,h))){sel.clear();renderBand();return err('Tanlangan vaqtlardan biri hozirgina band qilindi')}
    const email=normE(d.email);if(!okE(email))return err('Gmail manzilini to\'g\'ri kiriting (masalan ism@gmail.com)');
    pend={kind:'book',name,phone,email,hours:hs,field:bField,date:bDate};startMail()},
  'f-sms'(f,d){if(String(d.code).trim()!==pend.code)return err('Kod noto\'g\'ri');finishPend()},
};
function finishPend(){
    stopPoll();const P0=pend;pend=null;$('#modal').hidden=true;if(!P0)return;
    if(P0.kind=='cancel'){bookUpd(P0.ids,{status:'cancelled'}).then(()=>toast('Band bekor qilindi'));return}
    if(P0.kind=='team'){const t={id:uid(),...P0.team,status:'pending',agreedAt:new Date().toISOString()};appAdd(t).then(ok=>{if(!ok)return;tPhone=P0.phone;draft=null;toast('Ariza yuborildi. Admin tasdiqlagach jamoangiz Super Ligaga qo\'shiladi');renderAll()});return}
    const iso=new Date().toISOString();
    const list=P0.hours.map(h=>({id:uid(),field:P0.field,date:P0.date,hour:h,name:P0.name,phone:P0.phone,email:P0.email,price:price(h),prepaid:false,agreedAt:iso,status:'active'}));
    bookAdd(list).then(ok=>{if(!ok)return;myPhone=P0.phone;sel.clear();const hs=P0.hours;toast(`Band qilindi: ${fmtD(P0.date)}, ${hhm(hs[0])}–${hhm(hs[hs.length-1]+1)}`);renderAll()})}
const H2={
  async 'f-srvlogin'(f,d){try{const r=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:d.pass})});
    if(!r.ok)return err(r.status==429?'Juda ko\'p urinish, birozdan keyin qayta urinib ko\'ring':'Parol noto\'g\'ri');
    const j=await r.json();try{localStorage.setItem('fms-token',j.token)}catch(x){}OWNER=true;S.admin=true;navAdmin();if(LGok&&processAuto())saveLeague();renderAll();toast('Xush kelibsiz, admin!')}catch(x){err('Serverga ulanib bo\'lmadi')}},
  'f-my'(f,d){const p=normP(d.phone);if(!okPhone(p))return err('Telefon raqamni to\'g\'ri kiriting');myPhone=p;renderBand()},
  async 'f-adm'(f,d){const h=await hashPw(d.pass);const cur=pwGet();
    if(!cur){if(d.pass.length<6)return err('Parol kamida 6 belgi bo\'lsin');if(d.pass!==d.pass2)return err('Parollar bir xil emas');ls('fms-adminpw',h)}
    else if(h!==cur)return err('Parol noto\'g\'ri');
    S.admin=true;save();renderAdmin()},
  'f-match'(f,d){if(d.a==d.b)return err('Ikki xil jamoani tanlang');if(!d.date||d.date<today())return err('Sanani to\'g\'ri tanlang');
    const h=+d.time.slice(0,2),fl=+d.field;
    if(slotBusy(fl,d.date,h))return err('Bu maydon shu vaqtda band qilingan');
    S.matches.push({id:uid(),a:d.a,b:d.b,date:d.date,time:d.time,field:fl,played:false,ga:0,gb:0,goals:[],cards:[],season:S.season,round:0});
    save();toast('O\'yin qo\'shildi va maydon band qilindi');renderAll()},
  'f-res'(){const m=S.matches.find(x=>x.id==res.id);if(!m)return;
    if([...res.sa,...res.sb].some(v=>!v))return err('Har bir gol muallifini tanlang');
    if(m.final&&res.ga==res.gb)return err('Finalda durang bo\'lmaydi: penaltilar bilan birga yakuniy hisobni kiriting');
    const bad=[...res.sa,...res.sb,...res.cards.map(c=>c.player)].find(v=>isSusp(m.id,v));if(bad)return err(`${bad} bu o'yinda chetlatilgan`);
    m.ga=res.ga;m.gb=res.gb;m.played=true;m.goals=[...G(m.a,res.sa),...G(m.b,res.sb)];m.cards=res.cards.slice();
    const reds=m.cards.filter(c=>c.type=='qizil').length;res=null;processAuto();save();toast('Natija saqlandi. Jadval yangilandi'+(reds?'. Qizil kartochka olgan o\'yinchi keyingi o\'yindan avtomatik chetlatildi':''));renderAll()},
  'f-fine'(f,d){let tgt={};fineTo=d.to;
    if(d.to=='p'){const p=normP(d.phone);if(!okPhone(p))return err('Telefon raqamni to\'g\'ri kiriting');tgt={phone:p,who:p}}
    else if(d.to.startsWith('pl:')){const [,tid,ix]=d.to.split(':');const t=team(tid),pl=t&&t.players[+ix];if(!pl)return err('O\'yinchi topilmadi');tgt={team:t.id,player:pl.name,who:`${pl.name} (${t.name})`}}
    else{const t=team(d.to.slice(2));if(!t)return err('Jamoa topilmadi');tgt={team:t.id,who:t.name}}
    const amt=Math.max(0,+d.amount||0);
    S.fines.push({id:uid(),...tgt,reason:d.reason,amount:amt,paid:false,date:today()});save();toast('Jarima yozildi');renderAll()}
};
Object.assign(H,H2);
