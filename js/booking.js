/* booking.js — Maydon band qilish sahifasi: xarita, kun va soat tanlash, band formasi. */
/* ---------- BAND QILISH ---------- */
function renderBand(){
  const now=new Date(),isT=bDate==today();
  const days=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i);return d});
  const busy=h=>slotBusy(bField,bDate,h);const isLg=h=>S.matches.some(m=>m.field==bField&&m.date==bDate&&+m.time.slice(0,2)==h);
  const hours=Array.from({length:16},(_,i)=>i+8);
  $('#band-cal').innerHTML=`<h3>1. Maydonni va kunni tanlang</h3>
  <div class="fgrid"><div id="mapslot"></div><div class="flist">${FIELDS.map(f=>`<button type="button" data-f="${f.id}" class="fbtn ${bField==f.id?'on':''}"><b>${f.id}. ${e(f.n)}</b><small>${e(f.d)} · ${e(f.t)}</small></button>`).join('')}</div></div>
  <p class="floc">Manzil: <b>${e(fn(bField))}</b> — ${e(FIELDS.find(f=>f.id==bField).d)}, Toshkent. <a href="${gmap(FIELDS.find(f=>f.id==bField))}" target="_blank" rel="noopener">Xaritada ochish</a></p>
  <div class="pick scroll">${days.map((d,i)=>{const k=ymd(d);return `<button type="button" data-d="${k}" class="${bDate==k?'on':''}">${i==0?'Bugun':i==1?'Ertaga':WD[d.getDay()]}<small>${pad(d.getDate())}.${pad(d.getMonth()+1)}</small></button>`}).join('')}</div>
  <h3>2. Vaqtni belgilang</h3>
  <div class="slots">${hours.map(h=>{const b=busy(h),past=isT&&h<=now.getHours(),s=sel.has(h);const c=b?'busy':past?'past':s?'sel':'';
    return `<button type="button" class="slot ${c}" data-act="slot" data-h="${h}" ${b||past?'disabled':''} aria-pressed="${s}"><b>${pad(h)}:00–${pad((h+1)%24)}:00</b><span>${b?(isLg(h)?'Liga o\'yini':'Band'):past?'O\'tib ketgan':som(price(h))}</span></button>`}).join('')}</div>
  <div class="legend"><span><i style="background:var(--card);box-shadow:inset 0 0 0 2px var(--line)"></i>Bo'sh</span><span><i style="background:var(--pitch)"></i>Siz tanlagan</span><span><i style="background:color-mix(in srgb,var(--red) 25%,var(--card))"></i>Band</span></div>`;
  if(!mapEl)mapEl=buildMap();$('#mapslot').replaceWith(mapEl);updateMap();
  const hs=[...sel].sort((a,b)=>a-b),tot=hs.reduce((s,h)=>s+price(h),0);
  if(RO){$('#band-form').innerHTML=roCard('3. Band qilish','Band qilish asosiy saytda: Gmail orqali tasdiqlanadi va adminga darhol keladi. Bu oyna faqat ko\'rish uchun.')}
  else $('#band-form').innerHTML=!hs.length?`<h3>3. Ma'lumotlaringiz</h3><p class="mut" style="margin:0">Avval chap tomondan bir yoki bir nechta bo'sh vaqtni tanlang.</p>`:
  `<form id="f-book"><h3>3. Ma'lumotlaringiz</h3>
   ${hs.map(h=>`<div class="sum"><span>${e(fn(bField))} · ${fmtD(bDate)} · ${pad(h)}:00–${pad((h+1)%24)}:00</span><b>${som(price(h))}</b></div>`).join('')}
   <div class="row" style="justify-content:space-between;margin:12px 0"><span>Jami</span><span class="tot">${som(tot)}</span></div>
   <p class="paynote">Oldindan to'lov kerak emas. Maydon puli <b>o'yindan keyin, joyida naqd</b> to'lanadi.</p>
   <label>Ism va familiya<input name="name" data-bf="name" value="${e(bf.name)}" required autocomplete="name"></label>
   <label>Telefon raqam<input name="phone" data-bf="phone" value="${e(bf.phone)}" required inputmode="tel" autocomplete="tel" placeholder="+998901234567"></label>
   <label>Gmail manzili<input name="email" data-bf="email" type="email" value="${e(bf.email)}" required inputmode="email" autocomplete="email" placeholder="ism@gmail.com"></label>
   <p class="mut" style="font-size:13px;margin-top:-4px">Gmail'ingizga tasdiqlash xati keladi.</p>
   ${rulesBox()}
   <button class="btn acc" style="width:100%">Band qilish</button></form>`;
  const my=myPhone?groupB(S.bookings.filter(b=>b.phone==myPhone&&b.status=='active'&&start(b)>now)):[];
  if(RO){$('#band-my').innerHTML='';$('#band-my').hidden=true;return}
  $('#band-my').innerHTML=`<form id="f-my"><h3>Mening bandlarim</h3><div class="row"><input name="phone" value="${e(myPhone||'+998')}" inputmode="tel" style="flex:1 1 180px" aria-label="Telefon raqam"><button class="btn g2">Ko'rish</button></div></form>
  ${myPhone?(my.length?my.map(g=>{const left=(start({date:g.date,hour:g.from})-now)/36e5;return `<div class="myb"><div><b>${fmtD(g.date)} · ${hhm(g.from)}–${hhm(g.to)}</b> <span class="mut">${e(fn(g.field))}</span><br><span class="badge b-ok">Tasdiqlangan</span> <span class="mut" style="font-size:13px">${g.to-g.from} soat · ${som(g.price)}, o'yindan keyin naqd</span></div>${left>=3?`<button type="button" class="btn sm g2" data-act="cancel" data-id="${g.ids.join(',')}">Bekor qilish</button>`:'<span class="mut" style="font-size:14px">3 soatdan kam qoldi, bekor qilib bo\'lmaydi</span>'}</div>`}).join(''):'<p class="mut">Bu raqamga faol band topilmadi.</p>'):'<p class="mut" style="margin-bottom:0">Telefon raqamingizni kiriting.</p>'}`;
}
function openSms(){
  const m=$('#modal');m.hidden=false;
  m.innerHTML=`<form class="card" id="f-sms"><h3>Telefonni tasdiqlash</h3><p>${e(pend.phone)} raqamiga 4 xonali SMS kod yuborildi.</p>
  <p class="dbox">Namuna rejimi: haqiqiy SMS yuborilmaydi. Kod: <b>${pend.code}</b></p>
  <input name="code" inputmode="numeric" maxlength="4" required aria-label="SMS kod" autocomplete="one-time-code">
  <div class="row"><button class="btn acc">Tasdiqlash</button><button type="button" class="btn g2" data-act="close">Bekor qilish</button></div></form>`;
  m.querySelector('input').focus();
}

