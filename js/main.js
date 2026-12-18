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
addEventListener('hashchange',route);
route();
