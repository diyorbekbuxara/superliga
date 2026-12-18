/* auto-league.js — Avtomatik liga: o'yin natijalari, final va yangi mavsum. */
/* ---------- AVTOMATIK LIGA ---------- */
function pois(l){const L=Math.exp(-l);let k=0,p=1;do{k++;p*=Math.random()}while(p>L);return Math.min(k-1,12)}
function pickP(t,m){const ps=t.players.filter(p=>!isSusp(m.id,p.name));const w=ps.map(p=>p.pos=='Hujumchi'?4:p.pos=='Yarim himoyachi'?2.5:p.pos=='Himoyachi'?1:.15);let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<ps.length;i++){r-=w[i];if(r<=0)return ps[i].name}return ps[0]?.name||t.players[0].name}
function simMatch(m){const A=team(m.a),B=team(m.b);if(!A||!B)return;const sa=A.str||1,sb=B.str||1;
  m.ga=pois(2.7*sa/sb);m.gb=pois(2.7*sb/sa);
  m.goals=[...Array.from({length:m.ga},()=>({team:m.a,player:pickP(A,m)})),...Array.from({length:m.gb},()=>({team:m.b,player:pickP(B,m)}))];
  m.cards=[];const nY=Math.floor(Math.random()*3);for(let i=0;i<nY;i++){const T=Math.random()<.5?A:B;m.cards.push({team:T.id,player:pickP(T,m),type:'sariq'})}
  if(Math.random()<.06){const T=Math.random()<.5?A:B;m.cards.push({team:T.id,player:pickP(T,m),type:'qizil'})}
  if(m.final&&m.ga==m.gb)m.pen=Math.random()<.5?m.a:m.b;
  m.played=true;m.auto=true}
function ensureFinal(){
  const cm=curM(),lg=cm.filter(m=>!m.final);
  if(!lg.length||!lg.every(m=>m.played)||cm.some(m=>m.final))return false;
  const tb=table();if(tb.length<2)return false;
  const last=lg.slice().sort(byDT).slice(-1)[0].date;const d=new Date(last+'T12:00:00');d.setDate(d.getDate()+3);const day=ymd(d);
  const m={id:uid(),a:tb[0].t.id,b:tb[1].t.id,date:day,time:'20:00',field:1,played:false,ga:0,gb:0,goals:[],cards:[],season:S.season,round:99,final:true};
  S.matches.push(m);
  toast(`Final aniqlandi: ${tb[0].t.name} – ${tb[1].t.name}, ${fmtD(day)}`);return true;
}
function processAuto(){
  let ch=false;const now=new Date();
  const sim=()=>{if(!S.autoSim)return;curM().filter(m=>!m.played&&new Date(`${m.date}T${m.time}:00`)<=now).sort(byDT).forEach(m=>{simMatch(m);ch=true})};
  sim();if(ensureFinal()){ch=true;sim()}
  const fin=curM().find(m=>m.final);
  if(fin&&fin.played){const w=finWin(fin);
    S.history.push({season:S.season,champ:tn(w),fin:`${tn(fin.a)} ${fin.ga}:${fin.gb} ${tn(fin.b)}${fin.ga==fin.gb?' (pen.)':''}`,date:fin.date});
    S.season++;const sd=new Date(fin.date+'T12:00:00');sd.setDate(sd.getDate()+4);const tm=new Date();tm.setDate(tm.getDate()+1);
    genSeason(S,ymd(sd<tm?tm:sd));ch=true;toast(`${S.season-1}-mavsum chempioni: ${tn(w)}! ${S.season}-mavsum taqvimi tuzildi`)}
  return ch}
function openTeam(id){const t=team(id);if(!t)return;const tb=table(),pos=tb.findIndex(r=>r.t.id==id),row=tb[pos];
  const ms=curM().filter(m=>m.a==id||m.b==id).sort(byDT),pl=ms.filter(m=>m.played),up=ms.filter(m=>!m.played);
  const g={},cs={};pl.forEach(m=>{m.goals.filter(x=>x.team==id).forEach(x=>g[x.player]=(g[x.player]||0)+1);m.cards.filter(x=>x.team==id).forEach(x=>{cs[x.player]=cs[x.player]||{s:0,q:0};x.type=='qizil'?cs[x.player].q++:cs[x.player].s++})});
  const md=$('#modal');md.hidden=false;md.dataset.kind='team';
  md.innerHTML=`<div class="card pk" role="dialog" aria-label="${e(t.name)}"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><h3 style="margin:0;display:flex;align-items:center">${crest(t,48)}${e(t.name)}</h3><button type="button" class="xb" data-act="close" aria-label="Yopish">×</button></div>
  <div style="overflow:auto;display:grid;gap:14px">
  <div class="row" style="gap:8px">${row?`<span class="badge b-ok">${pos+1}-o'rin</span><span class="badge b-w">${row.p} ochko</span><span class="badge b-ok">${row.g} G · ${row.d} D · ${row.m} M</span><span class="badge b-ok">To'plar ${row.gf}:${row.ga}</span>`:'<span class="badge b-w">Keyingi mavsumdan o\'ynaydi</span>'}</div>
  <p class="mut" style="margin:0">Kapitan: ${e(t.captain)}</p>
  <table><thead><tr><th>№</th><th>O'yinchi</th><th>Pozitsiya</th><th>Gol</th><th>Kartochka</th></tr></thead><tbody>${t.players.map(p=>`<tr><td>${e(p.num)}</td><td><b>${e(p.name)}</b></td><td>${e(p.pos)}</td><td>${g[p.name]||0}</td><td>${cs[p.name]?`${cs[p.name].s?`<span class="badge b-w">${cs[p.name].s}</span> `:''}${cs[p.name].q?`<span class="badge b-r">${cs[p.name].q}</span>`:''}`:'—'}</td></tr>`).join('')}</tbody></table>
  ${up.length?`<div><b>Keyingi o'yin</b>${mRow(up[0])}</div>`:''}
  ${pl.length?`<div><b>So'nggi natijalar</b>${pl.slice(-4).reverse().map(mRow).join('')}</div>`:''}
  </div></div>`}
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-team]');if(!t||ev.target.closest('#modal .pk')&&false)return;openTeam(t.dataset.team)});
