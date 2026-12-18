/* render-common.js — Umumiy ko'rinishlar: turnir jadvali, jamoa gerblari, diskvalifikatsiya, bosh sahifa. */
function table(){
  const r={},cm=curM(),ids=new Set(cm.flatMap(m=>[m.a,m.b]));
  S.teams.filter(t=>t.status=='approved'&&(ids.has(t.id)||!cm.length)).forEach(t=>r[t.id]={t,o:0,g:0,d:0,m:0,gf:0,ga:0,p:0});
  cm.filter(m=>m.played&&!m.final).forEach(m=>{const A=r[m.a],B=r[m.b];if(!A||!B)return;A.o++;B.o++;A.gf+=m.ga;A.ga+=m.gb;B.gf+=m.gb;B.ga+=m.ga;
    if(m.ga>m.gb){A.g++;B.m++;A.p+=3}else if(m.ga<m.gb){B.g++;A.m++;B.p+=3}else{A.d++;B.d++;A.p++;B.p++}});
  return Object.values(r).sort((x,y)=>y.p-x.p||(y.gf-y.ga)-(x.gf-x.ga)||y.gf-x.gf);
}
const BC=['#2c55d6','#c8102e','#0d8a4f','#7b3fc4','#d97706','#0e7490','#be185d','#4d7c0f'];
const CP=[['#0b3d91','#ffd23f'],['#b3122e','#ffffff'],['#0d6b3f','#f2c14e'],['#5b2a86','#f4f4f4'],['#111827','#e8a33a'],['#0e7490','#fde68a'],['#9a3412','#fef3c7'],['#1e3a8a','#ef4444']];
const ICO={bird:'<path d="M5 17c4-6 8-6 11-2 3-4 7-4 11 2-4-2-7-1-9 3h-4c-2-4-5-5-9-3z" fill="#fff"/><circle cx="16" cy="13" r="2" fill="#fff"/>',
 star:'<path d="M16 7l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6-4.5-4.1 6-.7z" fill="#fff"/>',
 crown:'<path d="M7 22l-1-11 5.5 4.5L16 8l4.5 7.5L26 11l-1 11z" fill="#fff"/><rect x="7" y="23" width="18" height="2.6" rx="1" fill="#fff"/>',
 ball:'<circle cx="16" cy="16" r="8" fill="#fff"/><path d="M16 11.5l3.6 2.6-1.4 4.2h-4.4l-1.4-4.2z" fill="#111"/>'};
function crest(t,sz=30){
  const TL=t.id&&typeof phGet=='function'?phGet('team_'+t.id):null;
  if(TL)return `<img class="crest" src="${TL}" width="${sz}" height="${sz}" alt="" style="width:${sz}px;height:${sz}px;object-fit:contain">`;
  if(t.logo)return `<img class="crest" src="${t.logo}" width="${sz}" height="${sz}" alt="" style="width:${sz}px;height:${sz}px;object-fit:cover;border-radius:50%;background:#fff">`;
  let h=0;for(const ch of t.name)h=(h*17+ch.charCodeAt(0))>>>0;const [a,b]=CP[h%CP.length];const n=norm(t.name);
  const ic=/lochin|burgut|shunqor|qirg|qush|ukki/.test(n)?'bird':/yulduz|star/.test(n)?'star':/sher|arslon|qoplon|bars/.test(n)?'crown':'ball';
  const id='cr'+h.toString(36)+sz;
  return `<svg class="crest" width="${sz}" height="${Math.round(sz*1.12)}" viewBox="0 0 32 36" aria-hidden="true"><defs><clipPath id="${id}"><path d="M16 1L30 6v11c0 9-6 15-14 18C8 32 2 26 2 17V6z"/></clipPath></defs><g clip-path="url(#${id})"><rect width="32" height="36" fill="${a}"/><path d="M0 26L32 14v6L0 32z" fill="${b}" opacity=".9"/></g><path d="M16 1L30 6v11c0 9-6 15-14 18C8 32 2 26 2 17V6z" fill="none" stroke="${b}" stroke-width="1.6"/>${ICO[ic]}</svg>`;
}
const bdg=t=>crest(t);
function formH(id){const l=curM().filter(m=>m.played&&(m.a==id||m.b==id)).sort(byDT).slice(-5);if(!l.length)return '<span class="mut">—</span>';return `<span class="frm">${l.map(m=>{const gf=m.a==id?m.ga:m.gb,ga=m.a==id?m.gb:m.ga,r=gf>ga?'G':gf<ga?'M':'D';return `<i class="f${r}" title="${e(tn(m.a))} ${m.ga}:${m.gb} ${e(tn(m.b))}">${r}</i>`}).join('')}</span>`}
let tv='night';
function applyTv(){const r=document.documentElement;r.classList.remove('tv-night','tv-gold','tv-green');r.classList.add('tv-'+tv);r.style.colorScheme=tv=='night'?'dark':'light';const dn=$('#dn');if(dn){const n=tv=='night';dn.setAttribute('aria-label',n?'Kunduzgi rejimga o\'tish':'Tungi rejimga o\'tish');dn.title=n?'Kunduzgi rejim':'Tungi rejim';dn.innerHTML=n?'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="#ffd23f"/><g stroke="#ffd23f" stroke-width="2" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g></svg><span>Kunduzgi</span>':'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="#cfe0ff"/></svg><span>Tungi</span>'}const w=$('#tvsw');if(w)w.innerHTML='<span>Sayt dizayni:</span>'+TV.map(([k,v,g])=>`<button type="button" data-tv="${k}" class="${tv==k?'on':''}"><i style="background:${g}"></i>${v}</button>`).join('')}
const TV=[['night','Yulduzli kecha','linear-gradient(135deg,#1c3a9e,#050a24)'],['gold','Oltin final','linear-gradient(135deg,#f0cf5e,#16120a)'],['green','Yashil maydon','linear-gradient(135deg,#16924f,#0a4729)']];
document.addEventListener('click',ev=>{if(!ev.target.closest('#dn'))return;tv=tv=='night'?'green':'night';try{localStorage.setItem('fms-mode',tv=='night'?'night':'day')}catch(x){}applyTv();if(typeof applySeason=='function')applySeason();renderAll()});
function tableHTML(rows,short){
  if(!rows.length)return '<p class="mut">Hali tasdiqlangan jamoa yo\'q.</p>';
  if(short)return `<table><thead><tr><th>#</th><th>Jamoa</th><th>O'yin</th><th>Ochko</th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${i+1}</td><td style="white-space:nowrap"><button type="button" class="tl" data-team="${r.t.id}">${bdg(r.t)}<b>${e(r.t.name)}</b></button></td><td>${r.o}</td><td class="pts">${r.p}</td></tr>`).join('')}</tbody></table>`;
  return `<div class="scroll"><table><thead><tr><th>#</th><th>Jamoa</th><th>O</th><th>G</th><th>D</th><th>M</th><th>To'plar</th><th>Farq</th><th>Ochko</th><th>Shakl</th></tr></thead><tbody>${rows.map((r,i)=>`<tr class="${i<2?'z1':''}"><td>${i+1}</td><td style="white-space:nowrap"><button type="button" class="tl" data-team="${r.t.id}">${bdg(r.t)}<b>${e(r.t.name)}</b></button></td><td>${r.o}</td><td>${r.g}</td><td>${r.d}</td><td>${r.m}</td><td>${r.gf}:${r.ga}</td><td>${r.gf-r.ga>0?'+':''}${r.gf-r.ga}</td><td class="pts">${r.p}</td><td>${formH(r.t.id)}</td></tr>`).join('')}</tbody></table></div><div class="zl"><span>Finalga yo'llanma (1–2 o'rin)</span></div>`;
}
function plStat(tid,name){const o={g:0,y:0,r:0,f:0,susp:false};curM().filter(m=>m.played).forEach(m=>{m.goals.forEach(g=>{if(g.team==tid&&g.player==name)o.g++});m.cards.forEach(c=>{if(c.team==tid&&c.player==name)c.type=='qizil'?o.r++:o.y++})});
  S.fines.forEach(f=>{if(f.team==tid&&f.player==name&&!f.paid)o.f+=f.amount});o.susp=suspensions().some(x=>x.team==tid&&x.player==name&&(!x.match||!x.match.played));return o}
