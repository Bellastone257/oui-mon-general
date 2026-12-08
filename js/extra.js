/* Interactive extras: l'addition, flip cards, live status, chalk writing, progress bar */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const L = () => (document.documentElement.lang === "en" ? "en" : "fr");
  const euro = (n) => new Intl.NumberFormat(L() === "fr" ? "fr-FR" : "en-GB", { style: "currency", currency: "EUR" }).format(n);
  const T = {
    fr: {
      add: "Ajouter", added: "Ajouté !", addAll: "Tout ajouter à l'addition", total: "Total",
      bill: "L'addition", billEmpty: "Rien pour l'instant. Touchez + à côté d'un plat.",
      billNote: "Estimation pour vous faire une idée : on ne commande pas en ligne. Montrez-la au serveur, ou réservez.",
      billClear: "Tout effacer", billBook: "Réserver une table", close: "Fermer", flip: "Touchez pour le prix",
      st: {
        lunch: m => `Service du midi · encore ${m}`, dinner: m => `Service du soir · encore ${m}`,
        open: n => `Brasserie ouverte · cuisine dans ${n}`, openLate: "Brasserie ouverte jusqu'à 23h",
        before: "Fermé · ouvre à 7h30", night: d => `Fermé · réouvre ${d} 7h30`, weekend: "Fermé le week-end · réouvre lundi 7h30",
        tomorrow: "demain", monday: "lundi"
      }
    },
    en: {
      add: "Add", added: "Added!", addAll: "Add all to the bill", total: "Total",
      bill: "The bill", billEmpty: "Nothing yet. Tap + next to a dish.",
      billNote: "An estimate to give you an idea: no online ordering. Show it to your server, or book a table.",
      billClear: "Clear all", billBook: "Book a table", close: "Close", flip: "Tap for the price",
      st: {
        lunch: m => `Lunch service · ${m} left`, dinner: m => `Dinner service · ${m} left`,
        open: n => `Brasserie open · kitchen in ${n}`, openLate: "Brasserie open until 11pm",
        before: "Closed · opens at 7:30am", night: d => `Closed · reopens ${d} 7:30am`, weekend: "Closed at weekends · reopens Monday 7:30am",
        tomorrow: "tomorrow", monday: "Monday"
      }
    }
  };
  const t = k => T[L()][k];

  /* ---------- menu lookup (real prices from data.js) ---------- */
  const ALL = [];
  OMG_MENU.forEach(c => c.items.forEach(it => { if (it.price != null) ALL.push(it); }));
  const find = fr => ALL.find(it => it.fr.startsWith(fr));

  /* ---------- l'addition ---------- */
  let bill = [];
  try { bill = JSON.parse(localStorage.getItem("omg-bill") || "[]"); } catch (e) {}
  const save = () => { try { localStorage.setItem("omg-bill", JSON.stringify(bill)); } catch (e) {} };
  function addToBill(it) {
    const row = bill.find(b => b.fr === it.fr);
    row ? row.q++ : bill.push({ fr: it.fr, en: it.en, price: it.price, q: 1 });
    save(); renderBill(true);
  }
  function renderBill(bump) {
    const n = bill.reduce((a, b) => a + b.q, 0), sum = bill.reduce((a, b) => a + b.q * b.price, 0);
    const fab = $("#bill-fab");
    fab.innerHTML = `<span class="bf-ico" aria-hidden="true">🧾</span> ${t("bill")}${n ? ` <b>${n}</b> · ${euro(sum)}` : ""}`;
    fab.hidden = n === 0 && !$("#bill").classList.contains("on");
    if (bump) { fab.classList.remove("bump"); void fab.offsetWidth; fab.classList.add("bump"); }
    const list = $("#bill-list");
    list.innerHTML = n ? bill.map((b, i) => `<li><span class="q">
        <button type="button" data-dec="${i}" aria-label="−">−</button>${b.q}<button type="button" data-inc="${i}" aria-label="+">+</button></span>
        <span class="nm">${b[L()]}</span><span class="pr">${euro(b.q * b.price)}</span></li>`).join("")
      : `<li class="empty">${t("billEmpty")}</li>`;
    $("#bill-total").innerHTML = `<span>${t("total")}</span><span>${euro(sum)}</span>`;
    $("#bill-title").textContent = t("bill");
    $("#bill-note").textContent = t("billNote");
    $("#bill-clear").textContent = t("billClear");
    $("#bill-book").textContent = t("billBook");
    $("#bill-close").setAttribute("aria-label", t("close"));
    $("#bill-date").textContent = new Date().toLocaleDateString(L() === "fr" ? "fr-FR" : "en-GB", { day: "2-digit", month: "2-digit", year: "numeric" }) + " · " + "table ?";
  }
  const openBill = (on) => { $("#bill").classList.toggle("on", on); $("#bill").setAttribute("aria-hidden", String(!on)); renderBill(); };
  $("#bill-fab").addEventListener("click", () => openBill(true));
  $("#bill-close").addEventListener("click", () => openBill(false));
  $("#bill-book").addEventListener("click", () => openBill(false));
  $("#bill-clear").addEventListener("click", () => { bill = []; save(); renderBill(); });
  $("#bill-list").addEventListener("click", e => {
    const i = e.target.dataset.inc ?? e.target.dataset.dec; if (i == null) return;
    const row = bill[+i]; row.q += e.target.dataset.inc != null ? 1 : -1;
    if (row.q <= 0) bill.splice(+i, 1); save(); renderBill();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") openBill(false); });

  /* "+" buttons on menu rows (rows are re-rendered on tab / language change) */
  function decorateMenu() {
    $$("#menu-panels .menu-list li").forEach(li => {
      if (li.querySelector(".add") || !li.dataset.fr) return;
      const it = ALL.find(x => x.fr === li.dataset.fr); if (!it) return;
      const b = document.createElement("button");
      b.type = "button"; b.className = "add"; b.textContent = "+"; b.setAttribute("aria-label", t("add") + " : " + it[L()]);
      b.addEventListener("click", () => { addToBill(it); b.classList.add("ok"); setTimeout(() => b.classList.remove("ok"), 700); });
      li.appendChild(b);
    });
  }

  /* ---------- gallery flip cards ---------- */
  const PLATE_ITEM = { "oeufs-mayo": "Œufs mayo", "chou-fleur": "Chou-fleur", "supions": "Petits supions", "girolles": "Girolles",
    "poitrine-boeuf": "Poitrine de bœuf", "cassoulet": "Cassoulet", "pave-veau": "Pavé de veau", "croque-comte": "Croque comté AOP, jambon",
    "la-totale": "La Totale", "pavlova": "Pavlova", "baba-rhum": "Baba au rhum", "profiterole": "Profiterole" };
  function decoratePlates() {
    $$("#plates-grid .plate").forEach((fig, i) => {
      if (fig.querySelector(".back")) return;
      const p = OMG_PLATES[i]; const it = p && find(PLATE_ITEM[p.img]); if (!it) return;
      fig.tabIndex = 0; fig.setAttribute("role", "button");
      const back = document.createElement("div");
      back.className = "back";
      back.innerHTML = `<span class="b-name">${it[L()]}</span>${it.note ? `<small>${it.note[L()]}</small>` : ""}
        <span class="b-price">${euro(it.price)}</span><button type="button" class="btn btn-cognac btn-sm">+ ${t("add")}</button>`;
      back.querySelector("button").addEventListener("click", e => { e.stopPropagation(); addToBill(it); e.target.textContent = "✓ " + t("added"); setTimeout(() => e.target.textContent = "+ " + t("add"), 900); });
      fig.appendChild(back);
      const hint = document.createElement("span"); hint.className = "flip-hint"; hint.textContent = t("flip"); fig.appendChild(hint);
      const flip = () => { $$("#plates-grid .plate.flipped").forEach(o => o !== fig && o.classList.remove("flipped")); fig.classList.toggle("flipped"); };
      fig.addEventListener("click", flip);
      fig.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
    });
  }

  /* ---------- live status in the hero ---------- */
  function liveStatus() {
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Paris" }));
    const d = now.getDay(), m = now.getHours() * 60 + now.getMinutes(), s = T[L()].st;
    const dur = x => { const h = Math.floor(x / 60), mm = x % 60; return h ? `${h}h${String(mm).padStart(2, "0")}` : `${mm} min`; };
    let txt, open = false;
    if (d === 0 || d === 6) txt = s.weekend;
    else if (m < 450) txt = s.before;
    else if (m >= 1380) txt = s.night(d === 5 ? s.monday : s.tomorrow);
    else {
      open = true;
      if (m >= 720 && m < 870) txt = s.lunch(dur(870 - m));
      else if (m >= 1140 && m < 1320) txt = s.dinner(dur(1320 - m));
      else if (m < 720) txt = s.open(dur(720 - m));
      else if (m < 1140) txt = s.open(dur(1140 - m));
      else txt = s.openLate;
    }
    const el = $("#hero-status"), dot = $("#hero-status-dot");
    if (el) el.textContent = txt;
    if (dot) dot.classList.toggle("closed", !open);
  }

  /* ---------- chalk writing + progress bar ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("write"); io.unobserve(en.target); } }), { threshold: .35 });
  const board = $(".ardoise .board"); if (board) io.observe(board);
  const bar = $("#progress");
  addEventListener("scroll", () => { const h = document.documentElement; bar.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; }, { passive: true });

  /* ---------- keep everything in sync with main.js re-renders ---------- */
  const all = () => { decorateMenu(); decoratePlates(); renderBill(); liveStatus(); };
  new MutationObserver(decorateMenu).observe($("#menu-panels"), { childList: true });
  new MutationObserver(decoratePlates).observe($("#plates-grid"), { childList: true });
  $$(".lang button").forEach(b => b.addEventListener("click", () => setTimeout(all, 0)));
  setInterval(liveStatus, 30000);
  all();
})();
