// Oui Mon Général ! — tiny web server + reservation API (no dependencies)
// Run:  node server.js   then open http://localhost:3000
// Reservations are stored in data/reservations.json
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
// DATA_DIR lets the host point bookings at a permanent disk (e.g. Render disk mounted at /var/data)
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, "data");
fs.mkdirSync(DATA_DIR, { recursive: true });
const DB = path.join(DATA_DIR, "reservations.json");
const ADMIN_KEY = process.env.ADMIN_KEY || ""; // set to enable GET /api/reservations?key=...

// Must match js/data.js
const SLOTS = ["12:00", "12:30", "13:00", "13:30", "14:00", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"];
const TABLES_PER_SLOT = 1;
const MAX_GUESTS = 10;
const DAYS_AHEAD = 60;

const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".ico": "image/x-icon" };

function load() { try { return JSON.parse(fs.readFileSync(DB, "utf8")); } catch { return []; } }
function save(list) { const tmp = DB + ".tmp"; fs.writeFileSync(tmp, JSON.stringify(list, null, 2)); fs.renameSync(tmp, DB); }
function send(res, code, obj) { res.writeHead(code, { "Content-Type": "application/json" }); res.end(JSON.stringify(obj)); }
function parisNow() { return new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Paris" })); }
function takenFor(list, date) {
  const c = {};
  list.filter(b => b.date === date).forEach(b => (c[b.time] = (c[b.time] || 0) + 1));
  return Object.keys(c).filter(k => c[k] >= TABLES_PER_SLOT);
}
function validDate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number), day = new Date(y, m - 1, d);
  if (day.getMonth() !== m - 1) return false;
  const today = parisNow(); today.setHours(0, 0, 0, 0);
  const max = new Date(today); max.setDate(max.getDate() + DAYS_AHEAD);
  const wd = day.getDay();
  return day >= today && day <= max && wd >= 1 && wd <= 5;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  const p = url.pathname;

  if (p === "/api/health") return send(res, 200, { ok: true });

  if (p === "/api/availability" && req.method === "GET") {
    const date = url.searchParams.get("date") || "";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return send(res, 400, { error: "bad date" });
    return send(res, 200, { date, taken: takenFor(load(), date) });
  }

  if (p === "/api/reservations" && req.method === "GET") {
    if (!ADMIN_KEY || url.searchParams.get("key") !== ADMIN_KEY) return send(res, 403, { error: "forbidden" });
    return send(res, 200, load().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)));
  }

  if (p === "/api/reservations" && req.method === "POST") {
    let body = "";
    req.on("data", c => { body += c; if (body.length > 10000) req.destroy(); });
    req.on("end", () => {
      let b; try { b = JSON.parse(body); } catch { return send(res, 400, { error: "bad json" }); }
      const guests = Number(b.guests);
      const clean = (v, n) => String(v || "").trim().slice(0, n);
      const r = { date: clean(b.date, 10), time: clean(b.time, 5), guests, name: clean(b.name, 80),
        phone: clean(b.phone, 30), email: clean(b.email, 120), notes: clean(b.notes, 500), lang: clean(b.lang, 2) };
      if (!validDate(r.date) || !SLOTS.includes(r.time) || !(guests >= 1 && guests <= MAX_GUESTS) ||
          !r.name || r.phone.replace(/\D/g, "").length < 8 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email))
        return send(res, 400, { error: "invalid" });
      // Node handles this synchronously: read-check-write cannot interleave, so no double booking.
      const list = load();
      if (takenFor(list, r.date).includes(r.time)) return send(res, 409, { error: "slot taken" });
      r.ref = "OMG-" + crypto.randomBytes(3).toString("hex").toUpperCase();
      r.createdAt = new Date().toISOString();
      list.push(r); save(list);
      console.log(`[booking] ${r.ref} ${r.date} ${r.time} — ${r.guests} pers. — ${r.name}`);
      return send(res, 201, { ref: r.ref });
    });
    return;
  }

  // static files
  let file = path.normalize(path.join(ROOT, decodeURIComponent(p === "/" ? "/index.html" : p)));
  if (!file.startsWith(ROOT) || file.startsWith(path.join(ROOT, "data")) || file === __filename) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(PORT, () => console.log(`Oui Mon Général ! → http://localhost:${PORT}`));