function suspensions(){
  const out=[];const all=S.matches.slice().sort(byDT);
  all.filter(m=>m.played).forEach(m=>m.cards.filter(c=>c.type=='qizil').forEach(c=>{
    const nx=all.find(n=>n.id!=m.id&&(n.a==c.team||n.b==c.team)&&(n.date+n.time)>(m.date+m.time));
    out.push({player:c.player,team:c.team,from:m,match:nx||null});
  }));
  return out;
}
const suspIn=(mid)=>suspensions().filter(x=>x.match&&x.match.id==mid);
const isSusp=(mid,player)=>suspIn(mid).some(x=>x.player==player);
const mRow=m=>`<div class="match${m.final?' fin':''}"><span class="md">${m.final?'<b class="finl">FINAL</b> · ':m.round?m.round+'-tur · ':''}${fmtD(m.date)} · ${e(m.time)} · ${e(fn(m.field))}</span><div class="mt"><b data-team="${m.a}" class="tl">${team(m.a)?crest(team(m.a),24):''}${e(tn(m.a))}</b><span class="sc">${m.played?m.ga+' : '+m.gb:'vs'}</span><b data-team="${m.b}" class="tl">${e(tn(m.b))}${team(m.b)?crest(team(m.b),24):''}</b></div>${m.final&&m.played&&m.ga==m.gb&&m.pen?`<span class="md">Penaltilar seriyasida ${e(tn(m.pen))} g'olib</span>`:''}${m.played&&m.goals.length?`<span class="md">Gollar: ${m.goals.map(g=>e(g.player)).join(', ')}</span>`:''}${!m.played&&suspIn(m.id).length?`<span class="susp">Chetlatilgan: ${suspIn(m.id).map(x=>`${e(x.player)} (${e(tn(x.team))})`).join(', ')}</span>`:''}</div>`;

function renderHome(){
  const up=curM().filter(m=>!m.played).sort(byDT).slice(0,4);
  $('#liga-top').innerHTML=`<div class="card"><h3>Yaqin o'yinlar</h3>${up.length?up.map(mRow).join(''):'<p class="mut">Hozircha rejalashtirilgan o\'yin yo\'q.</p>'}</div>
  <div class="card"><h3>Jadval yetakchilari</h3>${tableHTML(table().slice(0,4),true)}<button type="button" data-lt="jadval" class="lnk" style="background:none;border:0;cursor:pointer;padding:0;font:inherit;font-weight:700">To'liq jadval →</button></div>`;
}

