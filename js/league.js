/* league.js — Super Liga sahifasi: jadval, o'yinlar, bombardirlar, kartochkalar, jarimalar, ariza formasi. */
/* ---------- SUPER LIGA ---------- */
const LT=[['jadval','Jadval'],['oyinlar',"O'yinlar"],['bomb','Bombardirlar'],['kart','Kartochkalar'],['jarima','Jarimalar'],['royxat',"Ligaga qo'shilish"]];
function renderLiga(){
  $('#liga-tabs').innerHTML=LT.map(([k,v])=>`<button type="button" data-lt="${k}" class="${lt==k?'on':''}">${v}</button>`).join('');
  const b=$('#liga-body');
  const cm=curM(),lgm=cm.filter(m=>!m.final),tr=Math.max(0,...lgm.map(m=>m.round||0)),pr=Math.max(0,...lgm.filter(m=>m.played).map(m=>m.round||0));
  if(lt=='jadval')b.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:6px"><h3 style="margin:0">${S.season}-mavsum jadvali</h3><span class="badge b-ok">${pr}/${tr} tur o'tdi${cm.some(m=>m.final)?' · Final':''}</span></div>${tableHTML(table())}<p class="mut" style="margin-bottom:0">O — o'yinlar, G — g'alaba (3 ochko), D — durang (1 ochko), M — mag'lubiyat. Jamoa nomini bossangiz, uning sahifasi ochiladi.</p></div>
  ${S.history.length?`<div class="card" style="margin-top:20px"><h3>Chempionlar tarixi</h3><table><thead><tr><th>Mavsum</th><th>Chempion</th><th>Final</th><th>Tugagan</th></tr></thead><tbody>${S.history.slice().reverse().map(h=>`<tr><td>${h.season}-mavsum</td><td><b>${e(h.champ)}</b></td><td>${e(h.fin||'—')}</td><td>${fmtD(h.date)}</td></tr>`).join('')}</tbody></table></div>`:''}`;
  else if(lt=='oyinlar'){
    const rs=[...new Set(cm.map(m=>m.round||0))].sort((a,b)=>a-b);
    const nx=rs.find(r=>cm.some(m=>(m.round||0)==r&&!m.played));
    const ord=nx==null?rs.slice().reverse():[...rs.filter(r=>r>=nx),...rs.filter(r=>r<nx).reverse()];
    b.innerHTML=`<p class="mut" style="margin-top:0">${S.season}-mavsum taqvimi. Avval kelgusi turlar, keyin o'tgan turlar natijalari.</p><div class="two">${ord.map(r=>{const ms=cm.filter(m=>(m.round||0)==r).sort(byDT);const done=ms.every(m=>m.played);return `<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${r==99?'Final':r?r+'-tur':"Qo'shimcha o'yinlar"}</h3><span class="badge ${done?'b-ok':'b-w'}">${done?'Yakunlandi':'Kutilmoqda'}</span></div>${ms.map(mRow).join('')}</div>`}).join('')||'<div class="card"><p class="mut" style="margin:0">O\'yinlar yo\'q.</p></div>'}</div>`;
  }
  else if(lt=='bomb'){
    const c={};curM().filter(m=>m.played).forEach(m=>m.goals.forEach(g=>{const k=g.team+'|'+g.player;c[k]=(c[k]||0)+1}));
    const l=Object.entries(c).sort((a,b)=>b[1]-a[1]);const mx=l[0]?.[1]||1;
    b.innerHTML=`<div class="card"><h3>Bombardirlar</h3>${l.map(([k,n],i)=>{const [t,p]=k.split('|');return `<div class="bar-r"><b>${i+1}</b><div><b>${e(p)}</b> <span class="mut">· ${e(tn(t))}</span><i style="width:${n/mx*100}%"></i></div><span class="big">${n}</span></div>`}).join('')||'<p class="mut">Hali gol urilmagan.</p>'}</div>`;
  }
  else if(lt=='kart'){
    const c={};curM().filter(m=>m.played).forEach(m=>m.cards.forEach(x=>{const k=x.team+'|'+x.player;c[k]=c[k]||{s:0,q:0};x.type=='qizil'?c[k].q++:c[k].s++}));
    const l=Object.entries(c).sort((a,b)=>b[1].q-a[1].q||b[1].s-a[1].s);
    b.innerHTML=`<div class="card"><h3>Kartochkalar</h3>${l.length?`<table class="stack"><thead><tr><th>O'yinchi</th><th>Jamoa</th><th>Sariq</th><th>Qizil</th></tr></thead><tbody>${l.map(([k,v])=>{const [t,p]=k.split('|');return `<tr><td><b>${e(p)}</b></td><td>${e(tn(t))}</td><td>${v.s?`<span class="badge b-w">${v.s}</span>`:'0'}</td><td>${v.q?`<span class="badge b-r">${v.q}</span>`:'0'}</td></tr>`}).join('')}</tbody></table>`:'<p class="mut">Kartochka berilmagan.</p>'}<p class="mut" style="margin-bottom:0">Qizil kartochka olgan o'yinchi jamoasining keyingi o'yinidan avtomatik chetlatiladi.</p></div>
    <div class="card" style="margin-top:20px"><h3>Diskvalifikatsiyalar</h3>${(()=>{const sl=suspensions().slice().reverse();return sl.length?`<table class="stack"><thead><tr><th>O'yinchi</th><th>Jamoa</th><th>Sabab</th><th>O'tkazib yuboradigan o'yin</th><th>Holat</th></tr></thead><tbody>${sl.map(x=>`<tr><td><b>${e(x.player)}</b></td><td>${e(tn(x.team))}</td><td>Qizil kartochka, ${fmtD(x.from.date)}</td><td>${x.match?`${e(tn(x.match.a))} – ${e(tn(x.match.b))}, ${fmtD(x.match.date)}`:'Keyingi o\'yin hali belgilanmagan'}</td><td>${!x.match||!x.match.played?'<span class="badge b-r">Chetlatilgan</span>':'<span class="badge b-ok">O\'tkazib yubordi</span>'}</td></tr>`).join('')}</tbody></table>`:'<p class="mut" style="margin:0">Hozircha diskvalifikatsiya yo\'q.</p>'})()}</div>`;
  }
  else if(lt=='jarima'){
    const l=S.fines.filter(f=>f.team).slice().reverse();
    b.innerHTML=`<div class="card"><h3>Jamoalar jarimalari</h3>${l.length?`<table class="stack"><thead><tr><th>Sana</th><th>Jamoa</th><th>Sabab</th><th>Summa</th><th>Holat</th></tr></thead><tbody>${l.map(f=>`<tr><td>${fmtD(f.date)}</td><td><b>${e(f.who)}</b></td><td>${e(f.reason)}</td><td>${som(f.amount)}</td><td>${f.paid?'<span class="badge b-ok">To\'langan</span>':'<span class="badge b-r">To\'lanmagan</span>'}</td></tr>`).join('')}</tbody></table>`:'<p class="mut">Jarima yo\'q.</p>'}<p class="mut" style="margin-bottom:0">Jarima to'lanmaguncha jamoa o'yinga chiqa olmaydi va maydon band qila olmaydi. <a href="#qoidalar">Qoidalar</a></p></div>`;
  }
  else b.innerHTML=regHTML();
}
function rulesBox(){return `<div class="rbox"><p><b>Asosiy qoidalar:</b> butsida (tishli oyoq kiyimda) o'ynash taqiqlanadi; o'yin davomida so'kinish mumkin emas; qoidabuzarlik uchun jarima beriladi. <a href="#qoidalar">To'liq qoidalar</a></p><label class="chk"><input type="checkbox" name="agree" required> Qoidalar bilan tanishdim va ularga roziman</label></div>`}
function regHTML(){
  const info=`<div class="note">Jamoada <b>5 tadan 7 tagacha</b> o'yinchi bo'ladi · Badal: <b>${som(FEE)}</b> (namuna) · Ariza qabul qilish muddati: <b>${fmtD(S.deadline)}</b> gacha</div>`;
  const t=tPhone?S.teams.filter(x=>x.phone==tPhone).slice(-1)[0]:null;
  return info+`<div class="bgrid">${teamForm()}<div style="display:grid;gap:20px"><form class="card" id="f-tl"><h3>Arizam holati</h3><p class="mut" style="margin-top:0">Kapitan telefon raqamini kiriting.</p><div class="row"><input name="phone" value="${e(tPhone||'+998')}" inputmode="tel" style="flex:1 1 180px" aria-label="Telefon raqam"><button class="btn g2">Ko'rish</button></div></form>${tPhone?(t?teamCard(t):'<div class="card"><p class="mut" style="margin:0">Bu raqam bilan ariza topilmadi.</p></div>'):''}</div></div>`;
}
function teamCard(t){
  const st=t.status=='approved'?'<span class="badge b-ok">Super Ligaga qo\'shildi</span>':t.status=='rejected'?'<span class="badge b-r">Rad etilgan</span>':'<span class="badge b-w">Admin tasdig\'ini kutmoqda</span>';
  const d=S.fines.filter(f=>f.team==t.id&&!f.paid);
  return `<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0;display:flex;align-items:center">${crest(t,40)}${e(t.name)}</h3>${st}</div>
  <p class="mut">Kapitan: ${e(t.captain)} · O'yinchilar: ${t.players.length} ta · Qoidalarga rozilik: ${fmtT(t.agreedAt)}</p>
  ${d.length?`<div class="note" style="background:color-mix(in srgb,var(--red) 14%,var(--card))">To'lanmagan jarima: <b>${som(d.reduce((s,f)=>s+f.amount,0))}</b>. To'lanmaguncha jamoa o'yinga chiqa olmaydi.</div>`:''}
  <table class="stack"><thead><tr><th>№</th><th>O'yinchi</th><th>Pozitsiya</th></tr></thead><tbody>${t.players.map(p=>{const su=suspensions().some(x=>x.team==t.id&&x.player==p.name&&(!x.match||!x.match.played));return `<tr><td><b>${e(p.num)}</b></td><td>${e(p.name)}${su?' <span class="badge b-r">Keyingi o\'yindan chetlatilgan</span>':''}</td><td>${e(p.pos)}</td></tr>`}).join('')}</tbody></table></div>`;
}
const roCard=(t,x)=>`<div class="card"><h3>${t}</h3><p class="mut">${x}</p><a class="btn acc" href="${SITE}" target="_blank" rel="noopener" style="display:inline-block">Asosiy saytni ochish</a><p class="mut" style="font-size:13px;margin-bottom:0">diyorbekbuxara.github.io/superliga</p></div>`;
function teamForm(){
  if(RO)return roCard("Ligaga qo'shilish","Ariza asosiy saytda yuboriladi: u yerda Gmail orqali tasdiqlanadi va to'g'ridan-to'g'ri adminga boradi.");
  if(!draft)draft={name:'',cap:'',phone:'+998',email:'',players:Array.from({length:5},()=>({name:'',num:'',pos:'Hujumchi'}))};
  const n=draft.players.length;
  return `<form class="card" id="f-team"><h3>Jamoa qo'shish</h3>
  <label>Jamoa nomi<input id="tname" value="${e(draft.name)}" required maxlength="40"></label>
  <div class="two" style="gap:12px"><label>Kapitan ismi va familiyasi<input data-tf="cap" value="${e(draft.cap)}" required autocomplete="name"></label><label>Kapitan telefon raqami<input data-tf="phone" value="${e(draft.phone)}" required inputmode="tel" autocomplete="tel"></label></div>
  <label>Kapitan Gmail manzili<input data-tf="email" type="email" value="${e(draft.email||'')}" required inputmode="email" autocomplete="email" placeholder="ism@gmail.com"></label>
  <div class="row" style="margin-bottom:12px">${crest({name:draft.name||'Jamoa'},44)}<span class="mut" style="font-size:14px">Jamoa gerbi nomga qarab avtomatik chiziladi va uni o'zgartirib bo'lmaydi.</span></div>
  <p class="mut">O'yinchilar: <b>${n}</b> / 7 (kamida 5)</p>
  ${draft.players.map((p,i)=>`<div class="prow"><span class="pn">${i+1}</span><input placeholder="Ism familiya" aria-label="${i+1}-o'yinchi ismi" data-pi="${i}" data-pf="name" value="${e(p.name)}"><input placeholder="№" aria-label="Raqami" inputmode="numeric" maxlength="2" data-pi="${i}" data-pf="num" value="${e(p.num)}"><select aria-label="Pozitsiya" data-pi="${i}" data-pf="pos">${POS.map(o=>`<option${o==p.pos?' selected':''}>${o}</option>`).join('')}</select><button type="button" class="x" data-act="delp" data-i="${i}" ${n<=5?'disabled':''} aria-label="O'chirish">×</button></div>`).join('')}
  <button type="button" class="btn g2 sm" data-act="addp" ${n>=7?'disabled':''}>+ O'yinchi qo'shish</button>
  ${rulesBox()}
  <button class="btn acc">Super Ligaga ariza yuborish</button></form>`;
}

