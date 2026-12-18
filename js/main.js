/* main.js — saytni ishga tushirish: rasmlar, fasl, avtomatik liga, baza va sahifa yo'nalishi. */
applyStar();applyClub();applyLogo();
applySeason();
if(processAuto())save();
setInterval(()=>{if((MODE=='local'||(OWNER&&LGok))&&processAuto()){save();renderAll()}},60000);
(async()=>{try{
  if(window.claude&&window.claude.use){
    const db=await window.claude.use('db');
    if(db){const u=await window.claude.use('user');OWNER=(await u?.isOwner())??false;
      DB=db;MODE='db';RO=true;S.bookings=[];BK=[];setBanner("Umumiy ma'lumotlar yuklanmoqda…");navAdmin();
      subscribe(db,"Bu ko'rish nusxasi. Band qilish, ariza va Admin paneli asosiy saytda: diyorbekbuxara.github.io/superliga");renderAll();route();return}
  }
  if(location.protocol.startsWith('http')&&await initServer())return;
  if(FIREBASE_CONFIG.projectId)initFirebase();
}catch(x){}})();
/* #domla havolasi: ko'rib chiqish rejimini yoqib, Admin panelni ochadi */
const domlaLink=()=>{if(location.hash!='#domla')return false;location.replace('#admin');
  /* haqiqiy ma'lumotlar yuklanishini kutamiz (8 soniyagacha), keyin nusxasini olib admin panelni ochamiz */
  const t0=Date.now();(function wait(){if(DEMO||RO)return;if((LGok&&MODE!='local')||Date.now()-t0>8000){setTimeout(()=>{enterDemo();renderAll()},700)}else setTimeout(wait,250)})();
  route();return true};
addEventListener('hashchange',()=>{if(!domlaLink())route()});
if(!domlaLink())route();
