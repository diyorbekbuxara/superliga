// Super Liga — server qismi (Node.js 18+, qo'shimcha kutubxonasiz).
// Ishga tushirish:  ADMIN_PASSWORD=maxfiyParol node server.js
// Ma'lumotlar server/data/db.json faylida saqlanadi.
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = +process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const ROOT = path.resolve(__dirname, '..');            // index.html shu yerda
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const MAX_BODY = 512 * 1024;

if (!ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) {
  console.error('XATO: ADMIN_PASSWORD kamida 8 belgidan iborat bo\'lishi kerak.\n' +
    'Masalan:  ADMIN_PASSWORD=MeningParolim123 node server.js');
  process.exit(1);
}

/* ---------- Ma'lumotlar bazasi (JSON fayl) ---------- */
fs.mkdirSync(DATA_DIR, { recursive: true });
let db = { docs: {}, tokens: {} };
try { db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); db.docs ||= {}; db.tokens ||= {}; } catch (_) {}
let saveTimer = null;
function persist() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const tmp = DB_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(db));
    fs.renameSync(tmp, DB_FILE);               // atomik yozish
  }, 150);
}

/* ---------- Jonli yangilanish (Server-Sent Events) ---------- */
const clients = new Set();
function broadcast(p) {
  const msg = `data: ${JSON.stringify({ path: p })}\n\n`;
  for (const res of clients) res.write(msg);
}
setInterval(() => { for (const res of clients) res.write(': ping\n\n'); }, 25000);

/* ---------- Yordamchilar ---------- */
const SEG = /^[A-Za-z0-9_-]{1,64}$/;
const COLLECTIONS = new Set(['league', 'bookings', 'apps', 'photos']);   // photos: futbolchi fon rasmlari (faqat admin)
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
function send(res, code, body, headers = {}) {
  const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers };
  res.writeHead(code, h);
  res.end(body === undefined ? '' : JSON.stringify(body));
}
function readBody(req) {
  return new Promise((ok, no) => {
    let size = 0; const parts = [];
    req.on('data', c => { size += c.length; if (size > MAX_BODY) { no(Object.assign(new Error('katta'), { code: 413 })); req.destroy(); } else parts.push(c); });
    req.on('end', () => { try { ok(parts.length ? JSON.parse(Buffer.concat(parts).toString('utf8')) : {}); } catch (e) { no(Object.assign(e, { code: 400 })); } });
    req.on('error', no);
  });
}
function isOwner(req) {
  const m = /^Bearer ([a-f0-9]{64})$/.exec(req.headers.authorization || '');
  if (!m) return false;
  const t = db.tokens[m[1]];
  return !!t && t > Date.now();
}
function safeEqual(a, b) {
  const x = crypto.createHash('sha256').update(String(a)).digest();
  const y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}

/* ---------- Ruxsat qoidalari ---------- */
// league: hamma o'qiydi, faqat admin yozadi.
// bookings: hamma band qiladi va o'z bandini bekor qiladi; to'lov belgisi va o'chirish — admin.
// apps: hamma ariza yuboradi; ko'rib chiqish — admin.
function allowed(op, col, oldDoc, newDoc, owner) {
  if (owner) return true;
  if (col === 'league' || col === 'photos') return false;
  if (col === 'bookings') {
    if (op === 'set') return !oldDoc && isObj(newDoc) &&
      ['field', 'date', 'hour', 'name', 'phone'].every(k => newDoc[k] !== undefined) &&
      newDoc.status === 'active' && newDoc.prepaid === false &&
      Number.isInteger(newDoc.hour) && newDoc.hour >= 0 && newDoc.hour <= 23 &&
      /^\+998\d{9}$/.test(String(newDoc.phone)) && String(newDoc.name).length <= 80;
    if (op === 'update') return !!oldDoc && isObj(newDoc) &&
      Object.keys(newDoc).length === 1 && newDoc.status === 'cancelled';
    return false;
  }
  if (col === 'apps') {
    return op === 'set' && !oldDoc && isObj(newDoc) && newDoc.status === 'pending' &&
      Array.isArray(newDoc.players) && newDoc.players.length >= 5 && newDoc.players.length <= 7;
  }
  return false;
}
// Bitta vaqtni ikki kishi band qilmasin.
function slotTaken(b) {
  const lg = db.docs['league/state'];
  const match = lg && Array.isArray(lg.matches) && lg.matches.some(m =>
    m.field === b.field && m.date === b.date && parseInt(String(m.time), 10) === b.hour && (m.season || 1) >= (lg.season || 1) - 1);
  return match || Object.entries(db.docs).some(([k, v]) => k.startsWith('bookings/') && v.status === 'active' &&
    v.field === b.field && v.date === b.date && v.hour === b.hour);
}

