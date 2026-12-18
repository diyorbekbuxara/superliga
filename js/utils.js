/* utils.js — Umumiy yordamchi funksiyalar: sana, pul formati, telefon tekshiruvi, HTML'dan himoya. */
const K='fms-v1',FEE=300000;
const $=s=>document.querySelector(s);
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const addD=n=>{const d=new Date();d.setDate(d.getDate()+n);return ymd(d)};
const today=()=>ymd(new Date());
const som=n=>Number(n).toLocaleString('ru-RU')+" so'm";
const uid=()=>Math.random().toString(36).slice(2,9);
const fmtD=s=>{const [y,m,d]=s.split('-');return `${d}.${m}.${y}`};
const fmtT=iso=>{if(!iso)return '—';const d=new Date(iso);return `${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`};
const WD=['Yak','Dush','Sesh','Chor','Pay','Jum','Shan'];
const normP=p=>String(p||'').replace(/[\s()-]/g,'');
const okPhone=p=>/^\+998\d{9}$/.test(p);
const price=h=>h<18?150000:200000;
