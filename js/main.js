(function () {
  "use strict";
  const CFG = window.OMG_CONFIG, I18N = window.OMG_I18N, MENU = window.OMG_MENU, PLATES = window.OMG_PLATES;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------------- language ---------------- */
  let lang = "fr";
  try { lang = localStorage.getItem("omg-lang") || "fr"; } catch (e) {} // French is the original: English only if the visitor chose it
  if (!I18N[lang]) lang = "fr";
  const t = (k, vars) => {
    let s = (I18N[lang] && I18N[lang][k]) || I18N.fr[k] || k;
    if (vars) for (const v in vars) s = s.replace("{" + v + "}", vars[v]);
    return s;
  };
  const euro = (n) => new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-GB", { style: "currency", currency: "EUR" }).format(n);

  function setLang(l) {
    lang = l;
    try { localStorage.setItem("omg-lang", l); } catch (e) {}
    document.documentElement.lang = l;
    $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    renderMenu(); renderPlates(); renderGuests(); updateToday();
    refreshBookingTexts();
  }
  $$(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

  /* ---------------- burger / overlay ---------------- */
  const burger = $("#burger"), overlay = $("#menu-overlay");
  function toggleNav(open) {
    document.body.classList.toggle("nav-open", open);
    burger.setAttribute("aria-expanded", String(open));
    overlay.setAttribute("aria-hidden", String(!open));
    $(".sr-only", burger).textContent = t(open ? "nav.close" : "nav.open");
  }
  burger.addEventListener("click", () => toggleNav(!document.body.classList.contains("nav-open")));
  $$("a", overlay).forEach(a => a.addEventListener("click", () => toggleNav(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") toggleNav(false); });
  window.addEventListener("scroll", () => $("#topbar").classList.toggle("scrolled", window.scrollY > 40), { passive: true });

  /* ---------------- menu ---------------- */
  let activeTab = MENU[0].id;
  function renderMenu() {
    const tabs = $("#menu-tabs"), panels = $("#menu-panels");
    tabs.innerHTML = ""; panels.innerHTML = "";
    MENU.forEach(cat => {
      const b = document.createElement("button");
      b.type = "button"; b.role = "tab"; b.textContent = cat.tab[lang];
      b.setAttribute("aria-selected", String(cat.id === activeTab));
      b.addEventListener("click", () => { activeTab = cat.id; renderMenu(); });
      tabs.appendChild(b);
      if (cat.id !== activeTab) return;
      const p = document.createElement("div");
      p.className = "menu-panel"; p.role = "tabpanel";
      p.innerHTML = `<div class="menu-head"><h3 class="menu-cat">${cat.title[lang]}</h3><p class="menu-sub">${cat.sub[lang]}</p></div>`;
      const ul = document.createElement("ul"); ul.className = "menu-list";
      cat.items.forEach(it => {
        const li = document.createElement("li");
        if (it.star) li.className = "star";
        if (it.price != null) li.dataset.fr = it.fr;
        li.innerHTML = `<span class="dish">${it[lang]}${it.note ? `<small>${it.note[lang]}</small>` : ""}</span>
          <span class="leader" aria-hidden="true"></span>
          <span class="price">${it.price == null ? t("menu.onRequest") : euro(it.price)}</span>`;
        ul.appendChild(li);
      });
      p.appendChild(ul); panels.appendChild(p);
    });
  }

  /* ---------------- plates gallery ---------------- */
  function plateSVG(c, seed) {
    // drawn plate placeholder, varied by seed
    const r = (n) => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 * n; };
    let blobs = "";
    for (let i = 0; i < 7; i++) {
      const a = r(Math.PI * 2), d = r(38), x = 100 + Math.cos(a) * d, y = 100 + Math.sin(a) * d;
      blobs += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(10 + r(22)).toFixed(1)}" ry="${(8 + r(16)).toFixed(1)}" transform="rotate(${r(180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${c[i % c.length]}" opacity=".95"/>`;
    }
    let herbs = "";
    for (let i = 0; i < 9; i++) herbs += `<circle cx="${(70 + r(60)).toFixed(1)}" cy="${(70 + r(60)).toFixed(1)}" r="${(1.5 + r(2.5)).toFixed(1)}" fill="#3f6b2e"/>`;
    return `<svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="#dcd8cb"/>
      <circle cx="104" cy="106" r="86" fill="#000" opacity=".12"/>
      <circle cx="100" cy="100" r="86" fill="#fbf8f1"/><circle cx="100" cy="100" r="86" fill="none" stroke="#13265f" stroke-width="3"/>
      <circle cx="100" cy="100" r="62" fill="#f4efe4"/>${blobs}${herbs}</svg>`;
  }
  function renderPlates() {
    const g = $("#plates-grid");
    g.innerHTML = "";
    PLATES.forEach((p, i) => {
      const fig = document.createElement("figure");
      fig.className = "plate";
      fig.innerHTML = `<span class="photo-due">${t("pv.photoDue")}</span><div class="plate-img">${plateSVG(p.colors, i * 7919 + 17)}</div><figcaption>${p[lang]}</figcaption>`;
      const img = new Image();
      img.alt = p[lang]; img.loading = "lazy";
      img.onload = () => { const box = $(".plate-img", fig); box.innerHTML = ""; box.appendChild(img); const tag = $(".photo-due", fig); if (tag) tag.remove(); };
      img.src = `images/${p.img}.jpg`;
      g.appendChild(fig);
    });
  }

  /* ---------------- open now ---------------- */
  function updateToday() {
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Paris" }));
    const d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
    const weekday = d >= 1 && d <= 5;
    const open = weekday && m >= 450 && m < 1380;
    const kitchen = weekday && ((m >= 720 && m < 870) || (m >= 1140 && m < 1320));
    const el = $("#today-status");
    el.className = "today " + (open ? "is-open" : "is-closed");
    el.textContent = (open ? t("info.openNow") : t("info.closedNow")) + (kitchen ? " " + t("info.kitchenOpen") : "");

  }
  setInterval(updateToday, 60000);

  /* ---------------- reservations store ----------------
     Uses the Node server API (server.js) when available so bookings are
     shared between all visitors. Falls back to this browser's storage
     when the site is opened as a plain file (demo mode).              */
  const Store = {
    api: null,
    async detect() {
      if (this.api !== null) return this.api;
      try { const r = await fetch("api/health", { cache: "no-store" }); this.api = r.ok; }
      catch (e) { this.api = false; }
      if (!this.api) console.info("[OMG] API not found — demo mode: reservations saved in this browser only.");
      return this.api;
    },
    local() { try { return JSON.parse(localStorage.getItem("omg-bookings") || "[]"); } catch (e) { return []; } },
    async taken(date) {
      if (await this.detect()) {
        const r = await fetch("api/availability?date=" + date, { cache: "no-store" });
        if (!r.ok) throw new Error("net");
        return (await r.json()).taken;
      }
      const counts = {};
      this.local().filter(b => b.date === date).forEach(b => counts[b.time] = (counts[b.time] || 0) + 1);
      return Object.keys(counts).filter(k => counts[k] >= CFG.tablesPerSlot);
    },
    async book(b) {
      if (await this.detect()) {
        const r = await fetch("api/reservations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) });
        const j = await r.json().catch(() => ({}));
        if (r.status === 409) return { conflict: true };
        if (!r.ok) throw new Error(j.error || "net");
        return j;
      }
      const all = this.local();
      if (all.filter(x => x.date === b.date && x.time === b.time).length >= CFG.tablesPerSlot) return { conflict: true };
      const ref = "OMG-" + Math.random().toString(36).slice(2, 7).toUpperCase();
      all.push({ ...b, ref, createdAt: new Date().toISOString() });
      try { localStorage.setItem("omg-bookings", JSON.stringify(all)); } catch (e) {}
      return { ref };
    }
  };

  /* ---------------- booking flow ---------------- */
  const state = { guests: 2, date: "", time: "" };
  const dateInput = $("#date");
  const iso = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const parseISO = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const maxDay = new Date(today); maxDay.setDate(maxDay.getDate() + CFG.daysAhead);
  dateInput.min = iso(today); dateInput.max = iso(maxDay);
  // default: next weekday
  const def = new Date(today); while (def.getDay() === 0 || def.getDay() === 6) def.setDate(def.getDate() + 1);
  dateInput.value = state.date = iso(def);

  const fmtTime = (x) => lang === "fr" ? x.replace(":", "h") : x;
  const guestsLabel = (n) => n + " " + t(n > 1 ? "book.guestN" : "book.guest1");
  const longDate = (s) => parseISO(s).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { weekday: "long", day: "numeric", month: "long" });

  function renderGuests() {
    const g = $("#guests"); g.innerHTML = "";
    for (let i = 1; i <= CFG.maxGuests; i++) {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = i;
      b.setAttribute("aria-pressed", String(i === state.guests));
      b.setAttribute("aria-label", guestsLabel(i));
      b.addEventListener("click", () => { state.guests = i; renderGuests(); });
      g.appendChild(b);
    }
  }

  function validateDate() {
    const hint = $("#date-hint");
    hint.textContent = "";
    if (!dateInput.value) { hint.textContent = t("book.pickDate"); return false; }
    const d = parseISO(dateInput.value);
    if (d < today) { hint.textContent = t("book.past"); return false; }
    if (d > maxDay) { hint.textContent = t("book.tooFar", { n: CFG.daysAhead }); return false; }
    if (d.getDay() === 0 || d.getDay() === 6) { hint.textContent = t("book.weekend"); return false; }
    return true;
  }
  dateInput.addEventListener("change", () => { state.date = dateInput.value; validateDate(); });

  function goStep(n) {
    $$("[data-step]").forEach(f => f.hidden = Number(f.dataset.step) !== n);
    $$("[data-step-dot]").forEach(d => d.classList.toggle("on", Number(d.dataset.stepDot) <= n));
    $("#book-done").hidden = true;
    $(".steps").hidden = false;
    state.step = n;
  }
  $$("[data-back]").forEach(b => b.addEventListener("click", () => goStep(Number(b.dataset.back))));

  function isPastSlot(time) {
    if (state.date !== iso(new Date())) return false;
    const [h, m] = time.split(":").map(Number), now = new Date();
    return h * 60 + m <= now.getHours() * 60 + now.getMinutes() + 30; // 30 min notice
  }

  async function showSlots() {
    if (!validateDate()) return;
    const btn = $("#check-btn"); btn.disabled = true;
    let taken;
    try { taken = await Store.taken(state.date); }
    catch (e) { $("#date-hint").textContent = t("book.netErr"); btn.disabled = false; return; }
    btn.disabled = false;
    let freeCount = 0;
    const fill = (el, list) => {
      el.innerHTML = "";
      list.forEach(time => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "slot"; b.textContent = fmtTime(time);
        const unavailable = taken.includes(time) || isPastSlot(time);
        if (unavailable) { b.disabled = true; b.classList.add("taken"); }
        else freeCount++;
        b.addEventListener("click", () => { state.time = time; refreshBookingTexts(); goStep(3); $("#name").focus(); });
        el.appendChild(b);
      });
    };
    fill($("#slots-lunch"), CFG.lunchSlots);
    fill($("#slots-dinner"), CFG.dinnerSlots);
    refreshBookingTexts();
    if (!freeCount) { $("#date-hint").textContent = t("book.noneLeft"); return; }
    goStep(2);
  }
  $("#check-btn").addEventListener("click", showSlots);

  function refreshBookingTexts() {
    if (!state.date) return;
    $("#recap-2").textContent = t("book.recap", { g: guestsLabel(state.guests), d: longDate(state.date) });
    if (state.time) $("#recap-3").textContent = t("book.recapTime", { g: guestsLabel(state.guests), d: longDate(state.date), t: fmtTime(state.time) });
    if (state.done) $("#done-text").textContent = t("book.doneText", { g: guestsLabel(state.done.guests), d: longDate(state.done.date), t: fmtTime(state.done.time), n: state.done.name, ref: state.done.ref });
  }

  $("#book-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = $("#form-error"); err.textContent = "";
    const name = $("#name").value.trim(), phone = $("#phone").value.trim(), email = $("#email").value.trim();
    if (!name || phone.replace(/\D/g, "").length < 8 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = t("book.fill"); return; }
    const submit = $("button[type=submit]", e.target); submit.disabled = true;
    try {
      const res = await Store.book({ guests: state.guests, date: state.date, time: state.time, name, phone, email, notes: $("#notes").value.trim(), lang });
      if (res.conflict) { await showSlots(); $("#date-hint").textContent = ""; goStep(2); $("#recap-2").textContent += " — " + t("book.slotGone"); return; }
      state.done = { guests: state.guests, date: state.date, time: state.time, name, ref: res.ref };
      refreshBookingTexts();
      $$("[data-step]").forEach(f => f.hidden = true);
      $(".steps").hidden = true;
      $("#book-done").hidden = false;
    } catch (ex) { err.textContent = t("book.netErr"); }
    finally { submit.disabled = false; }
  });
  $("#book-again").addEventListener("click", () => { state.time = ""; state.done = null; e_reset(); goStep(1); });
  function e_reset() { ["name", "phone", "email", "notes"].forEach(id => $("#" + id).value = ""); }

  /* ---------------- misc ---------------- */
  $("#email-link").href = "mailto:" + CFG.email;
  $("#email-text").textContent = CFG.email;
  $("#year").textContent = new Date().getFullYear();

  // reveal on scroll
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 }) : null;
  $$(".section .wrap").forEach(el => { el.classList.add("reveal"); io ? io.observe(el) : el.classList.add("in"); });

  setLang(lang);
})();
