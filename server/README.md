# Super Liga — o'z serveringizga o'rnatish

Server Node.js'da yozilgan. Qo'shimcha kutubxona va alohida ma'lumotlar bazasi (MySQL va h.k.) kerak emas: ma'lumotlar `server/data/db.json` faylida saqlanadi. Server saytni (`index.html`) ham o'zi ko'rsatadi.

## Server nima qiladi
- Band qilish, arizalar va liga ma'lumotlarini **hamma foydalanuvchi uchun umumiy** saqlaydi.
- O'zgarishlar boshqa foydalanuvchilarga **darhol** yetib boradi (sahifani yangilash shart emas).
- **Admin** parol bilan kiradi. Parol faqat serverda turadi, sayt kodida yo'q.
- Ruxsatlar serverda tekshiriladi:
  - Har kim band qiladi va o'z bandini bekor qiladi, ariza yuboradi.
  - Natija, gol, jarima, tasdiqlash, to'lov belgisi — faqat admin.
  - Bitta vaqtni ikki kishi yoki liga o'yini bilan birga band qilib bo'lmaydi.

## 1. Kompyuterda sinab ko'rish
Node.js 18 yoki undan yangi versiya kerak: https://nodejs.org

```bash
cd superliga/server
ADMIN_PASSWORD=MeningParolim123 node server.js
```
Windows (PowerShell) uchun:
```powershell
cd superliga\server
$env:ADMIN_PASSWORD="MeningParolim123"; node server.js
```
Brauzerda http://localhost:3000 ni oching. Admin paneliga kirish: «Super Liga» logotipini 5 marta bosing → parolni kiriting → «Ligani boshlash».

## 2. VPS serverga o'rnatish (Ubuntu 22.04 / 24.04)

**Serverga ulanish:**
```bash
ssh root@SERVER_IP
```

**Node.js va git o'rnatish:**
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git
```

**Loyihani yuklab olish:**
```bash
git clone https://github.com/diyorbekbuxara/superliga.git
cd superliga/server
```

**Doim ishlab turishi uchun PM2:**
```bash
sudo npm install -g pm2
ADMIN_PASSWORD='Kuchli-Parol-2026' pm2 start server.js --name superliga
pm2 save
pm2 startup        # chiqqan buyruqni nusxalab bajaring
```
Endi sayt `http://SERVER_IP:3000` da ishlaydi (kerak bo'lsa: `sudo ufw allow 3000`).

## 3. Domen va HTTPS (tavsiya etiladi)
Admin paroli internetdan o'tadi, shuning uchun HTTPS shart.

1. Domeningizning DNS sozlamasida **A yozuvi**ni server IP manziliga yo'naltiring.
2. Nginx va bepul SSL sertifikat:
```bash
sudo apt install -y nginx certbot python3-certbot-nginx
sudo nano /etc/nginx/sites-available/superliga
```
Ichiga (`superliga.uz` o'rniga o'z domeningiz):
```nginx
server {
    listen 80;
    server_name superliga.uz;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_buffering off;          # jonli yangilanish uchun
        proxy_read_timeout 1h;
    }
}
```
```bash
sudo ln -s /etc/nginx/sites-available/superliga /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d superliga.uz
```
Shundan keyin port 3000 ni tashqaridan yopib qo'yish mumkin: `sudo ufw deny 3000`.

## 4. Yangilash va zaxira
```bash
cd ~/superliga && git pull && pm2 restart superliga     # yangi versiyani o'rnatish
cp ~/superliga/server/data/db.json ~/db-zaxira-$(date +%F).json   # zaxira nusxa
```

## Muhim
- `ADMIN_PASSWORD` kamida 8 belgi bo'lsin va uni hech kimga bermang.
- `server/data/` papkasi GitHub'ga yuklanmaydi (`.gitignore` da). Undagi `db.json` — barcha ma'lumotlar.
- SMS kod hozircha namuna. Haqiqiy SMS uchun SMS xizmati (masalan Eskiz.uz) bilan qo'shimcha kod kerak.
