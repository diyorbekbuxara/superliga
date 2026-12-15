# Super Liga — futbol musobaqalarini boshqarish tizimi

Mini-futbol ligasi va maydon band qilish uchun veb-sayt.

- **Super Liga:** jamoa arizasi (5–7 o'yinchi), jadval, turlar, final, bombardirlar, kartochkalar, qizil kartochka uchun avtomatik chetlatish, jarimalar.
- **Maydon band qilish:** Toshkentdagi 4 ta maydon, aylanib yaqinlashadigan xarita, soatlik kalendar. To'lov o'yindan keyin naqd.
- **Admin paneli:** arizalarni tasdiqlash, natija va gol mualliflarini kiritish, jarimalar, bandlar (nechidan nechigacha).
- **Qo'shimcha:** kunduzgi va tungi rejim, fasl effektlari (qor, barglar), sevimli futbolchi va klub tarkibi.

![Bosh sahifa](screenshots/bosh-sahifa.png)
![Super Liga](screenshots/super-liga.png)
![Maydon band qilish](screenshots/maydon-band-qilish.png)

## Loyiha tuzilishi

```
super-liga/
├── index.html          # sayt (HTML, CSS, JavaScript — bitta faylda)
├── firestore.rules     # Firebase server bazasi xavfsizlik qoidalari
├── server/             # o'z serveringiz uchun Node.js server (server/README.md)
├── README.md           # shu yo'riqnoma
└── screenshots/        # sayt rasmlari
```

**Texnologiyalar:** HTML5, CSS3, JavaScript (freymvorksiz), SVG grafika, Canvas animatsiya, Node.js (server, Server-Sent Events), Firebase (Firestore + Google Authentication), GitHub Pages.

**Uch xil ishlash rejimi** (sayt o'zi aniqlaydi):
1. **O'z serveringiz** — `server/` papkasidagi Node.js server orqali ochilsa. O'rnatish: [server/README.md](server/README.md).
2. **Firebase** — GitHub Pages'da, `FIREBASE_CONFIG` to'ldirilgan bo'lsa (pastdagi 2-bo'lim).
3. **Namuna** — hech biri bo'lmasa, ma'lumotlar faqat brauzerda saqlanadi.

Sayt bitta `index.html` fayldan iborat. Server yoki Firebase sozlanmasa, ma'lumotlar faqat brauzerda saqlanadi (namuna rejimi). Firebase ulansa, hamma foydalanuvchi bir xil ma'lumotni ko'radi.

---

## 1. GitHub'ga joylash

1. github.com → **New repository** → nom bering (masalan `super-liga`) → **Public**.
2. **Add file → Upload files** orqali `index.html`, `firestore.rules`, `README.md` ni yuklang → **Commit changes**.
3. **Settings → Pages** → Source: **Deploy from a branch**, branch **main**, papka **/ (root)** → **Save**.
4. 1–2 daqiqadan keyin sayt `https://FOYDALANUVCHI-NOMI.github.io/super-liga/` manzilida ochiladi.

## 2. Firebase serverini ulash (bepul)

### 2.1. Loyiha yaratish
1. https://console.firebase.google.com → **Create a project** (Google Analytics shart emas).
2. Chap menyu: **Build → Firestore Database → Create database** → joylashuvni tanlang (masalan `europe-west`) → **Production mode**.
3. **Build → Authentication → Get started → Sign-in method → Google** → **Enable** → **Save**.
4. **Authentication → Settings → Authorized domains → Add domain** → `FOYDALANUVCHI-NOMI.github.io` ni qo'shing.

### 2.2. Sozlamalarni saytga yozish
1. **Project settings** (tishli g'ildirak) → **Your apps** → **Web (`</>`)** → ilova nomini yozing → **Register app**.
2. Ko'rsatilgan `firebaseConfig` dagi qiymatlarni `index.html` boshidagi qatorga yozing:

```js
const FIREBASE_CONFIG={apiKey:"AIza...",authDomain:"loyiha.firebaseapp.com",projectId:"loyiha",appId:"1:...:web:..."};
```

Bu kalitlar maxfiy emas, ular ochiq kodda turishi normal. Himoyani Firestore qoidalari ta'minlaydi.

### 2.3. O'zingizni admin qilish
1. Faylni GitHub'ga qayta yuklang va saytni oching.
2. Yuqoridagi **«Super Liga»** logotipini ketma-ket **5 marta** bosing → **Google bilan kirish**.
3. Panelda **Sizning UID: ...** chiqadi. Uni nusxalang.
4. UID'ni ikki joyga yozing:
   - `index.html` → `const OWNER_UID="...";`
   - `firestore.rules` → `"OWNER_UID_NI_SHU_YERGA_YOZING"` o'rniga.
5. Firebase → **Firestore Database → Rules** → `firestore.rules` ichidagi matnni to'liq qo'ying → **Publish**.
6. `index.html` ni GitHub'ga qayta yuklang, saytga qayta kiring. Menyuda **Admin** chiqadi. **«Ligani boshlash»** tugmasini bosing.

## 3. Kim nima qila oladi

| Amal | Har kim | Admin (siz) |
|---|---|---|
| Maydon band qilish, o'z bandini bekor qilish | ✓ | ✓ |
| Super Ligaga ariza yuborish | ✓ | ✓ |
| Arizani tasdiqlash yoki rad etish | — | ✓ |
| Natija, gol, kartochka kiritish | — | ✓ |
| Jarima yozish, naqd to'lovni belgilash | — | ✓ |

## 4. Bilish kerak
- SMS kod hozircha **namuna**: kod ekranda ko'rsatiladi. Haqiqiy SMS uchun SMS xizmati (masalan Eskiz.uz) va server funksiyasi kerak.
- **Avtomatik natijalar** (namuna rejimi) faqat admin saytni ochganda hisoblanadi. Haqiqiy ligada admin panelidagi «Avtomatik rejim»ni o'chirib, natijalarni o'zingiz kiriting.
- Maydon nomlari va joylashuvi **taxminiy**. `index.html` dagi `FIELDS` ro'yxatida haqiqiy nom va koordinatalarga almashtiring.
- Firebase bepul tarifi kichik loyiha uchun yetarli: kuniga 50 000 o'qish va 20 000 yozish.
