/* data.js — Maydonlar, Toshkent xaritasi, jarimalar ro'yxati va namuna (demo) ma'lumotlar. */
const FIELDS=[
 {id:1,n:'Chilonzor Arena',d:'Chilonzor tumani',t:"Yopiq zal, sun'iy o't",lat:41.2757,lng:69.2036},
 {id:2,n:'Yunusobod Stadion',d:'Yunusobod tumani',t:"Ochiq, sun'iy o't, yoritilgan",lat:41.3647,lng:69.2875},
 {id:3,n:"Mirzo Ulug'bek Park",d:"Mirzo Ulug'bek tumani",t:"Ochiq, sun'iy o't",lat:41.3290,lng:69.3360},
 {id:4,n:'Sergeli Sport',d:'Sergeli tumani',t:'Yopiq zal, isitiladi',lat:41.2270,lng:69.2190}];
const fn=id=>FIELDS.find(f=>f.id==id)?.n||('Maydon '+id);
const gmap=f=>`https://www.google.com/maps/search/?api=1&query=${f.lat},${f.lng}`;
const MX=g=>(g-69.13)/.27*400,MY=a=>(41.40-a)/.20*300;
let mapEl=null,mapZoom=false,mapRot=-15;
function buildMap(){
  const d=document.createElement('div');d.className='mapbox';
  const cx=MX(69.27),cy=MY(41.305);
  d.innerHTML=`<svg viewBox="0 0 400 300" role="img" aria-label="Toshkent xaritasi, 4 ta maydon">
  <defs><clipPath id="cityc"><path d="M40 150C40 70 120 22 215 25C310 28 372 80 372 150C372 225 300 282 205 280C110 278 40 230 40 150Z"/></clipPath>
  <pattern id="blk" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><rect width="14" height="14" fill="#f4f1e6"/><rect x="1.5" y="1.5" width="11" height="11" rx="1.5" fill="#ebe5d2"/></pattern></defs>
  <g id="mapg">
   <rect x="-400" y="-300" width="1200" height="900" fill="#d5e3d0"/>
   <path d="M40 150C40 70 120 22 215 25C310 28 372 80 372 150C372 225 300 282 205 280C110 278 40 230 40 150Z" fill="url(#blk)" stroke="#c9c2a8" stroke-width="2"/>
   <g clip-path="url(#cityc)" fill="#b9d9a5" opacity=".9"><ellipse cx="150" cy="95" rx="22" ry="12"/><ellipse cx="260" cy="200" rx="26" ry="14"/><ellipse cx="300" cy="110" rx="18" ry="10"/><ellipse cx="120" cy="200" rx="16" ry="10"/></g>
   <g fill="none" stroke="#fff" stroke-linecap="round" clip-path="url(#cityc)"><path d="M40 150H372M205 25V280M70 60L340 250M80 250L330 60" stroke-width="4"/><path d="M40 110H372M40 195H372M140 25V280M275 25V280" stroke-width="2" opacity=".8"/></g>
   <path d="M70 40C120 90 150 130 175 190S230 270 260 300" fill="none" stroke="#8cc4e8" stroke-width="5" opacity=".85"/>
   <path d="M120 20C150 70 190 110 205 160S215 240 230 290" fill="none" stroke="#8cc4e8" stroke-width="3" opacity=".75"/>
   <circle cx="${cx}" cy="${cy}" r="88" fill="none" stroke="#e0b24a" stroke-width="4" opacity=".8"/>
   <circle cx="${cx}" cy="${cy}" r="40" fill="none" stroke="#e0b24a" stroke-width="2.5" opacity=".65"/>
   <text x="${cx}" y="${cy+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#6a6450">Markaz</text>
   ${FIELDS.map(f=>`<g class="pin" data-f="${f.id}" transform="translate(${MX(f.lng).toFixed(1)} ${MY(f.lat).toFixed(1)})" role="button" aria-label="${e(f.n)}"><circle class="pulse" r="9"/><g class="pin-in"><ellipse rx="7" ry="2.6" fill="rgba(0,0,0,.25)"/><path d="M0 0c-11-14-16-21-16-28a16 16 0 0 1 32 0c0 7-5 14-16 28z"/><text class="num" y="-23" text-anchor="middle" font-size="15" font-weight="800">${f.id}</text><text y="16" text-anchor="middle" font-size="12.5" font-weight="700" fill="#14201a" stroke="#fff" stroke-width="3.5" paint-order="stroke">${e(f.d.replace(' tumani',''))}</text></g></g>`).join('')}
  </g></svg>
  <div class="mapcard" aria-live="polite"></div>
  <button type="button" class="mapall" data-act="mapall">Butun shahar</button>`;
  return d;
}
function updateMap(){
  if(!mapEl)return;const f=FIELDS.find(x=>x.id==bField),svg=mapEl.querySelector('svg'),g=mapEl.querySelector('#mapg');
  mapEl.querySelectorAll('.pin').forEach(p=>p.classList.toggle('on',+p.dataset.f==bField));
  void mapEl.offsetWidth;
  if(mapZoom){g.style.transform=`translate(200px,112px) rotate(${mapRot}deg) scale(2.2) translate(${-MX(f.lng)}px,${-MY(f.lat)}px)`;svg.classList.add('z')}
  else{g.style.transform='translate(0px,0px) rotate(0deg) scale(1) translate(0px,0px)';svg.classList.remove('z')}
  const c=mapEl.querySelector('.mapcard');c.innerHTML=mapZoom?`<b>${f.id}. ${e(f.n)}</b>${e(f.d)} · ${e(f.t)}`:'<b>Toshkentdagi 4 ta maydon</b>Belgini yoki ro\'yxatdagi nomni bosing';
  c.classList.remove('in');void c.offsetWidth;c.classList.add('in');
}
const POS=['Darvozabon','Himoyachi','Yarim himoyachi','Hujumchi'];
const FR=[["Butsida (tishli oyoq kiyimda) o'ynash",50000],["So'kinish (takroriy)",30000],["Janjal yoki urishish",200000],["Hakamga hurmatsizlik",100000],["Maydonda chekish yoki spirtli ichimlik",50000],["Band qilib kelmaslik",50000],["Jihozlarga zarar yetkazish",0],["Boshqa",0]];