/* ---------- Oddiy so'rov cheklovi ---------- */
const hits = new Map();
function limited(req) {
  const ip = req.headers['x-forwarded-for']?.split(',')[0].trim() || req.socket.remoteAddress;
  const now = Date.now(), w = hits.get(ip) || [];
  const recent = w.filter(t => now - t < 60000); recent.push(now); hits.set(ip, recent);
  return recent.length > 120;
}

/* ---------- Statik fayllar ---------- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.md': 'text/markdown; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
function serveStatic(req, res, url) {
  let rel = decodeURIComponent(url.pathname);
  if (rel === '/' ) rel = '/index.html';
  const allowedPath = rel === '/index.html' || /^\/screenshots\/[A-Za-z0-9_-]+\.png$/.test(rel)
    || /^\/css\/[A-Za-z0-9_-]+\.css$/.test(rel) || /^\/js\/[A-Za-z0-9_-]+\.js$/.test(rel);
  if (!allowedPath) return send(res, 404, { error: 'topilmadi' });
  const file = path.join(ROOT, rel);
  fs.readFile(file, (err, buf) => {
    if (err) return send(res, 404, { error: 'topilmadi' });
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin' });
    res.end(buf);
  });
}

/* ---------- API ---------- */
async function api(req, res, url) {
  const parts = url.pathname.split('/').filter(Boolean).slice(1);   // ['doc','bookings','abc']
  const owner = isOwner(req);

  if (parts[0] === 'ping') return send(res, 200, { app: 'superliga', ok: true });
  if (parts[0] === 'me') return send(res, 200, { owner });

  if (parts[0] === 'login' && req.method === 'POST') {
    if (limited(req)) return send(res, 429, { error: 'juda ko\'p urinish' });
    const body = await readBody(req);
    await new Promise(r => setTimeout(r, 400));                       // taxmin qilishni sekinlashtirish
    if (!safeEqual(body.password || '', ADMIN_PASSWORD)) return send(res, 403, { error: 'parol noto\'g\'ri' });
    const token = crypto.randomBytes(32).toString('hex');
    db.tokens[token] = Date.now() + 30 * 864e5;                        // 30 kun
    for (const [k, v] of Object.entries(db.tokens)) if (v < Date.now()) delete db.tokens[k];
    persist();
    return send(res, 200, { token });
  }
  if (parts[0] === 'logout' && req.method === 'POST') {
    const m = /^Bearer ([a-f0-9]{64})$/.exec(req.headers.authorization || '');
    if (m) { delete db.tokens[m[1]]; persist(); }
    return send(res, 200, { ok: true });
  }

  if (parts[0] === 'events') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' });
    res.write('retry: 3000\n\n');
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }

  if (parts[0] === 'col' && parts.length === 2 && req.method === 'GET') {
    const col = parts[1];
    if (!COLLECTIONS.has(col)) return send(res, 404, { error: 'topilmadi' });
    const list = Object.entries(db.docs).filter(([k]) => k.startsWith(col + '/'))
      .map(([k, v]) => ({ id: k.slice(col.length + 1), data: v }));
    return send(res, 200, list);
  }

  if (parts[0] === 'doc' && parts.length === 3) {
    const [, col, id] = parts;
    if (!COLLECTIONS.has(col) || !SEG.test(id)) return send(res, 400, { error: 'noto\'g\'ri yo\'l' });
    const key = col + '/' + id, old = db.docs[key];

    if (req.method === 'GET') return old ? send(res, 200, old) : send(res, 404, { error: 'topilmadi' });
    if (limited(req)) return send(res, 429, { error: 'juda ko\'p so\'rov' });

    if (req.method === 'PUT') {
      const body = await readBody(req);
      if (!isObj(body)) return send(res, 400, { error: 'obyekt kerak' });
      if (!allowed('set', col, old, body, owner)) return send(res, 403, { error: 'ruxsat yo\'q' });
      if (col === 'bookings' && !old && slotTaken(body)) return send(res, 409, { error: 'bu vaqt band' });
      db.docs[key] = body; persist(); broadcast(key);
      return send(res, 200, { ok: true });
    }
    if (req.method === 'PATCH') {
      const body = await readBody(req);
      if (!old) return send(res, 404, { error: 'topilmadi' });
      if (!allowed('update', col, old, body, owner)) return send(res, 403, { error: 'ruxsat yo\'q' });
      db.docs[key] = { ...old, ...body }; persist(); broadcast(key);
      return send(res, 200, { ok: true });
    }
    if (req.method === 'DELETE') {
      if (!allowed('delete', col, old, null, owner)) return send(res, 403, { error: 'ruxsat yo\'q' });
      delete db.docs[key]; persist(); broadcast(key);
      return send(res, 200, { ok: true });
    }
  }
  return send(res, 404, { error: 'topilmadi' });
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error: 'ruxsat etilmagan' });
    serveStatic(req, res, url);
  } catch (e) {
    send(res, e.code === 413 ? 413 : e.code === 400 ? 400 : 500, { error: 'xato' });
  }
}).listen(PORT, () => console.log(`Super Liga serveri ishga tushdi: http://localhost:${PORT}`));