function P(l){return l.map((n,i)=>({name:n,num:[1,4,5,7,9,10,11][i],pos:i==0?'Darvozabon':i<3?'Himoyachi':i<5?'Yarim himoyachi':'Hujumchi'}))}
function G(team,l){return l.map(p=>({team,player:p}))}
function seed(){
  const iso=new Date().toISOString();
  const teams=[
    {id:'t1',name:'Chilonzor Lochinlari',captain:'Aziz Karimov',phone:'+998901112233',players:P(['Aziz Karimov','Bekzod Tursunov','Sardor Aliyev','Jasur Rahimov','Otabek Nazarov','Diyor Qodirov'])},
    {id:'t2',name:'Yunusobod Burgutlari',captain:'Javohir Ergashev',phone:'+998902223344',players:P(['Javohir Ergashev','Shoxrux Mirzayev',"Ulug'bek Sobirov",'Doniyor Xolmatov','Islom Yusupov'])},
    {id:'t3',name:'Sergeli Yulduzlari',captain:'Farrux Toshev',phone:'+998903334455',players:P(['Farrux Toshev','Sanjar Umarov','Akmal Hasanov','Nodir Ismoilov','Behruz Saidov','Mironshoh Valiyev','Temur Abdullayev'])},
    {id:'t4',name:'Olmazor Sherlari',captain:"Rustam Jo'rayev",phone:'+998904445566',players:P(["Rustam Jo'rayev",'Alisher Normatov','Eldor Bakirov','Komil Sharipov','Lazizbek Ortiqov','Zafar Raxmonov'])},
    {id:'t5',name:'Mirobod Shunqorlari',captain:"Asadbek Po'latov",phone:'+998905556677',players:P(["Asadbek Po'latov",'Muhammadali Qosimov','Abdulaziz Rasulov','Husan Fayziyev','Shahzod Karimov'])},
    {id:'t6',name:'Yakkasaroy Arslonlari',captain:'Sherzod Nurmatov',phone:'+998906667788',players:P(['Sherzod Nurmatov','Bobur Ismoilov','Jahongir Tojiyev','Sanjarbek Olimov','Ozodbek Rahmatov','Firdavs Ergashev'])},
    {id:'t7',name:"Uchtepa Qirg'iylari",captain:'Muhammadyusuf Aliyev',phone:'+998907778899',players:P(['Muhammadyusuf Aliyev','Abror Xasanov','Elbek Mamatov','Ravshan Usmonov',"Dilshod Yo'ldoshev"])},
    {id:'t8',name:'Bektemir Barslari',captain:'Nurbek Saidov',phone:'+998908889900',players:P(['Nurbek Saidov','Asliddin Qurbonov','Mansur Hamidov','Xurshid Tursunov','Ilyos Bozorov','Kamron Musayev'])},
    {id:'t9',name:"Yashnobod Bo'rilari",captain:'Odil Rasulov',phone:'+998909990011',players:P(['Odil Rasulov','Jamshid Normurodov','Bekhruz Fozilov','Sarvar Ahmedov',"Umid Jo'rayev",'Sardorbek Valiev',"Azizbek To'xtayev"])},
    {id:'t10',name:'Shayxontohur Chaqmoqlari',captain:'Islombek Karimov',phone:'+998901230099',players:P(['Islombek Karimov','Mirjalol Qosimov','Doston Hamroyev','Abdulla Nabiyev','Behzod Sultonov'])}
  ].map((t,i)=>({status:'approved',agreedAt:iso,str:[1.15,1.1,.95,1,.9,1.05,.9,1,.95,.85][i],...t}));
  const B=(f,dd,h,name,phone,pp=false)=>({id:uid(),field:f,date:addD(dd),hour:h,name,phone,price:price(h),prepaid:pp,agreedAt:iso,status:'active'});
  const bookings=[B(1,0,18,'Sherzod Aminov','+998911234567'),B(2,0,18,'Bobur Hakimov','+998935557788',false),B(1,1,21,'Ilhom Saidov','+998977001122'),B(2,1,18,'Bobur Hakimov','+998935557788'),
    B(3,0,21,'Akmal Yo\'ldoshev','+998946667788'),B(4,0,21,'Rustam Qodirov','+998977778899'),B(4,1,20,'Rustam Qodirov','+998977778899')];
  const fines=[{id:'f1',team:'t2',who:'Yunusobod Burgutlari',reason:"Butsida (tishli oyoq kiyimda) o'ynash",amount:50000,paid:false,date:addD(-8)},
    {id:'f2',team:'t3',who:'Sergeli Yulduzlari',reason:'Hakamga hurmatsizlik',amount:100000,paid:true,date:addD(-4)}];
  const st={v:4,deadline:addD(10),teams,matches:[],bookings,fines,admin:false,season:1,history:[],autoSim:true};
  genSeason(st,addD(-12));
  return st;
}
function genSeason(st,startYmd){
  const ids=st.teams.filter(t=>t.status=='approved').map(t=>t.id);if(ids.length<2)return;
  if(ids.length%2)ids.push(null);
  const n=ids.length,rounds=n-1,half=n/2,arr=ids.slice();
  const SL=[[1,'19:00'],[2,'19:00'],[3,'19:00'],[4,'19:00'],[1,'20:00'],[2,'20:00'],[3,'20:00'],[4,'20:00'],[1,'21:00'],[2,'21:00']];
  for(let r=0;r<rounds;r++){
    const d=new Date(startYmd+'T12:00:00');d.setDate(d.getDate()+r*3);const day=ymd(d);let k=0;
    for(let i=0;i<half;i++){let a=arr[i],b=arr[n-1-i];if(!a||!b)continue;if(r%2)[a,b]=[b,a];
      const [f,time]=SL[k++%SL.length];
      st.matches.push({id:uid(),a,b,date:day,time,field:f,played:false,ga:0,gb:0,goals:[],cards:[],season:st.season,round:r+1});
    }
    arr.splice(1,0,arr.pop());
  }
}
