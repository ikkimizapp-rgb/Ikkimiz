// Ikkimiz — asosiy mantiq
(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const D = window.CARDS, ART = window.ART, I18N = window.I18N;
  const BG = { bath: "cmd", qa: "lips", dice: "cmd", wheel: "pose", rom: "act", mas: "cmd", blind: "pose", ice: "cmd", boss: "lips", talk: "act", strip: "act", wall: "cmd", oral: "lips", pose: "pose" };
  const LS = "ikkimiz:";
  const load = (k, d) => { try { const v = localStorage.getItem(LS + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const store = (k, v) => { try { localStorage.setItem(LS + k, JSON.stringify(v)); } catch (e) {} };
  const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");

  // ---- Til ----
  function detectLang() {
    const l = (navigator.languages && navigator.languages[0]) || navigator.language || "uz";
    if (/^ru/i.test(l)) return "ru";
    if (/cyrl/i.test(l)) return "uz-cyrl";
    return "uz";
  }
  // ---- Holat (sozlamalar telefonda saqlanadi) ----
  const S = Object.assign({ mood: "hot", mus: "off", vol: 50, lang: detectLang(), mode: "main", who: "turn", bl: "2", ord: "0", tmr: "0", snd: "1", hide: "1", t: 60, n1: "", n2: "", off: [] }, load("settings", {}));
  if (!Array.isArray(S.off)) S.off = [];
  let turn = 0, cur = null, curPeople = null;
  const T = k => (I18N[S.lang] || I18N.uz)[k];
  const saveS = () => store("settings", S);

  // Ism: bo'sh bo'lsa, tanlangan tilda standart ism
  const nm = p => {
    const v = (p === 1 ? S.n1 : S.n2).trim();
    if (v) return S.lang === "uz-cyrl" ? window.toCyr(v) : v;
    return T(p === 1 ? "defHusband" : "defWife");
  };
  // [bajaruvchi, sherik]: 1 — er, 2 — xotin
  function people() {
    if (S.mode === "blind") return S.bl === "1" ? [2, 1] : [1, 2];
    if (S.who === "1") return [1, 2];
    if (S.who === "2") return [2, 1];
    return turn ? [2, 1] : [1, 2];
  }
  // Karta matnini to'ldirish: {a}, {b}, ruscha {b:его|её} — sherik jinsiga qarab
  function fill(c, pp) {
    const [a, b] = pp;
    const src = S.lang === "ru" ? c.ru : c.uz;
    let t = src.replace(/\{([ab])(?::([^|}]+)\|([^}]+))?\}/g, (m, who, masc, fem) => {
      const p = who === "a" ? a : b;
      if (masc) return p === 1 ? masc : fem;
      return "\u0000" + p + "\u0000";
    });
    if (S.lang === "uz-cyrl") t = window.toCyr(t);
    return t.replace(/\u0000(\d)\u0000/g, (m, p) => nm(+p));
  }

  // ---- Kalendar xotirasi ----
  const CALK = "cal";
  let CAL = load(CALK, {}) || {};
  function dayKey() { const d = new Date(Date.now() - 6 * 36e5); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function lastSeen() { const t = dayKey(), L = {}; for (const day of Object.keys(CAL).sort()) if (day < t) for (const k of CAL[day]) L[k] = day; return L; }
  function calRecord(c) {
    const t = dayKey(); (CAL[t] = CAL[t] || []).push(c.id);
    const old = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
    for (const day of Object.keys(CAL)) if (day < old) delete CAL[day];
    store(CALK, CAL);
  }
  // ---- O'yinlar ro'yxati (keyingi o'yinlar shu yerga qo'shiladi) ----
  const GAMES = [
    { id: "main", art: "act", type: "cards", start: "startMain", btn: "draw" },
    { id: "blind", art: "pose", type: "cards", start: "startBlind", btn: "draw" },
    { id: "qa", art: "lips", type: "cards", start: "startQa", btn: "draw" },
    { id: "dice", art: "cmd", type: "dice", start: "startDice", btn: "drawDice" },
    { id: "wheel", art: "pose", type: "wheel", start: "startWheel", btn: "drawWheel" },
    { id: "bath", art: "cmd", type: "cards", start: "startBath", btn: "draw" },
    { id: "favs", art: "lips", type: "cards", start: "startFavs", btn: "draw" },
    { id: "massage", art: "cmd", type: "guide" },
    { id: "bathm", art: "cmd", type: "guide" },
    { id: "guide", art: "act", type: "guide" },
    { id: "match", art: "lips", type: "match" },
    { id: "coupons", art: "act", type: "life" },
    { id: "challenge", art: "cmd", type: "life" },
    { id: "dates", art: "pose", type: "life" },
    { id: "jar", art: "act", type: "life" },
    { id: "memo", art: "cmd", type: "life" },
    { id: "role", art: "lips", type: "life" },
    { id: "read", art: "act", type: "life" },
    { id: "sets", art: "act", type: "life" },
    { id: "stories", art: "lips", type: "life" },
    { id: "help", art: "cmd", type: "life" },
    { id: "pair", art: "lips", type: "life" }
  ];
  const game = () => GAMES.find(g => g.id === S.mode) || GAMES[0];

  // ---- Chegaralar: karta mavzulari (bo'lim va matndan aniqlanadi) ----
  const TAGS = {
    oral: c => c.s === "oral" || /og.iz bilan (chuqur )?erkalash|oral erkala|lablar bilan erkalaydi/i.test(c.uz),
    tongue: c => /(^|\s)til\s/i.test(c.uz),
    tie: c => /qo.llarini [^.]*bog.la/i.test(c.uz),
    ice: c => c.s === "ice" || /(^|\s)muz/i.test(c.uz),
    strip: c => c.s === "strip" || /echin/i.test(c.uz),
    dom: c => c.s === "boss" || /bo.ysun|izmingga|ixtiyoringizda|taslim/i.test(c.uz),
    stand: c => c.s === "wall" || /tik turgan|tik turib|ko.tarib/i.test(c.uz),
    self: c => /o.zini [^.]*erkalaydi/i.test(c.uz),
    bite: c => /tishla/i.test(c.uz),
    oil: c => c.s === "mas" || /yog['‘’]/i.test(c.uz),
    lift: c => /ko.tarib|ko.taradi/i.test(c.uz),
    words: c => c.s === "talk" || /pichirla|shivirla/i.test(c.uz),
    water: c => c.s === "bath" || /(^|\s)dush|vanna|cho.mil|sauna|hammom/i.test(c.uz),
    cheat: () => false // rolli o'yindagi yashirin sahnalar (ikkalasining roziligi bilan ochiladi)
  };
  const TAGOF = new Map();
  for (const c of D) TAGOF.set(c.id, Object.keys(TAGS).filter(k => !c.u && TAGS[k](c)));

  // ---- Sevimlilar, "Bizga emas", o'z kartalarim ----
  let FAV = new Set(load("favs", [])), BAN = new Set(load("blocked", [])), MINE = load("custom", []) || [];
  const allCards = () => D.concat(MINE);
  // Romantik kayfiyat: faqat yumshoq kartalar (o'z kartalaringiz doim qoladi)
  const softCard = c => c.u || (c.s === "qa" ? c.l < 3 : c.l === 3 && !/og.iz|oral|\btil\b|til uchi|echin|taslim|bo.ysun|izmingga|nozik joy|ichki son|qattiq|dadil|cho.qqi|ixtiyor|bog.lang|ustingizga|pozani/i.test(c.uz) && !["oral", "pose", "wall", "strip", "boss"].includes(c.s));
  const allowed = c => !BAN.has(c.id) && !(TAGOF.get(c.id) || []).some(t => S.off.includes(t)) && (S.mood !== "soft" || softCard(c));

  const inMode = c => S.mode === "favs" ? FAV.has(c.id) && (!c.g || c.g === (S.bl === "1" ? "w" : "m")) : S.mode === "main" ? c.s !== "blind" && c.s !== "qa" && c.s !== "bath"
    : c.s === S.mode && (!c.g || c.g === (S.bl === "1" ? "w" : "m"));

  // ---- Qizg'inlik (yumshoqdan qizg'inga tartibi uchun) ----
  const HOT = /og['‘’]iz|oral|\btil|nozik|ichki son|sonlar|pastga|pastroq|dadil|qattiq|oxirigacha|echin|cho'qqi|taslim|bo'ysun|izmingga|kuchli/gi;
  const heat = c => c.l * 10 + Math.min(4, (c.uz.match(HOT) || []).length) * 2;

  // ---- Karta tortish ----
  // Sevgi shamlari: o'ynagan har bir kecha uchun bitta sham
  let NIGHTS = new Set(load("nights", []));
  function markNight() { const d = dayKey(); if (!NIGHTS.has(d)) { NIGHTS.add(d); store("nights", [...NIGHTS]); } }
  function draw() {
    unlockAudio(); if (game().type === "guide") audioOn();
    if (game().type !== "life" || ["sets", "role", "challenge"].includes(S.mode)) markNight();
    if (game().type === "dice") return rollDice();
    if (game().type === "wheel") return spinWheel();
    if (game().type === "guide") return guideNext();
    if (game().type === "match") return matchNext();
    if (game().type === "life") return lifeDraw();
    let pool = allCards().filter(c => inMode(c) && allowed(c));
    if (!pool.length) { cur = null; renderCard(false, true); return; }
    const seen = new Set(CAL[dayKey()] || []);
    const fresh = pool.filter(c => !seen.has(c.id)); if (fresh.length) pool = fresh;
    if (S.ord === "1") { const m = Math.min(...pool.map(heat)); pool = pool.filter(c => heat(c) <= m + 1); }
    const L = lastSeen(), ls = c => L[c.id] || "", minL = pool.map(ls).sort()[0];
    pool = pool.filter(c => ls(c) === minL || FAV.has(c.id)); // sevimlilar navbat kutmaydi
    const bag = []; for (const c of pool) { bag.push(c); if (FAV.has(c.id)) bag.push(c); } // sevimlilar 2 baravar ko'p
    let c; do { c = bag[Math.floor(Math.random() * bag.length)]; } while (pool.length > 1 && c === cur);
    curPeople = people(); cur = c; calRecord(c); setTimeout(renderTurn, 0);
    renderCard(true); renderCal();
    setTimeout(chime, 0);
    turn ^= 1; renderTurn(); stopT();
  }
  // ---- Zar: harakat × joy × vaqt ----
  let lastDice = [];
  function rollDice() {
    const X = window.DICE, r = (n, k) => { let v; do { v = Math.floor(Math.random() * n); } while (n > 1 && v === lastDice[k]); return v; };
    const i = r(X.act.length, 0), j = r(X.part.length, 1), k = Math.floor(Math.random() * X.time.length);
    lastDice = [i, j];
    const [au, ar, as, ars] = X.act[i], [pu, pr, ps, prs] = X.part[j], [tu, tr, ts, trs] = X.time[k];
    cur = { id: "d", gen: 1, s: "dice", uz: `{b}ning ${pu} ${au}\u00A0·\u00A0${tu.replace(" ", "\u00A0")}`, ru: `${ar} {b:его|её} ${pr}\u00A0·\u00A0${tr.replace(" ", "\u00A0")}`, faces: [[as, ars], [ps, prs], [ts, trs]] };
    curPeople = people(); renderCard(true);
    setTimeout(chime, 650); turn ^= 1; renderTurn(); stopT();
  }

  // ---- G'ildirak (Romantik kayfiyatda — yumshoq g'ildirak) ----
  const WH = () => S.mood === "soft" ? window.WHEEL_SOFT : window.WHEEL;
  let wRot = 0, wIdx = -1, spinning = false;
  function wheelSvg() {
    const W = WH(), n = W.length, a = 360 / n, R = 100, ru = S.lang === "ru";
    const C = ["#e8c27a", "#4a3560", "#8a6a3a", "#2a1d3a"];
    const pt = deg => { const t = (deg - 90) * Math.PI / 180; return [R + R * Math.cos(t), R + R * Math.sin(t)].map(v => v.toFixed(2)).join(" "); };
    let out = "";
    W.forEach((w, i) => {
      const c = i * a, lab = ru ? w[1] : S.lang === "uz-cyrl" ? window.toCyr(w[0]) : w[0];
      out += `<path d="M${R} ${R} L${pt(c - a / 2)} A${R} ${R} 0 0 1 ${pt(c + a / 2)}Z" fill="${C[i % 4]}" stroke="#140c1c" stroke-width="1.5"/>`;
      out += `<text transform="rotate(${c} ${R} ${R})" x="${R}" y="${R - 58}" text-anchor="middle"${i % 4 === 0 ? ' style="fill:#1a1024"' : ""}>${esc(lab)}</text>`;
    });
    return `<svg class="w" viewBox="0 0 200 200" aria-hidden="true">${out}<circle cx="100" cy="100" r="16" fill="#e8c27a"/><circle cx="100" cy="100" r="98" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/></svg><svg class="ptr" viewBox="0 0 26 30" aria-hidden="true"><path d="M13 30L0 0h26z"/></svg>`;
  }
  function spinWheel() {
    if (spinning) return;
    const n = WH().length; let k;
    do { k = Math.floor(Math.random() * n); } while (k === wIdx);
    const now = ((wRot % 360) + 360) % 360, want = ((-k * 360 / n) % 360 + 360) % 360;
    wRot += 360 * 5 + ((want - now + 360) % 360);
    wIdx = k; spinning = true; cur = null; stopT();
    const w = $("card").querySelector(".w"), p = $("card").querySelector(".wheelbox p");
    if (p) p.textContent = "…";
    if (w) w.style.setProperty("--r", wRot + "deg");
    setTimeout(() => {
      spinning = false;
      if (S.mode !== "wheel") return;
      const W = WH()[k];
      cur = { id: "w", gen: 1, s: "wheel", uz: W[2], ru: W[3] };
      curPeople = people(); renderCard(false); chime();
      turn ^= 1; renderTurn();
    }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 50 : 3500);
  }

  // ---- Qadam-baqadam qo'llanmalar (massaj, yaqinlik) ----
  let GS = { mode: null, i: -1, left: 0, paused: false, done: false }, gT = null, WL = null;
  // Dasturli qo'llanmalar (massaj, yaqinlik): GUIDES[id].progs — S.gp[id] tanlangan dastur
  const gOf = (id, pid) => { const G = window.GUIDES[id]; if (!G || !G.progs) return G; const p = G.progs.find(x => x.id === pid) || G.progs[0]; return { intro: G.intro, done: G.done, ...p, pintro: p.intro }; };
  { const g = load("gs", null), G = g && gOf(g.mode, g.prog); if (G && g.i < G.steps.length) GS = { mode: g.mode, prog: g.prog, i: g.i, left: g.left, paused: true, done: false }; }
  const saveGS = () => store("gs", GS.i >= 0 && !GS.done ? { mode: GS.mode, prog: GS.prog, i: GS.i, left: GS.left } : null);
  const gProg = () => (GS.mode === S.mode && GS.i >= 0 && !GS.done && GS.prog) || (S.gp || {})[S.mode];
  const gdata = () => gOf(S.mode, gProg());
  let gPg = 0;
  async function wake(on) {
    try {
      if (on && !WL && navigator.wakeLock) { WL = await navigator.wakeLock.request("screen"); WL.addEventListener("release", () => { WL = null; }); }
      if (!on && WL) { const w = WL; WL = null; w.release(); }
    } catch (e) {}
  }
  // Ilova yopilsa yoki fonga o'tsa — xotiralar daftari qulflanadi
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && MM.ct && MV.items) { memoLock(); if (S.mode === "memo" && $("home").hidden) lifeRe(); } });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && gT && !GS.paused) wake(true); });
  const mmss = n => String(Math.floor(n / 60)).padStart(2, "0") + ":" + String(n % 60).padStart(2, "0");
  function guideReset() { gPg = 0; clearInterval(gT); gT = null; GS = { mode: S.mode, i: -1, left: 0, paused: false, done: false }; wake(false); saveGS(); }
  // Bosh ekranga chiqqanda — to'xtatib saqlaymiz; qaytganda — o'sha joydan davom
  function guideLeave() { if (gT) { clearInterval(gT); gT = null; GS.paused = true; wake(false); } saveGS(); }
  function guideEnter() {
    gPg = 0;
    if (GS.mode !== S.mode) { clearInterval(gT); gT = null; GS = { mode: S.mode, i: -1, left: 0, paused: false, done: false }; return; }
    if (GS.i >= 0 && !GS.done) { GS.paused = false; clearInterval(gT); gT = setInterval(guideTick, 1000); wake(true); }
  }
  function guideTick() {
    if (GS.paused || GS.left <= 0) return;
    GS.left--; if (GS.left % 5 === 0) saveGS();
    const st = gdata().steps[GS.i], t = $("card").querySelector(".gtime"), bar = $("card").querySelector(".gbar i");
    if (t) t.textContent = mmss(GS.left);
    if (bar) bar.style.width = (100 - GS.left / (st.m * 60) * 100) + "%";
    if (GS.left === 0) { bell(); if (GS.i < gdata().steps.length - 1) setTimeout(() => { if (gT && GS.left === 0) guideNext(); }, 1500); }
  }
  function guideNext() {
    const G = gdata(), n = G.steps.length;
    if (GS.done) { guideReset(); renderCard(true); renderGuideBtns(); return; }
    if (GS.i >= n - 1) {
      clearInterval(gT); gT = null; GS.done = true; wake(false); chime(); saveGS();
      renderCard(true); renderGuideBtns();
      if ((S.mode === "massage" || S.mode === "bathm") && S.who === "turn") { turn ^= 1; }
      return;
    }
    if (GS.i < 0) GS.prog = G.id; GS.mode = S.mode; GS.i++; GS.left = G.steps[GS.i].m * 60; GS.paused = false; saveGS();
    clearInterval(gT); gT = setInterval(guideTick, 1000); wake(true);
    curPeople = people(); renderCard(true); renderGuideBtns(); renderTurn();
  }
  function guidePause() {
    if (GS.i < 0 || GS.done) return;
    GS.paused = !GS.paused; wake(!GS.paused); saveGS(); renderGuideBtns();
  }
  function renderGuideBtns() {
    const GS_ = GS.mode === S.mode ? GS : { i: -1, done: false, paused: false, left: 0 };
    const g = game();
    if (g.type !== "guide") { $("skip").textContent = T("skip"); $("skip").style.visibility = ""; return; }
    const n = gdata().steps.length, st = gdata().steps[GS_.i];
    $("draw").innerHTML = T(GS_.done ? "gAgain" : GS_.i < 0 ? "gStart" : GS_.i >= n - 1 ? "gFinish" : "gNext");
    $("skip").style.visibility = GS_.i >= 0 && !GS_.done && st && st.m ? "" : "hidden";
    $("skip").textContent = T(GS_.paused ? "gResume" : "gPause");
  }
  function guideHtml() {
    const GS_ = GS.mode === S.mode ? GS : { i: -1, done: false, paused: false, left: 0 };
    const G = gdata(), pp = curPeople || people(), tx = a => esc(fill({ uz: a[0], ru: a[1] }, pp));
    if (GS_.done) return `<div class="gd"><h2>${esc(T("gThanks"))}</h2><p>${tx(G.done)}</p></div>`;
    if (GS_.i < 0) {
      const imp = `<small>${esc(T("gImportant"))}</small><h2>${esc(T("g_" + S.mode))}</h2><p class="gin">${tx(G.intro)}</p>`;
      if (!window.GUIDES[S.mode].progs) return `<div class="gd">${imp}</div>`;
      const P = window.GUIDES[S.mode].progs, L = s => esc(S.lang === "ru" ? s[1] : S.lang === "uz-cyrl" ? window.toCyr(s[0]) : s[0]);
      const pick = `<h2>${esc(T("gPick"))}</h2><div class="gprogs">${P.map(p => `<button type="button" class="gprog" data-gp="${p.id}" aria-pressed="${p.id === G.id}"><i aria-hidden="true">${p.e}</i><b>${L(p.t)}</b><span>${L(p.d)} · ~${p.steps.reduce((a, x) => a + x.m, 0)} ${esc(T("gMin"))}</span></button>`).join("")}</div>${G.pintro ? `<p class="gin">${tx(G.pintro)}</p>` : ""}`;
      return `<div class="gd gpk">${pagerHtml([pick, imp], gPg, [T("gImportant")], "gpg")}</div>`;
    }
    const st = G.steps[GS_.i], B = window.BODY;
    const body = st.z ? `<svg class="body" viewBox="0 0 100 200" aria-hidden="true">${B.svg}<g class="zone">${B.zones[st.z]}</g></svg>` : "";
    const tm = st.m ? `<span class="gtime">${mmss(GS_.left)}</span>` : `<span class="gfree">${esc(T("gNoTimer"))}</span>`;
    const bar = st.m ? `<div class="gbar"><i style="width:${100 - GS_.left / (st.m * 60) * 100}%"></i></div>` : "";
    return `<div class="gd"><div class="ghead"><small>${GS_.i + 1} / ${G.steps.length}</small>${tm}</div>${bar}<h2>${tx(st.t)}</h2>${body}<p>${tx(st.x)}</p></div>`;
  }

  // ---- Ikki yurak — bir javob ----
  let MS = { st: "intro" };
  const mItems = () => window.MATCH.filter(x => !x.t || !S.off.includes(x.t));
  function matchNext() {
    if (MS.st === "intro" || MS.st === "result") MS = { st: "turn", who: 1, i: 0, a: { 1: {}, 2: {} }, items: mItems() };
    else if (MS.st === "turn") MS.st = "q";
    else if (MS.st === "hand") { MS.who = 2; MS.i = 0; MS.st = "q"; }
    renderCard(true); renderMatchBtns();
  }
  function matchAnswer(v) {
    MS.a[MS.who][MS.items[MS.i].k] = v; MS.i++;
    if (MS.i >= MS.items.length) {
      if (MS.who === 1) MS.st = "hand";
      else { MS.st = "result"; markNight(); chime(); }
    }
    renderCard(MS.st !== "q"); renderMatchBtns();
  }
  function matchResult() {
    const both = [], talk = [], noTags = new Set();
    for (const it of MS.items) {
      const x = MS.a[1][it.k], y = MS.a[2][it.k];
      if (x === "n" || y === "n") { if (it.t) noTags.add(it.t); continue; }
      if (x === "y" && y === "y") both.push(it); else talk.push(it);
    }
    return { both, talk, noTags: [...noTags].filter(t => !S.off.includes(t)) };
  }
  const mName = it => esc(S.lang === "ru" ? it.ru : S.lang === "uz-cyrl" ? window.toCyr(it.uz) : it.uz);
  function matchHtml() {
    const who = MS.who === 2 ? [2, 1] : [1, 2];
    const sub = s => s.replace("{a}", esc(nm(who[0]))).replace("{b}", esc(nm(who[1])));
    if (MS.st === "intro") return `<div class="gd mt"><h2>${esc(T("g_match"))}</h2><p class="mtx">${T("matchIntro")}</p></div>`;
    if (MS.st === "turn") return `<div class="gd"><h2>${sub(T("mTurn"))}</h2><p>${esc(sub(T("mHide")))}</p></div>`;
    if (MS.st === "hand") return `<div class="gd"><h2>${T("mHand").replace("{b}", esc(nm(2)))}</h2><p>${esc(T("mHide").replace("{b}", nm(1)))}</p></div>`;
    if (MS.st === "q") {
      const it = MS.items[MS.i];
      return `<div class="gd"><small>${esc(nm(MS.who))} · ${MS.i + 1} / ${MS.items.length}</small><h2>${mName(it)}</h2><div class="ans">${[["y", "mYes"], ["m", "mMaybe"], ["n", "mNo"]].map(([v, k]) => `<button type="button" data-ans="${v}">${esc(T(k))}</button>`).join("")}</div></div>`;
    }
    const r = matchResult(), li = a => `<ul class="mres">${a.map(it => `<li>${mName(it)}</li>`).join("")}</ul>`;
    return `<div class="gd mt"><h2 class="mh">${T("mRes").replace("{n}", r.both.length)}</h2>`
      + (r.both.length ? `<div class="lbl">${esc(T("mBoth"))}</div>${li(r.both)}` : "")
      + (r.talk.length ? `<div class="lbl">${esc(T("mTalk"))}</div>${li(r.talk)}` : "")
      + (!r.both.length && !r.talk.length ? `<p>${esc(T("mNone"))}</p>` : "")
      + (r.noTags.length ? `<button type="button" class="more" id="mapply">${esc(T("mApply"))} (${r.noTags.length})</button>` : "")
      + `</div>`;
  }
  function renderMatchBtns() {
    if (game().type === "life") return lifeBtns();
    if (game().type !== "match") { $("draw").parentNode.parentNode.style.visibility = ""; return; }
    $("draw").parentNode.parentNode.style.visibility = MS.st === "q" ? "hidden" : "";
    $("draw").innerHTML = T(MS.st === "result" ? "gAgain" : "gStart");
    $("skip").style.visibility = "hidden";
  }

  // ---- Biz uchun: kuponlar, 30 kunlik sinov, sanalar, istaklar ko'zasi ----
  let CPN = load("coupons", []), CH = load("challenge", null), DATES = load("dates", []), JAR = load("jar", { w: [], d: 0 });
  const LV = { pick: false, from: null, form: false, cur: null };
  // Maqolalar: AV.cur — ochiq maqola, AV.pg — sahifa; READ — o'qilganlar
  const AV = { cur: null, pg: 0, cat: null }, READ = new Set(load("read", []));
  const ART_ = id => window.ARTICLES.find(x => x.id === id);
  const arL = a => S.lang === "ru" ? a.ru : a.uz;
  const arRow = a => `<button type="button" class="arow" data-art="${a.id}"><i>${a.e}</i><span><b>${esc(tr(a.uz.t, a.ru.t))}</b><small>${esc(tr(a.uz.d, a.ru.d))}</small></span><em>${READ.has(a.id) ? "✓" : esc(T("arMin").replace("{n}", a.min))}</em></button>`;
  function readHtml() {
    if (!AV.cur || !ART_(AV.cur)) {
      // Bo'limlar: munosabat, yaqinlik, sog'liq — o'qilmagani bor bo'lim birinchi ochiladi
      const C = ["rel", "int", "hlth"], A = window.ARTICLES;
      if (!C.includes(AV.cat)) AV.cat = (C.find(c => A.some(a => a.c === c && !READ.has(a.id)))) || "rel";
      return `<div class="gd lf ars"><div class="seg">${C.map(c => `<button type="button" data-act="arc" data-v="${c}" aria-pressed="${AV.cat === c}">${esc(T("arC_" + c))}</button>`).join("")}</div>
        <div class="arl">${A.filter(a => a.c === AV.cat).map(arRow).join("")}</div></div>`;
    }
    const a = ART_(AV.cur), L = arL(a), P = L.p[AV.pg], n = L.p.length, src = P.h.startsWith("📚");
    return `<div class="gd lf rt ar"><div class="rthd"><small>${a.e} ${esc(tr(a.uz.t, a.ru.t))}</small><b class="arpg">${AV.pg + 1}/${n}</b></div><div class="rtbar"><i style="width:${((AV.pg + 1) / n) * 100}%"></i></div>
      <h2>${esc(tr(P.h, P.h))}</h2><p class="rtx${src ? " src" : ""}">${esc(S.lang === "uz-cyrl" ? window.toCyr(P.x) : P.x)}</p>
      <div class="arnav">${AV.pg ? `<button type="button" class="rtbk" data-act="arp">‹ ${esc(T("rtBk"))}</button>` : "<span></span>"}<button type="button" class="rtbk" data-act="arl">${esc(T("arList"))}</button></div></div>`;
  }
  const tr = (uz, ru) => S.lang === "ru" ? ru : S.lang === "uz-cyrl" ? window.toCyr(uz) : uz;
  const raw = t => t; // foydalanuvchi matni o'zgarmaydi
  const dkN = k => Date.UTC(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10)) / 864e5;
  const chDayNo = () => CH ? dkN(dayKey()) - dkN(CH.start) + 1 : 0;
  function chStreak() { let n = 0, d = chDayNo(); if (!CH.done.includes(d)) d--; while (d > 0 && CH.done.includes(d)) { n++; d--; } return n; }
  function nextDate(v) {
    const [y, m, d] = v.split("-").map(Number), t = new Date(); t.setHours(0, 0, 0, 0);
    let c = new Date(t.getFullYear(), m - 1, d); if (c < t) c = new Date(t.getFullYear() + 1, m - 1, d);
    return { days: Math.round((c - t) / 864e5), years: c.getFullYear() - y };
  }
  // ---- Rolli o'yin: sahnalar (js/scenes.js) ----
  // Eski ROLES faqat "Rolli kecha" mavzuli kechasi uchun qoldi
  const roleTxt = t => (S.lang === "uz-cyrl" ? window.toCyr(t) : t).replace(/\{([12])\}/g, (m, p) => nm(+p));
  const SCN = id => window.SCENES.find(x => x.id === id);
  let RS = load("rs", null);
  if (RS && (!SCN(RS.id) || !RS.view)) RS = null;
  let RC = null, rsQ = false, rsAlT = null, rsTip = false, rsPg = 0, rsPgK = "";
  // 2-qism bo'lsa: asosiy sahna + p2 (bosqichlar, yakun, kartalardagi yangi maqsadlar) birlashtiriladi
  const RSL = () => {
    const sc = SCN(RS.id), L = S.lang === "ru" ? sc.ru : sc.uz;
    if (!RS.p2 || !sc.p2) return L;
    const P = S.lang === "ru" ? sc.p2.ru : sc.p2.uz, mc = r => L.cards[r].map((c, i) => ({ ...c, ...P.cards[r][i] }));
    return { ...L, ...P, cards: { a: mc("a"), b: mc("b") } };
  };
  // Ikki telefonda: har saqlash umumiy holatni serverga ham yuboradi (tanlov oynasi "intro" — faqat shu telefonda)
  let rpLocal = false;
  function rsSave() {
    store("rs", RS);
    if (rpLocal) { rpLocal = false; return; }
    if (RS ? !RS.two || RS.view === "intro" : !paired()) return;
    if (!RS) { const o = load("rsout", null), x = o ? o.st : (rpIt("rs", "s") || {}).st; if (!x || x.view === "exit") return; }
    rpPush();
  }
  const cheatOn = () => !!S.cheatOK && S.mood !== "soft" && rtOK() && (!paired() || !!(rtP() || {}).cok);
  const pA = () => RS && RS.v === "b" ? 2 : 1; // a rolini kim o'ynaydi
  const rp = r => r === "a" ? pA() : 3 - pA();
  // Matn: {v:A|B} variant, {A}/{B} rol egalari, {1}/{2} ismlar
  function sx(t) {
    t = t.replace(/\{v:([^|}]*)\|([^}]*)\}/g, (m, x, y) => RS && RS.v === "b" ? y : x)
      .replace(/\{([AB12])\}/g, (m, k) => "\u0000" + (k === "A" ? pA() : k === "B" ? 3 - pA() : k) + "\u0000");
    if (S.lang === "uz-cyrl") t = window.toCyr(t);
    return esc(t).replace(/\u0000(\d)\u0000/g, (m, p) => esc(nm(+p)));
  }
  const LVC = [15, 10, 7], LVM = [30, 40, 50], LVK = [.5, 1, 1.5];
  const sMins = sc => sc.uz.st.reduce((n, x) => n + x.m, 0) + 5;
  const passHtml = (r, k) => `<div class="gd pass"><div class="pic">🙈</div><h2>${esc(T("rsOnly").replace("{a}", nm(rp(r))))}</h2><p>${esc(T("rsLook").replace("{b}", nm(rp(r === "a" ? "b" : "a"))))}</p>${k ? `<small>${esc(T(k))}</small>` : ""}</div>`;
  const stopBtn = () => `<button type="button" class="more rstop" data-act="rstop">${esc(T(rsQ ? "rsStopQ" : "rsStop"))}</button>`;

  // Vertikal sahifalar (tepaga surish): barcha sahifalar bir ustunda, faqat bittasi ko'rinadi
  function pagerHtml(pgs, cur, lbl, act) {
    const m = pgs.length;
    return `<div class="pager${m > 1 ? " multi" : ""}" data-n="${m}" data-act-pg="${act}" data-l="${esc(JSON.stringify(lbl))}"><div class="pwin"><div class="pgs" style="transform:translateY(${-cur * 100}%)">${pgs.map((h, i) => `<section class="pg"${i === cur ? "" : ' aria-hidden="true"'}>${h}</section>`).join("")}</div></div>
      ${m > 1 ? `<div class="vdots">${pgs.map((_, i) => `<button type="button" data-act="${act}" data-v="${i}" aria-label="${i + 1}/${m}" aria-current="${i === cur}"></button>`).join("")}</div>
      <p class="phint"${cur < m - 1 ? "" : " hidden"}>↑ ${esc(T("swipeUp"))}<b>${lbl[cur] ? ": " + esc(lbl[cur]) : ""}</b></p>` : ""}</div>`;
  }
  function pagerGo(root, cur) {
    const pg = root.querySelector(".pager"); if (!pg) return;
    pg.querySelector(".pgs").style.transform = `translateY(${-cur * 100}%)`;
    pg.querySelectorAll(".pg").forEach((x, i) => i === cur ? x.removeAttribute("aria-hidden") : x.setAttribute("aria-hidden", "true"));
    pg.querySelectorAll(".vdots button").forEach((x, i) => x.setAttribute("aria-current", i === cur));
    const h = pg.querySelector(".phint"); if (h) { h.hidden = cur >= +pg.dataset.n - 1; const l = JSON.parse(pg.dataset.l || "[]")[cur]; h.querySelector("b").textContent = l ? ": " + l : ""; }
  }
  function roleHtml() {
    rtCalc();
    if (RS && RS.view !== "intro" && (RS.two ? !(window.PAIR && window.PAIR.used) : paired())) { rsClear(); RS = null; store("rs", RS); }
    if (RS && !RS.two && SCN(RS.id).hidden && !cheatOn()) { rsClear(); RS = null; rsSave(); }
    if (RS && RS.view === "intro") RS.two = paired() ? 1 : 0;
    if (RC) return consentHtml();
    if (TQ) return tqHtml();
    if (paired() && rpSame()) return `<div class="gd lf rt"><h2>⚠️ ${esc(T("rpSameH"))}</h2><p class="rtx">${esc(T("rpSameT"))}</p></div>`;
    if (!RS) return rtGate() || rtResHtml() || rsList();
    const sc = SCN(RS.id), L = RSL(), head = `<small>${sc.e} ${sx(L.t)}</small>`;
    if (rsTip && !(RS.view === "stage" && !RS.al && L.st[RS.i] && L.st[RS.i].h)) rsTip = false;
    if (rsTip) { const st = L.st[RS.i]; return `<div class="gd lf rs tip"><div class="sthd"><small>💡 ${esc(T("rsTipH").replace("{a}", nm(rp("b"))))}</small><span class="sph">${RS.i + 1}/${L.st.length}</span></div><h2>${sx(st.t)}</h2><ul class="tips">${st.h.map(x => `<li>${sx(x)}</li>`).join("")}</ul></div>`; }
    const R2 = RS.two ? rpHtml(sc, L) : null; if (R2) return R2;
    if (RS.view === "intro") {
      const roles = `<div class="roles"><div><b>${esc(nm(rp("a")))}</b> — ${sx(L.ra)}</div><div><b>${esc(nm(rp("b")))}</b> — ${sx(L.rb)}</div></div>`;
      const how = `<div class="how"><b>${esc(T("rsHowT"))}</b><ol>${["rsHow1", "rsHow2", sc.sus ? "rsHowS" : null, "rsHow3", RS.two ? "rpHow" : null].filter(Boolean).map(k => `<li>${esc(T(k))}</li>`).join("")}</ol></div>`;
      return `<div class="gd lf rs"><h2>${sc.e} ${sx(L.t)}</h2><p>${sx(L.d)}</p>${RS.p2 && L.rec ? `<div class="how"><b>${esc(T("rsPrev"))}</b><p class="rtx">${sx(L.rec)}</p></div>` : ""}${how}
        ${sc.variants ? `<div class="lbl">${esc(T("rsVariant"))}</div><div class="seg col">${["a", "b"].map(v => `<button type="button" data-act="rvar" data-v="${v}" aria-pressed="${RS.v === v}">${sx(L["v" + v])}</button>`).join("")}</div>` : ""}
        ${roles}
        ${sc.sus ? `<div class="lbl">${esc(T("rsLevel"))}</div><div class="seg">${[0, 1, 2].map(v => `<button type="button" data-act="rlv" data-v="${v}" aria-pressed="${RS.lv === v}">${esc(T("rsLv" + v))}</button>`).join("")}</div><p class="gfree">${esc(T("rsLvT" + RS.lv))}</p>` : ""}
        <div class="lbl">${esc(T("rsProps"))}</div><p class="rtx">${sx(L.set)}</p>
        <div class="lbl">${esc(T("rsRule"))}</div><p class="rtx">${sx(L.rule)}</p>
        ${sc.sus ? `<p class="gfree">${esc(T("rsSilent"))}</p>` : ""}
        <button type="button" class="more" data-act="rback">${esc(T("rsBack"))}</button></div>`;
    }
    if (RS.view === "secret") {
      const r = RS.sp < 2 ? "a" : "b";
      if (RS.sp % 2 === 0) return passHtml(r, "rsCardFor");
      return cardHtml(r);
    }
    if (RS.view === "stage" && RS.pk && !RS.al) {
      if (RS.pk.sp < 0) return `<div class="gd lf"><h2>${esc(T("rsPeek"))}</h2><p class="rtx">${esc(T("rsPeekQ"))}</p>${["a", "b"].map(r => `<button type="button" class="setb vote" data-act="rpk" data-v="${r}"><b>${esc(nm(rp(r)))}</b></button>`).join("")}<button type="button" class="more" data-act="rpkx">${esc(T("mmCancel"))}</button></div>`;
      return RS.pk.sp ? cardHtml(RS.pk.r) : passHtml(RS.pk.r, "rsCardFor");
    }
    if (RS.view === "stage") {
      if (RS.al) {
        const e = evOf(RS.al), left = Math.max(0, Math.ceil((RS.al.end - Date.now()) / 1000));
        return `<div class="gd al"><div class="alh">${esc(T("rsAlert"))}</div><h2>${sx(e.x)}</h2><div class="alc">${left}</div>
          ${e.k === "ask" ? e.o.map((o, i) => `<button type="button" class="setb" data-act="ral" data-v="${i}"><b>${sx(o[0])}</b></button>`).join("") : `<button type="button" class="go" data-act="ral" data-v="0">${sx(e.b)}</button>`}</div>`;
      }
      if (RS.tq) {
        const t = L.tw[RS.tq.k];
        if (!RS.tq.sp) return passHtml(t.to, "rsTwSecret");
        return `<div class="gd"><small>${esc(T("rsTwSecret"))}</small><h2>${esc(nm(rp(t.to)))}</h2><p class="stx">${sx(t.x)}</p></div>`;
      }
      if (RS.pick && RS.pick.sp < 5) {
        const P = RS.pick, r = P.sp < 2 ? "a" : "b";
        if (P.sp === 0 || P.sp === 2) return passHtml(r, "rsPickT");
        if (P.sp === 1 || P.sp === 3) return `<div class="gd lf"><small>${esc(nm(rp(r)))}</small><h2>${esc(T("rsPickT"))}</h2><p class="rtx">${esc(T("rsPickH"))}</p>${L.plr.map(id => `<button type="button" class="setb" data-act="rplace" data-v="${id}"><b>${sx(L.pl[id].n)}</b><span>${sx(L.pl[id].d)}</span></button>`).join("")}</div>`;
        return `<div class="gd lf"><h2>${esc(T("rsPickR"))}</h2><div class="roles">${["a", "b"].map(x => `<div><b>${esc(nm(rp(x)))}</b> — ${sx(L.pl[P.c[x]].n)}</div>`).join("")}</div>
          <div class="tw">${esc(T(RS.route.length === 1 ? "rsPickSame" : "rsPickDiff"))}</div><p class="rtx">${esc(T("rsRoute"))} ${RS.route.map(id => sx(L.pl[id].n)).join(" → ")}</p></div>`;
      }
      const st = L.st[RS.i], n = L.st.length, c = st.ch, pick = RS.chs[RS.i];
      const here = st.night && RS.route ? L.pl[RS.route[Math.min(RS.pos || 0, RS.route.length - 1)]] : null;
      const sus = sc.sus ? `<div class="sus"><span>${esc(T("rsSus"))}</span><b><i style="width:${RS.sus}%;background:hsl(${Math.round(120 - RS.sus * 1.2)},75%,52%)"></i></b><em>${RS.sus}%</em></div>` : "";
      const an = RS.an ? `<div class="tw note">${RS.an.t === "moved" && here ? esc(T("rsAn_moved")) + " " + sx(here.n) : esc(T("rsAn_" + RS.an.t).replace("{n}", RS.an.d))}</div>` : "";
      const twk = RS.twAt[RS.i], tw = twk == null ? "" : L.tw[twk].to
        ? `<div class="tw"><small>${esc(T("rsTw"))}</small>${esc(T("rsTwFor").replace("{a}", nm(rp(L.tw[twk].to))))}</div>`
        : `<div class="tw"><small>${esc(T("rsTwAuto"))}</small>${sx(L.tw[twk].x)}</div>`;
      const R = RS.run, run = !sc.sus ? "" : !R ? `<p class="gfree">${esc(T("rsReadyS").replace("{n}", stM(st)))}</p>`
        : R.done ? `<div class="rclock up">${esc(T(isLove(st) ? "rsLoveDone" : "rsTimeUp"))}</div>`
        : `<div class="rclock"><b>${mmss(Math.max(0, Math.ceil((R.end - Date.now()) / 1000)))}</b><span>${esc(T("rsPlay"))}</span>${R.at.length ? "" : `<button type="button" class="stt mini" data-act="rskip">${esc(T("rsSkip"))}</button>`}</div>`;
      if (c && pick == null && RS.chOpen) return `<div class="gd lf rs st"><div class="sthd"><small>${sc.e} ${sx(L.t)}</small><span class="sph">${RS.i + 1}/${n}</span></div><h2>${esc(T("rsChH"))}</h2><div class="chq"><b>${sx(c.q)}</b>${c.o.map((o, i) => `<button type="button" class="setb" data-act="rch" data-v="${i}"><b>${sx(o[0])}</b></button>`).join("")}</div></div>`;
      const ch = !c || pick == null ? ""
        : `<div class="tw"><small>${sx(c.o[pick][0])}</small>${sx(c.o[pick][1])}${c.o[pick][2] ? ` <em class="up">${esc(T("rsAn_up").replace("{n}", Math.round(c.o[pick][2] * LVK[RS.lv])))}</em>` : ""}</div>`;
      // Bosqich sahifalari: tepaga surib o'tiladi
      const pgs = [`<h2>${sx(st.t)}</h2>
        <p class="rtx">${sx(st.x)}</p>
        ${here ? `<div class="here"><b>${esc(T("rsHere"))} ${sx(here.n)}</b>${sx(here.x)}${RS.route.length > 1 ? `<small>${esc(T("rsRoute"))} ${RS.route.map(id => sx(L.pl[id].n)).join(" → ")}</small>` : ""}</div>` : ""}
        <div class="say"><small>${esc(T("rsSay").replace("{a}", nm(rp(st.s[0]))))}</small>«${sx(st.s[1])}»</div>
        ${isLove(st) && RS.love ? `<div class="tw love">${esc(T(RS.love === "hot" ? "rsLoveHot" : "rsLoveSoft"))}</div>` : ""}`], lbl = [];
      if (an || tw || ch) { pgs.push(`<h3>${esc(T("rsPgTw"))}</h3>${an}${tw}${ch}`); lbl.push(T("rsPgTw")); }
      if (st.h && (!RS.two || myR() === "b")) { const tl = T("rsTipH").replace("{a}", nm(rp("b"))); pgs.push(`<h3>💡 ${esc(tl)}</h3><ul class="tips">${st.h.map(x => `<li>${sx(x)}</li>`).join("")}</ul>`); lbl.push(tl); }
      const pk = RS.i + ":" + pgs.length; if (rsPgK !== pk) { rsPgK = pk; rsPg = 0; } rsPg = Math.min(rsPg, pgs.length - 1);
      return `<div class="gd lf rs st"><div class="sthd"><small>${sc.e} ${sx(L.t)}</small><span class="sph">${esc(T("rsStage").replace("{n}", RS.i + 1).replace("{m}", n))}</span></div>${sus || `<div class="sbar"><i style="width:${Math.round((RS.i + 1) / n * 100)}%"></i></div>`}${run}
        ${pagerHtml(pgs, rsPg, lbl, "rpg")}
        <div class="rbtns"><button type="button" class="stt mini" data-act="rpeek">${esc(T("rsPeek"))}</button>${sc.sus ? "" : `<button type="button" class="stt mini" data-act="rtmr">⏱ ${esc(T("stMin").replace("{n}", st.m))}</button>`}<button type="button" class="stt mini rstop${rsQ ? " q" : ""}" data-act="rstop">${esc(T(rsQ ? "rsStopQ" : "rsStop"))}</button></div></div>`;
    }
    if (RS.view === "check") {
      // Har bir savol alohida sahifada: a-maqsad, a-jumla, b-maqsad, b-jumla
      const cp = RS.cp || 0, r = cp < 2 ? "a" : "b", i = cp % 2, c = L.cards[r][RS.ci[r]], n = nm(rp(r)), y0 = RS.ok[r][i];
      const t = i ? "«" + c.l + "»" : RS.soft && c.gs ? c.gs : c.g;
      return `<div class="gd lf rs ck"><div class="sthd"><small>${esc(T("rsCheck"))}</small><span class="sph">${cp + 1}/4</span></div>${cp ? "" : `<p class="rtx">${esc(T(sc.sus ? "rsCheckS" : "rsCheckT"))}</p>`}
        <div class="cq"><span>${esc(T(i ? "rsQLine" : "rsQGoal").replace("{a}", n))}</span><div class="tw">${sx(t)}</div><div class="yn">${[1, 0].map(y => `<button type="button" data-act="rok" data-v="${r}${i}" data-y="${y}" aria-pressed="${y0 === y}">${esc(T(y ? "rsYes" : "rsNo"))}</button>`).join("")}</div></div></div>`;
    }
    if (RS.view === "vote") {
      const r = RS.vp < 2 ? "a" : "b";
      if (RS.vp % 2 === 0) return passHtml(r, "rsVoteH");
      const m = RS.mid ? "2" : "";
      return `<div class="gd lf"><h2>${esc(T("rsVoteH"))}</h2><p class="rtx">${esc(T("rsVoteT" + m))}</p>${["h", "s", "x"].map(v => `<button type="button" class="setb vote" data-act="rvote" data-v="${v}"><b>${esc(T("rsV" + m + "_" + v))}</b></button>`).join("")}</div>`;
    }
    if (RS.view === "end") {
      const R = RS.res, h = R === "fail" ? (RS.caught ? "rsCaught" : "rsEndFail") : "rsEnd_" + R;
      const txt = R === "stop" ? esc(T("rsStopT")) : R === "ok" ? esc(T("rsSecretT")) : sx(L.end[R]);
      const sc2 = RS.pts ? `<div class="score">${esc(nm(rp("a")))}: ${RS.pts[0]}/2 · ${esc(nm(rp("b")))}: ${RS.pts[1]}/2</div><div class="tw win">${esc(RS.pts[0] === RS.pts[1] ? T("rsTie") : T("rsWin").replace("{a}", nm(rp(RS.pts[0] > RS.pts[1] ? "a" : "b"))))}</div>` : "";
      return `<div class="gd lf rs">${head}<h2>${esc(T(h))}</h2><p class="rtx">${txt}</p>
        ${RS.wish ? `<div class="tw">${esc(T("rsWish").replace("{a}", nm(rp(RS.wish))))}</div>` : ""}
        ${R === "fail" ? `<div class="tw pen">${esc(tr(...window.PENALTY[RS.pen]))}</div>${S.mood !== "soft" ? `<p class="gfree">${esc(T("rsHotLock"))}</p>` : ""}` : ""}
        ${sc2}${sc.p2 && !RS.p2 && ["hot", "soft"].includes(R) ? `<div class="tw note">${esc(T("rsP2Saved"))}</div>` : ""}</div>`;
    }
    // exit — rollardan chiqish
    return `<div class="gd lf rs exit"><h2>${esc(T("rsExit"))}</h2><p class="rtx">${esc(T("rsExitT"))}</p>
      ${sc.hidden ? `<p class="rtx">${esc(T("rsExitH"))}</p><div class="real">${esc(T("rsReal"))}</div>` : ""}</div>`;
  }
  function cardHtml(r, extra) {
    const c = RSL().cards[r][RS.ci[r]];
    return `<div class="gd lf sec"><small>${esc(T("rsCard"))}</small><h2>${esc(nm(rp(r)))}</h2><p class="rtx">${sx(c.c)}</p>
        <div class="lbl">${esc(T("rsGoal"))}</div><div class="tw">${sx(RS.soft && c.gs ? c.gs : c.g)}</div>
        <div class="lbl">${esc(T("rsLine"))}</div><div class="tw">«${sx(c.l)}»</div><p class="gfree">${esc(T("rsMind"))}</p>${extra || ""}</div>`;
  }
  function rsList() {
    const card = ([id, e, uz, ru]) => { const sc = SCN(id); return `<button type="button" class="scb${sc ? "" : " soon"}" data-act="rgo" data-v="${id}"><i>${e}</i><b>${esc(tr(uz, ru))}</b><span>${esc(sc ? T("stTotal").replace("{n}", sMins(sc)) : T("rsSoon"))}</span></button>`; };
    const H = window.SCENE_LIST;
    let hid = "";
    const ylw = RT && RT.c === "y", yl = ylw && Date.now() < RT.until;
    if (S.mood !== "soft" && ylw) hid = yl ? `<div class="setb lock"><b>${esc(T("rsHidden"))}</b><span>${esc(T("rtHidY"))} ${esc(rtLeftT(RT.until))}</span></div>`
      : `<button type="button" class="setb lock" data-act="tqst"><b>${esc(T("rsHidden"))}</b><span>${esc(T("rtHidRedo"))}</span></button>`;
    else if (S.mood !== "soft") hid = cheatOn()
      ? `<div class="lbl">${esc(T("rsHiddenOn"))}</div><div class="scg">${H.hidden.map(card).join("")}</div>`
      : paired() && S.cheatOK ? `<div class="setb lock"><b>${esc(T("rsHidden"))}</b><span>${esc(T("rpCWaitL").replace("{b}", partner()))}</span></div>`
      : `<button type="button" class="setb lock" data-act="rlock"><b>${esc(T("rsHidden"))}</b><span>${esc(T("rsHiddenD"))}</span></button>`;
    const old = RT && Date.now() - RT.at > M30 ? `<button type="button" class="setb lock" data-act="tqst"><b>${esc(T("rtOld"))}</b><span>${esc(T("rtOldD"))}</span></button>` : "";
    const N = load("rsnext", null), nx = N && SCN(N.id) && SCN(N.id).p2 ? `<div class="p2row"><button type="button" class="setb p2" data-act="rp2"><b>⏳ ${esc(T("rsP2"))}: ${SCN(N.id).e} ${esc(tr(SCN(N.id).uz.t, SCN(N.id).ru.t))}</b><span>${esc(T("rsP2D"))}</span></button><button type="button" class="p2x" data-act="rp2x" aria-label="${esc(T("del"))}">✕</button></div>` : "";
    return `<div class="gd lf rs"><h2>${esc(T("g_role"))}</h2>${old}${nx}<p class="rtx">${esc(T("rsIntro"))}</p><div class="scg">${H.main.map(card).join("")}</div>${hid}</div>`;
  }
  function consentHtml() {
    if (RC.p === 1) return `<div class="gd pass"><div class="pic">📱</div><h2>${esc(T("rsCPass").replace("{n}", nm(2)))}</h2><button type="button" class="go" data-act="rcok">${esc(T("rsReady"))}</button></div>`;
    const p = RC.one ? ME() : RC.p ? 2 : 1;
    return `<div class="gd lf"><h2>${esc(T("rsCQ").replace("{n}", nm(p)))}</h2><p class="rtx">${esc(T("rsCT"))}</p>
      <button type="button" class="go" data-act="rcy" data-v="1">${esc(T("rsCYes"))}</button><button type="button" class="more" data-act="rcy" data-v="0">${esc(T("rsCNo"))}</button></div>`;
  }

  // ===== Tayyorlik testi (psixologik o'z-o'zini tekshirish) va kunlik tekshiruv =====
  // Javoblar saqlanmaydi — faqat natija rangi va sanasi.
  let RT = load("rtest", null), TQ = null;
  const H24 = 864e5, M30 = 30 * H24;
  const rtSave = () => store("rtest", RT);
  const RT_DOM = [[1, 2, 3, 4], [5, 6, 7], [8, 9, 10], [11, 12, 13], [14, 15, 16, 17], [18, 19, 20]];
  const RT_REV = [1, 3, 9, 12, 14, 17], RT_FLAG = [4, 16, 20];
  // Qisqa test: har mavzudan eng muhim savollar (12 ta); javob — Yo'q (1), Ba'zan (3), Ha (5)
  const RT_Q = [1, 4, 5, 6, 9, 10, 11, 15, 16, 17, 19, 20], RT_N = RT_Q.length, RT_V = [[5, "rtYes"], [3, "rtSome"], [1, "rtNo"]];
  const rtOK = () => !!RT && RT.c === "g";
  const morning = () => { const d = new Date(Date.now() - 6 * 36e5); d.setHours(0, 0, 0, 0); return d.getTime() + H24 + 6 * 36e5; };
  // Bitta odamning natijasi: har yo'nalish xavfi 0..1, bayroq, umumiy
  function rtScore(ans) {
    // ans[i] — RT_Q[i]-savolga javob; xavf 0..1
    const R_ = {}; ans.forEach((v, i) => { const q = RT_Q[i]; R_[q] = (RT_REV.includes(q) ? 5 - v : v - 1) / 4; });
    const r = Object.values(R_);
    const dom = RT_DOM.map(d => { const qs = d.filter(q => q in R_); return qs.length ? qs.reduce((n, q) => n + R_[q], 0) / qs.length : 0; });
    const fd = RT_FLAG.filter(q => (ans[RT_Q.indexOf(q)] || 0) >= 4).map(q => RT_DOM.findIndex(d => d.includes(q))), flag = fd.length > 0, all = r.reduce((a, b) => a + b, 0) / r.length;
    const c = flag || all >= .6 ? "r" : dom[1] >= .5 || dom[2] >= .5 ? "y" : "g";
    return { dom, flag, fd, c };
  }
  function rtState() {
    if (!RT) return "new";
    const now = Date.now();
    if (RT.c === "r") return now < RT.until ? "lock" : "redo";
    if (RT.nl && now < RT.nl) return "nlock";
    if (RT.pw) return "pwait";
    if (RT.n !== dayKey() && RT.day !== dayKey()) return "night";
    if (RT.nw) return "nwait";
    return null;
  }
  const rtLeftT = t => { const m = Math.max(1, Math.ceil((t - Date.now()) / 6e4)); return T("rtLeft").replace("{h}", Math.floor(m / 60)).replace("{m}", m % 60); };
  const rtHelp = () => `<div class="rtgo"><button type="button" class="setb" data-go="qa"><b>${esc(T("rtGoQa"))}</b><span>${esc(T("rtGoQaD"))}</span></button><button type="button" class="setb" data-go="help"><b>${esc(T("rtGoHelp"))}</b><span>${esc(T("rtGoHelpD"))}</span></button></div>`;
  const tqPass = p => `<div class="gd pass"><div class="pic">📱</div><h2>${esc(T("rsCPass").replace("{n}", nm(p)))}</h2><p>${esc(T("rtPassT"))}</p><button type="button" class="go" data-act="tqok">${esc(T("rsReady"))}</button></div>`;
  function rtGate() {
    const st = rtState();
    if (!st) return null;
    if (st === "new" || st === "redo") return `<div class="gd lf rt"><h2>🧠 ${esc(T("rtH"))}</h2><p class="rtx">${esc(T(st === "new" ? "rtIntro" : "rtRedo"))}</p>
      <div class="how"><ol>${["rtI1", "rtI2", "rtI4"].map(k => `<li>${esc(T(k))}</li>`).join("")}</ol></div>
      <button type="button" class="go" data-act="tqst">${esc(T("rtStart"))}</button></div>`;
    if (st === "lock") return `<div class="gd lf rt"><h2>🔒 ${esc(T("rtLockH"))}</h2><p class="rtx">${esc(T("rtLockT"))}</p><div class="tw">${esc(rtLeftT(RT.until))}</div>${rtHelp()}</div>`;
    if (st === "pwait") return `<div class="gd lf rt"><h2>🧠 ${esc(T("rtH"))}</h2><div class="tw note">${esc(T("rpTW").replace("{b}", partner()))}</div>${rpWait()}</div>`;
    if (st === "nwait") return `<div class="gd lf rt"><h2>🌙 ${esc(T("rnH"))}</h2><div class="tw note">${esc(T("rpNW").replace("{b}", partner()))}</div>${rpWait()}</div>`;
    if (st === "nlock") return `<div class="gd lf rt"><h2>🌙 ${esc(T("rnLockH"))}</h2><p class="rtx">${esc(T("rnLockT"))}</p>${rtHelp()}</div>`;
    return `<div class="gd lf rt"><h2>🌙 ${esc(T("rnH"))}</h2><p class="rtx">${esc(T("rnIntro"))}</p><button type="button" class="go" data-act="tqnight">${esc(T("rtStart"))}</button></div>`;
  }
  function tqHtml() {
    const Q = TQ;
    if (Q.v === "pass") return tqPass(Q.p);
    if (Q.v === "q") {
      const i = Q.a[Q.p].length, q = RT_Q[i], d = RT_DOM.findIndex(x => x.includes(q));
      return `<div class="gd lf rt"><div class="rthd"><small>${esc(nm(Q.p))} · ${i + 1}/${RT_N}</small>${i ? `<button type="button" class="rtbk" data-act="tqback">‹ ${esc(T("rtBk"))}</button>` : ""}</div><div class="rtbar"><i style="width:${(i / RT_N) * 100}%"></i></div>
        <div class="lbl">${esc(T("rtD" + (d + 1)))}</div><h2 class="rtq">${esc(T("rtQ" + q))}</h2>
        <div class="rtsc r3">${RT_V.map(([v, k]) => `<button type="button" data-act="tqa" data-v="${v}">${esc(T(k))}</button>`).join("")}</div>
</div>`;
    }
    if (Q.v === "res") {
      const c = Q.c;
      return `<div class="gd lf rt res ${c}"><div class="rtic">${{ g: "🟢", y: "🟡", r: "🔴" }[c]}</div><h2>${esc(T("rtR_" + c))}</h2><p class="rtx">${esc(T("rtRT_" + c))}</p>
        <p class="gfree">${esc(T("rtAnon"))}</p><button type="button" class="go" data-act="tqadv">${esc(T("rtAdv"))}</button></div>`;
    }
    if (Q.v === "adv") {
      const R = Q.s[Q.p], lv = (x, i) => R.fd.includes(i) ? "r" : x < .35 ? "g" : x < .6 ? "y" : "r";
      const tips = R.dom.map((x, i) => [x, i]).filter(([x, i]) => lv(x, i) !== "g").sort((a, b) => b[0] - a[0]).slice(0, 2);
      return `<div class="gd lf rt sec"><small>${esc(T("rtMine"))}</small><h2>${esc(nm(Q.p))}</h2>
        <div class="rtdom">${R.dom.map((x, i) => `<div><i class="${lv(x, i)}"></i>${esc(T("rtD" + (i + 1)))}</div>`).join("")}</div>
        ${R.flag ? `<div class="tw pen">${esc(T("rtFlag"))}</div>` : tips.length ? tips.map(([, i]) => `<div class="tw">${esc(T("rtA" + (i + 1)))}</div>`).join("") : `<div class="tw">${esc(T("rtAllOk"))}</div>`}
        <button type="button" class="go" data-act="tqnext">${esc(T("rsHid"))}</button></div>`;
    }
    if (Q.v === "night") {
      const A = Q.n[Q.p] || [];
      return `<div class="gd lf rt"><small>🌙 ${esc(T("rnH"))} · ${esc(nm(Q.p))}</small><div class="chk">
        ${[1, 2, 3].map(k => `<div class="cq"><span>${esc(T("rnQ" + k))}</span><div class="yn">${[1, 0].map(y => `<button type="button" data-act="tqn" data-v="${k - 1}" data-y="${y}" aria-pressed="${A[k - 1] === y}">${esc(T(y ? "rsYes" : "rsNo"))}</button>`).join("")}</div></div>`).join("")}</div>
        ${A.filter(x => x != null).length === 3 ? `<button type="button" class="go" data-act="tqndone">${esc(T("rsReady"))}</button>` : ""}</div>`;
    }
    return "";
  }
  function tqAct(a, v, b) {
    const Q = TQ;
    // Ikki telefonda: har kim faqat o'zi javob beradi — telefon uzatilmaydi
    if (a === "tqst") { const p = ME(); TQ = paired() ? { k: "test", v: "q", p, a: { [p]: [] }, one: 1 } : { k: "test", v: "pass", p: 1, a: { 1: [], 2: [] } }; return; }
    if (a === "tqnight") { const p = ME(); TQ = paired() ? { k: "night", v: "night", p, n: { [p]: [] }, one: 1 } : { k: "night", v: "pass", p: 1, n: { 1: [], 2: [] } }; return; }
    if (a === "tqseen") { store("rtseen", RT.k); if (RT.c === "g" && S.mood !== "soft" && !S.cheatOK) RC = { p: 0, y: [], one: 1 }; return; }
    if (!Q) return;
    if (a === "tqok") { Q.v = Q.k === "night" ? "night" : Q.ret ? "adv" : "q"; return; }
    if (a === "tqback") { Q.a[Q.p].pop(); return; }
    if (a === "tqa") {
      Q.a[Q.p].push(+v);
      if (Q.a[Q.p].length < RT_N) return;
      if (Q.one) {
        const sc = rtScore(Q.a[Q.p]), now = Date.now(); Q.s = { [Q.p]: sc }; Q.a = null; // javoblar darhol unutiladi
        if (sc.c !== "g") { S.cheatOK = false; saveS(); }
        rtPush({ at: now, day: dayKey(), c: sc.c, until: sc.c === "g" ? 0 : now + H24, n: dayKey(), nl: 0 }); rtCalc();
        Q.v = "adv"; chime(); return;
      }
      if (Q.p === 1) { Q.p = 2; Q.v = "pass"; return; }
      Q.s = { 1: rtScore(Q.a[1]), 2: rtScore(Q.a[2]) }; Q.a = null; // javoblar darhol unutiladi
      const cs = [Q.s[1].c, Q.s[2].c], c = cs.includes("r") ? "r" : cs.includes("y") ? "y" : "g", now = Date.now();
      RT = { at: now, day: dayKey(), c, until: c === "g" ? 0 : now + H24, n: dayKey() };
      if (c !== "g") { S.cheatOK = false; saveS(); }
      if (c === "r" && RS) { rsClear(); RS = null; rsSave(); }
      rtSave(); Q.c = c; Q.v = "res"; chime(); return;
    }
    if (a === "tqadv") { Q.p = 1; Q.ret = 1; Q.v = "pass"; return; }
    if (a === "tqnext") {
      if (Q.one) { TQ = null; return; }
      if (Q.p === 1) { Q.p = 2; Q.v = "pass"; return; }
      TQ = null;
      if (Q.c === "g" && S.mood !== "soft") RC = { p: 0, y: [] };
      return;
    }
    if (a === "tqn") { const A = Q.n[Q.p]; A[+v] = +b.dataset.y; return; }
    if (a === "tqndone") {
      if (Q.one) {
        const A = Q.n[Q.p], x = Object.assign({}, rtMe());
        if (A[0] === 1 || A[1] === 0) x.nl = morning(); else { x.n = dayKey(); toast("rnOk"); }
        rtPush(x); rtCalc(); TQ = null; return;
      }
      if (Q.p === 1) { Q.p = 2; Q.v = "pass"; return; }
      const bad = [1, 2].some(p => Q.n[p][0] === 1 || Q.n[p][1] === 0);
      if (bad) { RT.nl = morning(); if (RS) { rsClear(); RS = null; rsSave(); } } else { RT.n = dayKey(); toast("rnOk"); }
      rtSave(); TQ = null;
    }
  }
  function rsOpen(id) {
    const sc = SCN(id);
    if (!sc) return toast("rsSoonT");
    RS = { id, view: "intro", v: "a", lv: 1 }; rsSave();
  }
  function rsStart() {
    const L = RSL();
    Object.assign(RS, { view: "secret", sp: 0, ci: RS.nci || { a: rnd(L.cards.a.length), b: rnd(L.cards.b.length) }, i: 0, sus: 0, run: null, pick: null, route: null, pos: 0, love: null, mid: 0, wish: null, soft: S.mood === "soft", tw: [], twAt: {}, chs: {}, ok: { a: [null, null], b: [null, null] }, al: null, an: null, tq: null, pk: null });
    audioOn(); markNight(); if (SCN(RS.id).sus) wake(true);
  }
  // Xavf signallari (shubhali sahnalar): bosqich vaqti yurayotganda — o'ynab turganingizda keladi
  function rsClear() { clearInterval(rsAlT); rsAlT = null; }
  function rsArm() {
    if (S.mode !== "role" || !$("home").hidden || !RS || RS.view !== "stage" || !SCN(RS.id).sus) return rsClear();
    if ((RS.al || (RS.run && !RS.run.done)) && !rsAlT) rsAlT = setInterval(rsTick, 250);
  }
  // Bosqichni boshlash: xavflar vaqt ichida tasodifiy paytlarga taqsimlanadi (tartibi saqlanadi)
  // Bosqich daqiqasi: tunda 3 joy bo'lsa — 8 daqiqa
  // 4-bosqich (yashirin sahnada) — yaqinlik vaqti: 🔥 bo'lsa 10 daqiqa
  const isLove = st => SCN(RS.id).hidden && st === RSL().st[3];
  const stM = st => isLove(st) && RS.love === "hot" ? 10 : st.night && RS.route && RS.route.length > 2 ? 8 : st.m;
  const plName = id => RSL().pl[id].n;
  // Xavf obyekti: oddiy (k), joyga bog'liq (p, k) yoki boshqa joyga qochish (mv)
  function evOf(a) {
    const L = RSL(), st = L.st[RS.i];
    if (a.mv) { const P = L.pl[a.from]; return { k: "hide", mv: 1, x: P.esc.replace("{to}", L.pl[a.to].n), b: P.go }; }
    return a.p ? L.pl[a.p].evs[a.k] : st.evs[a.k];
  }
  // Oson rejimda yaqinlik paytida faqat yengil ("jim bo'ling") xavflar
  const pickN = (E, n, soft) => { let ix = E.map((e, i) => i); if (soft && ix.some(i => E[i].k === "hush")) ix = ix.filter(i => E[i].k === "hush"); return ix.sort(() => Math.random() - .5).slice(0, Math.min(n, ix.length)).sort((x, y) => x - y); };
  function rsRun() {
    const L = RSL(), st = L.st[RS.i], now = Date.now();
    if (st.night && !RS.route) RS.route = [L.plr[L.plr.length - 1]];
    const dur = stM(st) * 60000, lim = Math.max(20000, dur - 20000), q = [];
    if (st.night) {
      const R = RS.route, seg = dur / R.length, n = R.length > 1 ? 1 : [1, 2, 3][RS.lv];
      R.forEach((p, s) => {
        const ks = pickN(L.pl[p].evs, n, RS.lv === 0);
        ks.forEach((k, j) => q.push({ t: now + s * seg + seg * .85 * (j + .2 + Math.random() * .6) / ks.length, e: { p, k } }));
        if (s < R.length - 1) q.push({ t: now + (s + 1) * seg - 5000, e: { mv: 1, from: p, to: R[s + 1] } });
      });
      RS.pos = 0;
    } else {
      const E = st.evs || [], idx = isLove(st) ? pickN(E, [1, 2, 3][RS.lv], RS.lv === 0) : pickN(E, [1, 2, 3][RS.lv] + (st.m >= 6 ? 1 : 0));
      idx.forEach((k, j) => q.push({ t: now + Math.min(lim, dur * (j + .2 + Math.random() * .6) / idx.length), e: { k } }));
    }
    q.sort((x, y) => x.t - y.t);
    RS.run = { end: now + dur, done: 0, ev: q.map(x => x.e), at: q.map(x => x.t) };
    audioOn(); wake(true);
  }
  function rsFire() {
    if (!RS || RS.view !== "stage" || RS.al || !RS.run) return;
    RS.run.at.shift(); const ev = RS.run.ev.shift();
    RS.al = Object.assign({}, typeof ev === "number" ? { k: ev } : ev, { end: Date.now() + LVC[RS.lv] * 1000 }); RS.an = null; rsSave();
    bell(); lifeRe();
  }
  function rsTick() {
    if (!RS || RS.view !== "stage") return rsClear();
    const now = Date.now();
    if (RS.al) {
      const left = Math.ceil((RS.al.end - now) / 1000);
      if (left <= 0) return rsResolve(-1);
      const el = $("card").querySelector(".alc"); if (el) el.textContent = left;
      return;
    }
    const R = RS.run; if (!R || R.done) return rsClear();
    if (RS.pk || RS.tq) return;
    if (R.at.length && now >= R.at[0]) return rsFire();
    if (!R.at.length && now >= R.end) { R.done = 1; rsSave(); rsClear(); chime(); return lifeRe(); }
    const el = $("card").querySelector(".rclock b"); if (el) el.textContent = mmss(Math.max(0, Math.ceil((R.end - now) / 1000)));
  }
  function rsSus(d) { RS.sus = Math.min(100, RS.sus + d); if (RS.sus < 100) return false; rsClear(); stTimerStop(); Object.assign(RS, { view: "end", res: "fail", caught: 1, al: null, pen: rsPen() }); rsSave(); bell(); return true; }
  function rsResolve(opt) {
    clearInterval(rsAlT); rsAlT = null;
    const e = evOf(RS.al); let d;
    if (e.mv) { d = opt < 0 ? Math.round(LVM[RS.lv] * 1.25) : 0; RS.pos = (RS.pos || 0) + 1; }
    else if (e.k === "ask") d = Math.round((opt < 0 ? Math.max(...e.o.map(o => o[1])) + 10 : e.o[opt][1]) * LVK[RS.lv]);
    else d = opt < 0 ? Math.round(LVM[RS.lv] * (e.k === "hush" ? 2 / 3 : 1)) : 0;
    RS.al = null; RS.an = { t: opt < 0 ? "miss" : d ? "up" : e.mv ? "moved" : "safe", d };
    if (!rsSus(d)) rsSave();
    lifeRe(); rsArm();
  }
  function rsDraw() {
    if (rsTip) { rsTip = false; return "local"; }
    if (RS.two) { const r = rpDraw(); if (r) return r; }
    const L = RSL(), sc = SCN(RS.id);
    if (RS.view === "intro") return rsStart();
    if (RS.view === "secret") { if (++RS.sp > 3) RS.view = "stage"; return; }
    if (RS.view === "stage") {
      if (RS.pk) { if (RS.pk.sp) RS.pk = null; else RS.pk.sp = 1; return; }
      if (RS.tq) { if (RS.tq.sp) RS.tq = null; else RS.tq.sp = 1; return; }
      if (sc.sus && !RS.run) return rsRun();
      if (L.st[RS.i].pick && !RS.route) { if (!RS.pick) RS.pick = { sp: RS.two ? 1 : 0, c: {} }; else if (RS.pick.sp % 2 === 0) RS.pick.sp++; return; }
      if (RS.pick) RS.pick.sp = 5;
      if (L.st[RS.i].ch && RS.chs[RS.i] == null) { RS.chOpen = 1; return; }
      rsClear(); stTimerStop(); RS.an = null; RS.run = null; RS.i++; rsQ = false;
      if (RS.i >= L.st.length) { RS.view = "check"; wake(false); }
      else {
        // Yashirin sahnada yaqinlik bosqichidan oldin — yashirin ovoz
        if (sc.hidden && RS.i === 3 && !RS.love) Object.assign(RS, { view: "vote", vp: 0, vt: {}, mid: 1 });
        // Burilish o'zi chiqadi: 3-bosqichda (oddiy sahnalarda)
        if (RS.i === 2 && !sc.sus && L.tw && L.tw.length) { const k = rnd(L.tw.length); RS.tw = [k]; RS.twAt[2] = k; if (L.tw[k].to) RS.tq = { k, sp: 0 }; }
      }
      return;
    }
    if (RS.view === "check") {
      if ((RS.cp || 0) < 3) { RS.cp = (RS.cp || 0) + 1; return; }
      return rsCheckEnd();
    }
    if (RS.view === "vote") { RS.vp++; return; }
    if (RS.view === "end") { rsP2Store(); RS.view = "exit"; return; }
    if (RS.view === "exit") { RS = null; chime(); }
  }
  // 1-qism yaxshi tugasa — 2-qism saqlanadi; 2-qism tugasa — o'chiriladi
  function rsP2Store() {
    const sc = SCN(RS.id);
    if (sc.p2 && !RS.p2 && ["hot", "soft"].includes(RS.res)) store("rsnext", { id: RS.id, ci: RS.ci, v: RS.v, lv: RS.lv });
    if (RS.p2 && RS.res) store("rsnext", null);
  }
  // Jazo: ikki telefonda ikkalasida bir xil chiqishi uchun sahna raqamidan olinadi
  const rsPen = () => RS.two ? [...RS.sid].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7) % window.PENALTY.length : rnd(window.PENALTY.length);
  function rsCheckEnd() {
    const sc = SCN(RS.id), pa = (RS.ok.a[0] || 0) + (RS.ok.a[1] || 0), pb = (RS.ok.b[0] || 0) + (RS.ok.b[1] || 0); RS.pts = [pa, pb];
    if (!sc.sus && pa + pb < 2) return Object.assign(RS, { view: "end", res: "fail", pen: rsPen() });
    if (sc.hidden) return Object.assign(RS, { view: "end", res: "ok" });
    if (RS.soft) return Object.assign(RS, { view: "end", res: "soft" });
    return Object.assign(RS, { view: "vote", vp: 0, vt: {} });
  }
  function rsAct(b) {
    const a = b.dataset.act, v = b.dataset.v;
    if (a !== "rstop") rsQ = false;
    if (a === "rtip") { rsTip = true; return lifeRe(); }
    if (a === "rpg") { rsPg = +b.dataset.v; return pagerGo($("card"), rsPg); }
    if (a.startsWith("tq")) { tqAct(a, v, b); return lifeRe(a === "tqn"); }
    if (RS && RS.two && RS.view !== "intro") { const r = rpAct(a, v, b); if (r) return lifeRe(r === "keep"); }
    if (a === "rgo") rsOpen(v);
    if (a === "rp2") { const N = load("rsnext", null); if (N && SCN(N.id)) RS = { id: N.id, view: "intro", v: N.v || "a", lv: N.lv == null ? 1 : N.lv, p2: 1, nci: N.ci }; }
    if (a === "rp2x") store("rsnext", null);
    if (a === "rback") RS = null;
    if (a === "rvar") RS.v = v;
    if (a === "rlv") RS.lv = +v;
    if (a === "rlock") RC = { p: 0, y: [], one: paired() ? 1 : 0 };
    if (a === "rcy") {
      RC.y.push(v === "1");
      if (RC.one) { const ok = RC.y[0]; RC = null; S.cheatOK = ok; saveS(); const A = rtMe(); if (A) rtPush(A); toast(ok ? ((rtP() || {}).cok ? "rsCOpen" : "rpCWait") : "rsCClosed"); if (ok) chime(); }
      else if (RC.p === 0) RC.p = 1;
      else { const ok = RC.y.every(Boolean); RC = null; S.cheatOK = ok; saveS(); toast(ok ? "rsCOpen" : "rsCClosed"); if (ok) chime(); }
    }
    if (a === "rcok") RC.p = 2;
    if (a === "rtmr") return stTimer(b, RSL().st[RS.i].m);
    if (a === "rpeek") RS.pk = { sp: -1 };
    if (a === "rskip" && RS.run && !RS.run.at.length) { RS.run.done = 1; rsClear(); }
    if (a === "rpk") RS.pk = { r: v, sp: 0 };
    if (a === "rpkx") RS.pk = null;
    if (a === "rplace" && RS.pick) {
      const P = RS.pick;
      if (P.sp === 1) { P.c.a = v; P.sp = 2; }
      else if (P.sp === 3) { P.c.b = v; rsRoute(); }
    }
    if (a === "rch") {
      const o = RSL().st[RS.i].ch.o[+v]; RS.chs[RS.i] = +v; RS.chOpen = 0;
      if (o[2] && rsSus(Math.round(o[2] * LVK[RS.lv]))) return lifeRe();
    }
    if (a === "ral" && RS.al) return rsResolve(+v);
    if (a === "rok") { const r = v[0], i = +v[1]; RS.ok[r][i] = +b.dataset.y; }
    if (a === "rvote") {
      if (RS.vp === 1) { RS.vt.a = v; RS.vp = 2; }
      else { RS.vt.b = v; rsVoteEnd(); }
    }
    if (a === "rstop") {
      if (!rsQ) { rsQ = true; return lifeRe(true); }
      rsQ = false; rsClear(); stTimerStop(); wake(false); RS.view = "exit"; RS.al = null; RS.tq = null;
    }
    rsSave(); lifeRe(["rok", "rch"].includes(a));
  }

  function rsRoute() {
    const P = RS.pick, L = RSL(), ord = L.plr; P.sp = 4;
    if (P.c.a === P.c.b) { RS.route = [P.c.a]; RS.sus = Math.max(0, RS.sus - 10); }
    else { const two = ord.filter(x => x === P.c.a || x === P.c.b); RS.route = RS.lv === 2 ? ord.slice() : RS.lv === 1 ? two : two.slice(0, 1); }
    chime();
  }
  function rsVoteEnd() {
    const x = [RS.vt.a, RS.vt.b];
    const res = x.includes("x") ? "stop" : x[0] === "h" && x[1] === "h" ? "hot" : "soft";
    RS.wish = res === "soft" ? (x[0] === "h" ? "a" : x[1] === "h" ? "b" : null) : null;
    if (RS.mid) {
      RS.mid = 0; RS.love = res; RS.view = "stage"; RS.run = null;
      if (res === "stop") { RS.i = 4; RS.an = { t: "lstop", d: 0 }; }
    } else { RS.res = res; RS.view = "end"; }
    chime();
  }

  // ===== Rolli o'yin ikki telefonda =====
  // Serverda (shifrlangan): rs_s — umumiy sahna holati; rsi_1/rsi_2 — har kimning yashirin tanlovi (tayyorman, joy, ovoz, javob);
  // rt_1/rt_2 — test rangi va kechki tekshiruv (javoblarning o'zi hech qayerga yuborilmaydi); who_<uid> — telefon egasi kim.
  const ME = () => +(S.me || 1);
  const myR = () => rp("a") === ME() ? "a" : "b";
  const rpUid = () => (window.PAIR && window.PAIR.s.uid) || "";
  const rpPid = () => (window.PAIR && window.PAIR.s.pid) || "";
  const rpIt = (k, id) => { const s = window.PAIR && window.PAIR.s; return (s && s.items && (s.items[k] || []).find(x => x.id === String(id))) || null; };
  const rpV = () => load("rsv:" + rpPid(), { rv: 0, w: "" });
  const rpNewer = (x, y) => x.rv > y.rv || (x.rv === y.rv && x.w > y.w);
  let RIN = load("rsin", null), RPOK = { sid: null, v: [null, null] }, rpPeek = false;
  const rpFly = new Set();
  function rpPut(k, o) {
    if (!shLive()) return;
    const key = k + JSON.stringify(o); if (rpFly.has(key)) return;
    rpFly.add(key); window.PAIR.put(k, o).catch(() => {}).finally(() => rpFly.delete(key));
  }
  function rpPush() {
    const v = rpV(), o = { id: "s", st: RS, rv: v.rv + 1, w: rpUid(), ts: Date.now() };
    store("rsv:" + rpPid(), { rv: o.rv, w: o.w }); store("rsout", o); rpPut("rs", o);
  }
  const rpId = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), x => "abcdefghijkmnpqrstuvwxyz23456789"[x % 32]).join("");
  const rpMine = t => RIN && RS && RIN.sid === RS.sid && RIN.t === t ? RIN : null;
  const rpTheirs = t => { const x = rpIt("rsi", 3 - ME()); return x && RS && x.sid === RS.sid && x.t === t ? x : null; };
  const rpOf = (p, t) => p === ME() ? rpMine(t) : rpTheirs(t);
  function rpIn(t, v) {
    RIN = { id: String(ME()), sid: RS.sid, t, v, u: rpUid() }; store("rsin", RIN); rpPut("rsi", RIN);
    rpStep();
  }
  // Hozir ikkalangizning yashirin javobi kutilayotgan qadam
  function rpTok() {
    if (!RS || !RS.two) return null;
    if (RS.view === "secret") return "s";
    if (RS.view === "stage" && RS.pick && RS.pick.sp < 4 && !RS.al) return "p" + RS.i;
    if (RS.view === "vote") return "v" + (RS.mid ? "m" : "e") + RS.i;
    if (RS.view === "check") return "c";
    return null;
  }
  // Ikkalangiz ham javob bergan bo'lsa — keyingi holat (ikkala telefonda bir xil hisoblanadi)
  function rpStep() {
    const t = rpTok(); if (!t) return false;
    const A = rpOf(pA(), t), B = rpOf(3 - pA(), t);
    if (!A || !B) return false;
    if (t === "s") { RS.view = "stage"; chime(); }
    else if (t[0] === "p") { if (!RSL().pl[A.v] || !RSL().pl[B.v]) return false; RS.pick.c = { a: A.v, b: B.v }; rsRoute(); }
    else if (t[0] === "v") { RS.vt = { a: A.v, b: B.v }; rsVoteEnd(); }
    else { RS.ok = { a: A.v, b: B.v }; RS.cp = 3; rsCheckEnd(); chime(); }
    rsSave(); return true;
  }
  const rpTqMine = () => !!(RS && RS.tq && RSL().tw[RS.tq.k].to === myR());
  const rpSame = () => ((PS().items || {}).who || []).some(x => x.id !== rpUid() && x.me === ME());
  const rpWait = () => `<div class="pwait">⏳ ${esc(T("rpWaitP").replace("{b}", partner()))}</div>`;
  function rpHtml(sc, L) {
    const V = RS.view, me = myR();
    if (V === "inv") {
      const mine = RS.by === ME();
      const roles = `<div class="roles"><div><b>${esc(nm(rp("a")))}</b> — ${sx(L.ra)}</div><div><b>${esc(nm(rp("b")))}</b> — ${sx(L.rb)}</div></div>`;
      const opt = [sc.variants ? sx(L["v" + RS.v]) : "", sc.sus ? esc(T("rsLevel")) + ": " + esc(T("rsLv" + RS.lv)) : ""].filter(Boolean).join(" · ");
      return `<div class="gd lf rs"><h2>${sc.e} ${sx(L.t)}</h2><div class="tw note">${esc(T(mine ? "rpSent" : "rpInv").replace("{a}", partner()).replace("{b}", partner()))}</div>
${roles}${opt ? `<p class="gfree">${opt}</p>` : ""}${RS.p2 ? `<p class="gfree">⏳ ${esc(T("rsP2"))}</p>` : ""}
        <button type="button" class="more" data-act="rinvx">${esc(T(mine ? "rpCancel" : "rpDecline"))}</button></div>`;
    }
    if (V === "secret") return cardHtml(me, rpMine("s") ? rpWait() : "");
    if (V === "stage" && !RS.al) {
      if (rpPeek) return cardHtml(me);
      if (rpTqMine()) { const t = L.tw[RS.tq.k]; return `<div class="gd"><small>${esc(T("rsTwSecret"))}</small><h2>${esc(nm(rp(t.to)))}</h2><p class="stx">${sx(t.x)}</p></div>`; }
      if (RS.pick && RS.pick.sp < 4) {
        const x = rpMine("p" + RS.i);
        if (x) return `<div class="gd lf"><h2>${esc(T("rsPickT"))}</h2><p class="rtx">${esc(T("rpPicked"))} <b>${sx(L.pl[x.v].n)}</b></p>${rpWait()}</div>`;
        return `<div class="gd lf"><small>${esc(nm(ME()))}</small><h2>${esc(T("rsPickT"))}</h2><p class="rtx">${esc(T("rsPickH"))}</p>${L.plr.map(id => `<button type="button" class="setb" data-act="rplace" data-v="${id}"><b>${sx(L.pl[id].n)}</b><span>${sx(L.pl[id].d)}</span></button>`).join("")}</div>`;
      }
      return null;
    }
    if (V === "check") {
      if (RPOK.sid !== RS.sid) RPOK = { sid: RS.sid, v: [null, null], p: 0 };
      const c = L.cards[me][RS.ci[me]], done = rpMine("c"), A = done ? done.v : RPOK.v, n = nm(ME()), q = done ? -1 : RPOK.p;
      // Bir sahifada bitta savol (ekranga sig'ishi uchun); yuborilgach — ikkala javob qisqacha
      if (done) return `<div class="gd lf rs ck"><div class="sthd"><small>${esc(T("rsCheck"))}</small><span class="sph">${esc(n)}</span></div>${[0, 1].map(i => `<div class="tw">${esc(T(i ? "rsQLine" : "rsQGoal").replace("{a}", n))} <b>${esc(T(A[i] ? "rsYes" : "rsNo"))}</b></div>`).join("")}${rpWait()}</div>`;
      return `<div class="gd lf rs ck"><div class="sthd"><small>${esc(T("rsCheck"))}</small><span class="sph">${q + 1}/2</span></div>${q ? `<button type="button" class="rtbk" data-act="rokb">‹ ${esc(T("rtBk"))}</button>` : `<p class="rtx">${esc(T(sc.sus ? "rpCheckS" : "rpCheckT"))}</p>`}
        ${[q].map(i => `<div class="cq"><span>${esc(T(i ? "rsQLine" : "rsQGoal").replace("{a}", n))}</span><div class="tw">${sx(i ? "«" + c.l + "»" : RS.soft && c.gs ? c.gs : c.g)}</div><div class="yn">${[1, 0].map(y => `<button type="button" data-act="rok" data-v="${me}${i}" data-y="${y}" aria-pressed="${A[i] === y}"${done ? " disabled" : ""}>${esc(T(y ? "rsYes" : "rsNo"))}</button>`).join("")}</div></div>`).join("")}${done ? rpWait() : ""}</div>`;
    }
    if (V === "vote") {
      const m = RS.mid ? "2" : "", x = rpMine(rpTok());
      return `<div class="gd lf"><h2>${esc(T("rsVoteH"))}</h2><p class="rtx">${esc(T("rsVoteT" + m))}</p>${["h", "s", "x"].map(v => `<button type="button" class="setb vote" data-act="rvote" data-v="${v}" aria-pressed="${!!x && x.v === v}"${x ? " disabled" : ""}><b>${esc(T("rsV" + m + "_" + v))}</b></button>`).join("")}${x ? rpWait() : ""}</div>`;
    }
    return null;
  }
  function rpBtn() {
    const V = RS.view;
    if (V === "intro") return "rpInvite";
    if (V === "inv") return RS.by === ME() ? null : "rpAccept";
    if (V === "secret") return rpMine("s") ? null : "rpReady";
    if (V === "stage" && !RS.al) {
      if (rpPeek) return "rsHid";
      if (RS.tq) return rpTqMine() ? "rsHid" : null;
      if (RS.pick && RS.pick.sp < 4) return null;
    }
    if (V === "check") return rpMine("c") || RPOK.sid !== RS.sid || RPOK.v.some(x => x == null) ? null : "rpSend";
    if (V === "vote") return null;
    return undefined;
  }
  // "local" — faqat shu telefonda (serverga yuborilmaydi)
  function rpDraw() {
    const V = RS.view;
    if (V === "intro") { Object.assign(RS, { view: "inv", by: ME(), sid: rpId() }); return "push"; }
    if (V === "inv") { if (RS.by !== ME()) { rsStart(); return "push"; } return "local"; }
    if (V === "secret") { if (!rpMine("s")) rpIn("s", 1); return "local"; }
    if (V === "stage") {
      if (rpPeek) { rpPeek = false; return "local"; }
      if (RS.tq) { if (!rpTqMine()) return "local"; RS.tq = null; return "push"; }
      if (RS.pick && RS.pick.sp < 4) return "local";
      return false;
    }
    if (V === "check") { if (!rpMine("c") && RPOK.sid === RS.sid && RPOK.v.every(x => x != null)) rpIn("c", RPOK.v.slice()); return "local"; }
    if (V === "vote") return "local";
    if (V === "exit") { RS = null; chime(); return "local"; }
    return false;
  }
  function rpAct(a, v, b) {
    if (a === "rinvx") { RS = null; rsSave(); return true; }
    if (a === "rplace") { if (!rpMine("p" + RS.i)) rpIn("p" + RS.i, v); return true; }
    if (a === "rvote") { const t = rpTok(); if (t && !rpMine(t)) rpIn(t, v); return true; }
    if (a === "rok") { if (RPOK.sid !== RS.sid) RPOK = { sid: RS.sid, v: [null, null], p: 0 }; RPOK.v[+v[1]] = +b.dataset.y; if (+v[1] === 0) RPOK.p = 1; return "keep"; }
    if (a === "rokb") { RPOK.p = 0; return true; }
    if (a === "rpeek") { rpPeek = true; return true; }
    if (a === "rtmr") {
      const now = Date.now(), on = RS.tmr && RS.tmr.i === RS.i && RS.tmr.end > now;
      RS.tmr = on ? null : { i: RS.i, end: now + RSL().st[RS.i].m * 6e4 };
      stTimerStop(); audioOn(); rsSave(); return true;
    }
    return false;
  }
  // Umumiy taymer: ikkala telefonda bir xil vaqt
  function rpTimer() {
    if (!RS || !RS.two || RS.view !== "stage") return;
    const m = RS.tmr, now = Date.now(), btn = $("card").querySelector("[data-act=rtmr]");
    if (m && m.i === RS.i && m.end > now) { if (!stT && btn) stTimer(btn, (m.end - now) / 6e4); }
    else if (stT && S.mode === "role") stTimerStop();
  }
  function rpApply(it) {
    const was = RS;
    store("rsv:" + rpPid(), { rv: it.rv, w: it.w }); store("rsout", null);
    let nx = it.st && SCN(it.st.id) ? it.st : null;
    if (nx && Date.now() - (it.ts || 0) > 12 * 36e5) nx = null;
    if (nx && nx.view === "exit" && (!was || was.sid !== nx.sid)) nx = null;
    if (!nx && was && was.view === "intro") return;
    RS = nx; store("rs", RS);
    const vw = x => x ? [x.view, x.i, x.pick ? x.pick.sp : "", x.tq ? 1 : 0].join(":") : "";
    if (vw(was) !== vw(RS)) { rpPeek = false; rsTip = false; }
    if (!RS || RS.view !== "stage" || !was || was.i !== RS.i) { if (S.mode === "role") stTimerStop(); }
    rsClear();
    if (RS && RS.al && !(was && was.al)) bell();
    else if (RS && was && vw(was) !== vw(RS)) chime();
    if (RS && RS.view === "inv" && RS.by !== ME() && !(was && was.view === "inv")) { toast("rpInvT"); bell(); }
    if (!RS && was && was.view === "inv" && was.by === ME()) toast("rpDecl");
    if (RS && RS.view === "exit" && was && was.view !== "exit") { rsP2Store(); wake(false); }
    if (RS && RS.view === "stage" && RS.run && !RS.run.done) wake(true);
  }
  // Menga javob kutilyaptimi (o'yinlar bo'limida qizil belgi)
  const rpNeed = () => !!(paired() && RS && RS.two && ((RS.view === "inv" && RS.by !== ME()) || (rpTok() && !rpMine(rpTok()))));
  function rpDot() {
    const n = rpNeed(), g = document.querySelector('.gcard[data-go="role"]');
    if (g) g.classList.toggle("dot", n);
    if ($("gmdot")) $("gmdot").hidden = !n;
  }
  let rpSig = "";
  function rpSync(s) {
    if (!paired() || !shLive()) return;
    const uid = rpUid(), w = (s.items.who || []).find(x => x.id === uid);
    if (uid && (!w || w.me !== ME())) rpPut("who", { id: uid, me: ME() });
    // Test yozuvim serverda yo'q yoki eskirgan bo'lsa — qayta yuboramiz
    const A = rtMe(); if (A) { const x = rpIt("rt", ME()), key = o => o ? [o.c, o.at, o.n, o.nl, !!o.cok, o.u].join() : ""; if (key(x) !== key(Object.assign({}, A, { cok: !!S.cheatOK, u: uid }))) rtPush(A); }
    if (RIN && RS && RIN.sid === RS.sid) { const x = rpIt("rsi", ME()); if (!x || x.sid !== RIN.sid || x.t !== RIN.t || x.u !== uid) rpPut("rsi", RIN); }
    const it = rpIt("rs", "s"), out = load("rsout", null);
    if (out) {
      if (it && it.rv === out.rv && it.w === out.w) store("rsout", null);
      else if (!it || rpNewer(out, it)) rpPut("rs", out);
      else store("rsout", null);
    }
    if (it && rpNewer(it, rpV())) rpApply(it);
    rtCalc(); rpStep(); rpDot();
    const sig = JSON.stringify([RS, RT, rpIt("rsi", 3 - ME()), rpSame()]);
    if (sig !== rpSig) { rpSig = sig; if (S.mode === "role" && $("home").hidden && !TQ) lifeRe(true); }
  }
  // Faqat kompyuterda emulyator bilan sinash uchun (localhost + maxsus belgi)
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && load("emu", 0) === 1) window.__ik = { rs: () => RS, fast: () => { const R = RS && RS.run; if (!R) return; R.at = R.at.map((t, i) => Date.now() + 400 + i * 3000); R.end = Date.now() + 1500 + R.at.length * 3000; rsSave(); } };
  // Test: har kim o'z natijasi (rang, sana) — umumiy natija ikkalasidan hisoblanadi
  const rtMe = () => load("rtme", null);
  const rtP = () => rpIt("rt", 3 - ME());
  const rtStale = x => !x || (x.c === "r" && Date.now() >= x.until);
  function rtPush(x) {
    x = Object.assign({}, x, { id: String(ME()), u: rpUid(), cok: !!S.cheatOK }); store("rtme", x);
    rpPut("rt", x);
  }
  function rtCalc() {
    if (!paired()) { RT = load("rtest", null); return; }
    const A = rtMe(), B = rtP();
    if (rtStale(A)) { RT = A ? Object.assign({}, A) : null; return; }
    if (rtStale(B)) { RT = Object.assign({}, A, { pw: 1 }); return; }
    const cs = [A.c, B.c], c = cs.includes("r") ? "r" : cs.includes("y") ? "y" : "g", d = dayKey(), ok = x => x.n === d || x.day === d;
    RT = { at: Math.min(A.at, B.at), c, until: Math.max(A.c !== "g" ? A.until : 0, B.c !== "g" ? B.until : 0), n: ok(A) && ok(B) ? d : null, nl: Math.max(A.nl || 0, B.nl || 0), nw: ok(A) && !ok(B), k: A.at + "." + B.at };
    if (c !== "g" && S.cheatOK) { S.cheatOK = false; saveS(); }
  }
  function rtResHtml() {
    if (!paired() || !RT || !RT.k || rtState() || load("rtseen", "") === RT.k) return "";
    const c = RT.c;
    return `<div class="gd lf rt res ${c}"><div class="rtic">${{ g: "🟢", y: "🟡", r: "🔴" }[c]}</div><h2>${esc(T("rtR_" + c))}</h2><p class="rtx">${esc(T("rtRT_" + c))}</p>
      <p class="gfree">${esc(T("rtAnon"))}</p><button type="button" class="go" data-act="tqseen">${esc(T("rsReady"))}</button></div>`;
  }
  // ---- D3: Mavzuli kechalar ----
  let ST = load("set", null); // { id, q: [qadam], i, bw: ko'zi bog'liq (0/1/2), d: massaj qiluvchi }
  if (ST && !window.SETS.find(x => x.id === ST.id)) ST = null; // admin kechani yashirgan bo'lsa
  if (ST && (!Array.isArray(ST.q) || ST.q.some(x => typeof x !== "object"))) ST = null; // eski format
  let stWho = null; // ko'z bog'lash tanlovi kutilayotgan kecha
  const SET = () => window.SETS.find(x => x.id === ST.id);
  const rnd = n => Math.floor(Math.random() * n);
  const stShort = st => S.setlen === "s" && !st.quick;
  function setSteps(st, short) {
    const out = [];
    st.ph.forEach((ph, p) => ph.forEach(x => { if (!short || (Array.isArray(x) ? x[3] : x.endsWith("*"))) out.push([p, x]); }));
    return out;
  }
  const stepMin = x => Array.isArray(x) ? x[2] : /^mass/.test(x) ? 3 : /^mas/.test(x) ? 4 : /^role/.test(x) ? 5 : /^tw/.test(x) ? 4 : /^(qa|match|wheel|talk)/.test(x) ? 2 : 3;
  const setMins = (st, short) => Math.round(setSteps(st, short).reduce((n, [, x]) => n + stepMin(x), 0) / 5) * 5;
  function setStart(id, bw) {
    const st = window.SETS.find(x => x.id === id), seen = new Set(CAL[dayKey()] || []), used = new Set(), q = [];
    const MS_ = gOf("massage", "relax").steps, role = rnd(window.ROLES.length), mq = mItems().sort(() => Math.random() - .5);
    let mi = 1, tw = 0, qi = 0;
    for (const [p, x] of setSteps(st, stShort(st))) {
      const m = stepMin(x);
      if (Array.isArray(x)) { q.push({ p, k: "t", x: [x[0], x[1]], m }); continue; }
      const n = x.replace("*", "");
      if (n === "dice") { const X = window.DICE; q.push({ p, k: "d", a: rnd(X.act.length), b: rnd(X.part.length), t: rnd(X.time.length), m }); }
      else if (n === "wheel") { const W = st.id === "romantic" ? window.WHEEL_SOFT : window.WHEEL; q.push({ p, k: "w", s: st.id === "romantic" ? 1 : 0, i: rnd(W.length), m }); }
      else if (n === "mass") { if (mi < MS_.length) { q.push({ p, k: "m", i: mi, m: MS_[mi].m || m }); mi++; } }
      else if (n === "match") { const it = mq[qi++]; if (it) q.push({ p, k: "q", i: window.MATCH.indexOf(it), m }); }
      else if (n === "role") q.push({ p, k: "r", i: role, m });
      else if (n === "tw") { if (tw < 3) q.push({ p, k: "rt", i: role, n: tw++, m }); }
      else {
        const sec = n.slice(0, -1), l = +n.slice(-1);
        // Kayfiyat emas, chegaralar va "Bizga emas" hisobga olinadi
        let pool = D.filter(c => c.s === sec && c.l === l && !used.has(c.id) && !BAN.has(c.id) && !(TAGOF.get(c.id) || []).some(t => S.off.includes(t))
          && (sec === "blind" ? !c.g || c.g === (bw === 1 ? "w" : "m") : !c.g));
        const fr = pool.filter(c => !seen.has(c.id)); if (fr.length) pool = fr;
        if (!pool.length) continue;
        const c = pool[rnd(pool.length)]; used.add(c.id); q.push({ p, k: "c", id: c.id, m });
      }
    }
    ST = { id, q, i: 0, bw: bw || 0, d: 1 + rnd(2) }; store("set", ST);
  }
  const stStep = () => ST && ST.q[ST.i];
  const stCard = () => { const x = stStep(); return x && x.k === "c" ? D.find(c => c.id === x.id) : null; };
  function stPP(x) {
    if (ST.bw) return [3 - ST.bw, ST.bw];
    if (x.k === "m" || ST.id === "massage") return [ST.d, 3 - ST.d];
    return ST.i % 2 ? [2, 1] : [1, 2];
  }
  function stBody(x) {
    const pp = stPP(x), F = (u, r) => esc(fill({ uz: u, ru: r }, pp));
    if (x.k === "t") return `<p class="stx">${F(x.x[0], x.x[1])}</p>`;
    if (x.k === "c") { const c = stCard(); return `<p class="stx">${esc(fill(c, pp))}</p>`; }
    if (x.k === "d") {
      const X = window.DICE, A = X.act[x.a], P = X.part[x.b], Tm = X.time[x.t];
      return `<p class="stx">🎲 ${F(`{b}ning ${P[0]} ${A[0]}\u00A0·\u00A0${Tm[0]}`, `${A[1]} {b:его|её} ${P[1]}\u00A0·\u00A0${Tm[1]}`)}</p>`;
    }
    if (x.k === "w") { const w = (x.s ? window.WHEEL_SOFT : window.WHEEL)[x.i]; return `<h2>🎡 ${esc(tr(w[0], w[1]))}</h2><p class="stx">${F(w[2], w[3])}</p>`; }
    if (x.k === "m") { const g = gOf("massage", "relax").steps[x.i]; return `<h2>💆 ${F(...g.t)}</h2><p class="stx">${F(...g.x)}</p>`; }
    if (x.k === "q") { const it = window.MATCH[x.i]; return `<p>${esc(T("stMatch"))}</p><h2>«${esc(tr(it.uz, it.ru))}»</h2><p class="gfree">${esc(T("stMatchT"))}</p>`; }
    const R = window.ROLES[x.i][S.lang === "ru" ? "ru" : "uz"];
    if (x.k === "r") return `<h2>🎭 ${esc(roleTxt(R.t))}</h2><div class="roles"><div><b>${esc(nm(1))}</b> — ${esc(roleTxt(R.r1))}</div><div><b>${esc(nm(2))}</b> — ${esc(roleTxt(R.r2))}</div></div><p>${esc(roleTxt(R.sc))}</p>`;
    return `<small>🎭 ${esc(roleTxt(R.t))}</small><div class="tw"><small>${esc(T("rlTw").replace("{n}", x.n + 1))}</small>${esc(roleTxt(R.tw[x.n]))}</div>`;
  }
  // Qadam taymeri (ixtiyoriy)
  let stT = null, stLeft = 0;
  function stTimerStop() { if (stT) { clearInterval(stT); stT = null; wake(false); } }
  function stTimer(btn, min) {
    if (stT) { stTimerStop(); btn.textContent = T("stTimer"); return; }
    audioOn(); stLeft = Math.round((min || stStep().m) * 60); wake(true);
    const tick = () => {
      const b = $("card").querySelector("[data-act=stmr],[data-act=rtmr]"); if (!b) return stTimerStop();
      if (stLeft <= 0) { stTimerStop(); b.textContent = T("stUp"); b.classList.add("up"); bell(); return; }
      b.textContent = "⏱ " + mmss(stLeft--);
    };
    tick(); stT = setInterval(tick, 1000);
  }
  function setsHtml() {
    if (stWho) {
      const st = window.SETS.find(x => x.id === stWho);
      return `<div class="gd lf"><h2>${st.e} ${esc(tr(st.uz[0], st.ru[0]))}</h2><p>${esc(T("stWho"))}</p>${[1, 2].map(v => `<button type="button" class="setb" data-act="swho" data-v="${v}"><b>🙈 ${esc(nm(v))}</b></button>`).join("")}<button type="button" class="more" data-act="sback">${esc(T("mmCancel"))}</button></div>`;
    }
    if (!ST) {
      const short = S.setlen === "s";
      return `<div class="gd lf"><h2>${esc(T("g_sets"))}</h2><p>${esc(T("stIntro"))}</p>
        <div class="seg">${[["s", "stShort"], ["l", "stLong"]].map(([v, k]) => `<button type="button" data-act="slen" data-v="${v}" aria-pressed="${(S.setlen || "l") === v}">${esc(T(k))}</button>`).join("")}</div>
        ${window.SETS.map(x => `<button type="button" class="setb" data-act="sgo" data-v="${x.id}"><b>${x.e} ${esc(tr(x.uz[0], x.ru[0]))}</b><span>${esc(tr(x.uz[1], x.ru[1]))} · ${esc(T("stTotal").replace("{n}", setMins(x, short && !x.quick)))}</span></button>`).join("")}</div>`;
    }
    const st = SET(), name = `${st.e} ${tr(st.uz[0], st.ru[0])}`;
    if (ST.i >= ST.q.length) return `<div class="gd"><small>${esc(name)}</small><h2>${esc(T("stEnd"))}</h2><p>${esc(T("stEndT"))}</p><button type="button" class="more" data-act="sre">${esc(T("stOther"))}</button></div>`;
    const x = stStep();
    return `<div class="gd st"><small>${esc(name)}</small><div class="sph">${esc(T("stP" + (x.p + 1)))} · ${ST.i + 1} / ${ST.q.length}</div><div class="sbar"><i style="width:${Math.round((ST.i + 1) / ST.q.length * 100)}%"></i></div>
      ${stBody(x)}<button type="button" class="stt" data-act="stmr">${esc(T("stTimer"))} · ${esc(T("stMin").replace("{n}", x.m))}</button><button type="button" class="more" data-act="sre">${esc(T("stQuit"))}</button></div>`;
  }

  // ---- D3: Xotiralar daftari (ixtiyoriy PIN: AES-GCM, kalit PIN'dan PBKDF2 bilan) ----
  // Eslatma: 4 xonali PIN — begona ko'zdan himoya; jiddiy hujumga qarshi emas.
  let MM = load("memo", { items: [] });
  const MV = { key: null, items: null, view: "list", stage: "enter", pin: "", first: "", err: "", delq: null, fq: false };
  const CRY = !!(window.crypto && crypto.subtle);
  const u8 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), b64 = u => btoa(String.fromCharCode(...new Uint8Array(u)));
  async function pinKey(pin, salt) {
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 200000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  async function memoSave() {
    if (MV.key) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, MV.key, new TextEncoder().encode(JSON.stringify(MV.items)));
      MM = { salt: MM.salt, iv: b64(iv), ct: b64(ct) };
    } else MM = { items: MV.items };
    store("memo", MM);
  }
  function memoLock() { if (MM.ct) { MV.key = null; MV.items = null; } MV.view = "list"; MV.pin = ""; MV.err = ""; MV.fq = false; MV.delq = null; }
  function memoHtml() {
    if (MM.ct && !MV.items) { MV.view = "pin"; MV.stage = "enter"; }
    if (!MV.items && !MM.ct) MV.items = MM.items || [];
    if (MV.view === "pin") {
      const head = T(MV.stage === "enter" ? "mmPinEnter" : MV.stage === "new" ? "mmPinNew" : "mmPinAgain");
      return `<div class="gd pin"><h2>🔒 ${esc(T("g_memo"))}</h2><p>${esc(head)}</p><div class="pdots${MV.err ? " bad" : ""}">${[0, 1, 2, 3].map(i => `<i class="${i < MV.pin.length ? "on" : ""}"></i>`).join("")}</div>
        <p class="perr">${esc(MV.err)}</p><div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map(d => d === "" ? "<span></span>" : `<button type="button" data-act="pd" data-v="${d}">${d}</button>`).join("")}</div>
        ${MV.stage === "enter" ? `<button type="button" class="more" data-act="mforgot">${esc(T(MV.fq ? "mmForgotQ" : "mmForgot"))}</button>` : `<button type="button" class="more" data-act="mcancel">${esc(T("mmCancel"))}</button>`}</div>`;
    }
    if (MV.view === "form") return `<div class="gd lf"><h2>${esc(T("mmWrite"))}</h2><input id="mmdate" type="date" value="${dayKey()}"><div class="tpl">${window.MEMO_PROMPTS.map(x => `<button type="button" data-act="mp" data-v="${esc(tr(...x))}">${esc(tr(...x))}</button>`).join("")}</div>
      <textarea id="mmtxt" rows="5" maxlength="2000" placeholder="${esc(T("mmPh"))}"></textarea><button type="button" class="go" data-act="msave">${esc(T("mmSave"))}</button><button type="button" class="more" data-act="mcancel">${esc(T("mmCancel"))}</button></div>`;
    const today = dayKey(), list = MV.items.slice().sort((a, b) => b.d.localeCompare(a.d) || b.id.localeCompare(a.id));
    const ago = list.filter(x => x.d.slice(5) === today.slice(5) && x.d < today);
    const row = (x, hl) => `<div class="memo${hl ? " hl" : ""}"><small>${hl ? esc(T("mmAgo").replace("{n}", +today.slice(0, 4) - +x.d.slice(0, 4))) : x.d.split("-").reverse().join(".")}</small><p>${esc(x.t)}</p>${hl ? "" : `<button type="button" data-act="mdel" data-id="${x.id}">${MV.delq === x.id ? esc(T("mmDelQ")) : "✕"}</button>`}</div>`;
    const ctl = !CRY ? "" : MM.ct ? `<div class="mctl"><button type="button" data-act="mlock">${esc(T("mmLock"))}</button><button type="button" data-act="mpinoff">${esc(T("mmPinOff"))}</button></div>`
      : `<div class="mctl"><button type="button" data-act="mpinset">${esc(T("mmPinSet"))}</button></div><p class="gfree">${esc(T("mmPinNote"))}</p>`;
    return `<div class="gd lf"><h2>${esc(T("g_memo"))}</h2>${ago.map(x => row(x, 1)).join("")}${list.length ? list.map(x => row(x)).join("") : `<p>${esc(T("mmNone"))}</p>`}${ctl}</div>`;
  }
  async function memoPin(d) {
    if (d === "⌫") { MV.pin = MV.pin.slice(0, -1); return; }
    if (MV.pin.length >= 4) return;
    MV.pin += d; MV.err = "";
    if (MV.pin.length < 4) return;
    const pin = MV.pin; lifeRe(); MV.pin = "";
    if (MV.stage === "enter") {
      try {
        const key = await pinKey(pin, u8(MM.salt));
        const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: u8(MM.iv) }, key, u8(MM.ct));
        MV.key = key; MV.items = JSON.parse(new TextDecoder().decode(pt)); MV.view = "list";
        if (window.PAIR && window.PAIR.live) shSync(window.PAIR.s);
      } catch (e) { MV.err = T("mmPinBad"); }
    } else if (MV.stage === "new") { MV.first = pin; MV.stage = "again"; }
    else if (pin === MV.first) {
      MM.salt = b64(crypto.getRandomValues(new Uint8Array(16)));
      MV.key = await pinKey(pin, u8(MM.salt)); await memoSave(); MV.view = "list"; toast("mmPinOn");
    } else { MV.err = T("mmPinMis"); MV.stage = "new"; }
  }
  async function memoAct(b) {
    const a = b.dataset.act;
    if (a === "pd") await memoPin(b.dataset.v);
    else if (a === "mforgot") { if (!MV.fq) MV.fq = true; else { MM = { items: [] }; store("memo", MM); MV.key = null; MV.items = []; MV.view = "list"; MV.fq = false; } }
    else if (a === "mcancel") { MV.view = "list"; MV.pin = ""; MV.err = ""; }
    else if (a === "mp") { const t = $("mmtxt"); t.value = b.dataset.v + (b.dataset.v.endsWith("…") ? " " : ": ") + t.value; t.focus(); return; }
    else if (a === "msave") {
      const t = $("mmtxt").value.trim(), d = $("mmdate").value || dayKey(); if (!t) return;
      const it = { id: "m" + Date.now().toString(36), d, t, by: S.me || "1" }; MV.items.push(it); await memoSave(); shPut("memo", it); mmSeen(); MV.view = "list";
    }
    else if (a === "mdel") {
      if (MV.delq !== b.dataset.id) { MV.delq = b.dataset.id; return lifeRe(true); }
      MV.items = MV.items.filter(x => x.id !== b.dataset.id); shDel("memo", b.dataset.id); MV.delq = null; await memoSave(); return lifeRe(true);
    }
    else if (a === "mlock") memoLock();
    else if (a === "mpinset") { MV.view = "pin"; MV.stage = "new"; MV.pin = ""; MV.err = ""; }
    else if (a === "mpinoff") { MV.key = null; await memoSave(); toast("mmPinRm"); }
    if (S.mode === "memo") lifeRe();
  }
  // Tepaga surish: avval karta ichidagi sahifalar, keyin asosiy tugma (kerakli o'yinlarda)
  function swipeOk() {
    const g = GAMES.find(x => x.id === S.mode); if (!g) return false;
    if (["cards", "dice", "wheel", "guide"].includes(g.type)) return true;
    return (S.mode === "read" && !!AV.cur) || (S.mode === "sets" && !!ST && !stWho && ST.i < ST.q.length);
  }
  function swipe(dir) {
    const pg = $("card").querySelector(".pager.multi");
    if (pg) {
      const bs = pg.querySelectorAll(".vdots button"), cur = [...bs].findIndex(x => x.getAttribute("aria-current") === "true"), nx = cur + dir;
      if (nx >= 0 && nx < bs.length) { bs[nx].click(); return true; }
    }
    if (dir > 0 && swipeOk()) {
      const d = $("draw"), a = document.querySelector(".acts");
      if (d && d.offsetParent && !d.disabled && a && a.style.visibility !== "hidden") { d.click(); return true; }
    }
    if (dir < 0 && S.mode === "read" && AV.cur && AV.pg) { AV.pg--; renderCard(true); lifeBtns(); return true; }
    return false;
  }
  function swipeInit() {
    const el = document.querySelector(".stage"); if (!el) return;
    let y0 = 0, x0 = 0, t0 = 0, tg = null;
    const canScroll = (t, dir) => {
      for (let n = t; n && n !== el; n = n.parentElement) {
        const o = getComputedStyle(n).overflowY;
        if ((o === "auto" || o === "scroll") && n.scrollHeight > n.clientHeight + 2) {
          if (dir > 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 2 : n.scrollTop > 2) return true;
        }
      }
      return false;
    };
    const start = (x, y, t) => { tg = t && t.closest && t.closest("input,textarea,select,.wheel") ? null : t; x0 = x; y0 = y; t0 = Date.now(); };
    const end = (x, y) => {
      if (!tg) return; const t = tg; tg = null;
      const dy = y - y0, dx = x - x0;
      if (Math.abs(dy) < 50 || Math.abs(dy) < Math.abs(dx) * 1.4 || Date.now() - t0 > 900) return;
      const dir = dy < 0 ? 1 : -1;
      if (canScroll(t, dir)) return;
      swipe(dir);
    };
    el.addEventListener("touchstart", e => { if (e.touches.length === 1) start(e.touches[0].clientX, e.touches[0].clientY, e.target); else tg = null; }, { passive: true });
    el.addEventListener("touchend", e => { const c = e.changedTouches[0]; if (c) end(c.clientX, c.clientY); }, { passive: true });
    el.addEventListener("touchcancel", () => { tg = null; }, { passive: true });
    el.addEventListener("pointerdown", e => { if (e.pointerType === "mouse") start(e.clientX, e.clientY, e.target); });
    el.addEventListener("pointerup", e => { if (e.pointerType === "mouse") end(e.clientX, e.clientY); });
  }
  function lifeRe(keep) { const el = $("card"), y = el.scrollTop; renderCard(false); lifeBtns(); if (keep) el.scrollTop = y; }

  // ---- Bizning hikoyamiz (server: window.BE; hozir namuna rejimi) ----
  const SV = { view: "list", pub: null, mine: null, msgs: null, cur: null, tid: null, back: "list", fix: null, rep: null, delq: null, loading: false, unread: 0 };
  const WHO = w => w ? T("sW" + w) : "";
  const stTitle = x => x.title || (x.text.split(/\s+/).slice(0, 5).join(" ") + "…");
  const dt = t => { const d = new Date(t); return String(d.getDate()).padStart(2, "0") + "." + String(d.getMonth() + 1).padStart(2, "0") + "." + d.getFullYear(); };
  async function svLoad(what) {
    if (SV.loading) return; SV.loading = true;
    try {
      if (what === "pub") SV.pub = await window.BE.published();
      if (what === "mine") SV.mine = await window.BE.mine();
      if (what === "msgs") SV.msgs = await window.BE.thread(SV.tid);
      SV.unread = await window.BE.unread();
    } catch (e) { if (what === "mine") SV.mine = SV.mine || []; if (what === "msgs") SV.msgs = SV.msgs || []; toast("netErr"); }
    finally { SV.loading = false; }
    if (S.mode === "stories" && $("home").hidden) lifeRe();
  }
  const sDraft = () => load("sdraft", { nick: S.nick || "", who: 0, title: "", text: "" });
  function storiesHtml() {
    const v = SV.view, back = `<button type="button" class="back" data-act="sback">${esc(T("sBack"))}</button>`;
    if (v === "list") {
      if (!SV.pub) { svLoad("pub"); return `<div class="gd"><h2>${esc(T("g_stories"))}</h2><p>…</p></div>`; }
      return `<div class="gd lf"><h2>${esc(T("g_stories"))}</h2>${window.BE.demo ? `<p class="demo">${esc(T("sDemo"))}</p>` : ""}
        <div class="slinks"><button type="button" data-act="smine">📜 ${esc(T("sMine"))}${SV.unread ? ` <i class="badge">${SV.unread}</i>` : ""}</button><button type="button" data-act="scontact">✉️ ${esc(T("sContact"))}</button></div>
        ${SV.pub.length ? SV.pub.map(x => `<button type="button" class="sitem" data-act="sread" data-id="${x.id}"><b>${esc(stTitle(x))}</b><span class="meta">${esc(x.nick)}${x.who ? " · " + esc(WHO(x.who)) : ""} · ❤️ ${x.likes}${x.sample ? ` <i class="smp">${esc(T("sSample"))}</i>` : ""}</span><span class="ex">${esc(x.text.slice(0, 140))}…</span></button>`).join("") : `<p>${esc(T("sEmpty"))}</p>`}</div>`;
    }
    if (v === "read") {
      const x = (SV.pub || []).find(y => y.id === SV.cur); if (!x) { SV.view = "list"; return storiesHtml(); }
      return `<div class="gd lf">${back}<h2>${esc(stTitle(x))}</h2><div class="meta">${esc(x.nick)}${x.who ? " · " + esc(WHO(x.who)) : ""} · ${dt(x.t)}${x.sample ? ` <i class="smp">${esc(T("sSample"))}</i>` : ""}</div>
        <p class="stext">${esc(x.text)}</p><div class="srow"><button type="button" class="like${x.liked ? " on" : ""}" data-act="slike">${x.liked ? "❤️" : "🤍"} ${x.likes}</button><button type="button" class="rep" data-act="srep">${esc(T(SV.rep === x.id ? "sRepQ" : "sReport"))}</button></div></div>`;
    }
    if (v === "write") {
      const d = sDraft(), nicks = T("sNicks").split("|");
      return `<div class="gd lf sform">${back}<h2>${esc(T("sWrite"))}</h2><p class="gfree">${esc(T("sAnon"))}</p>
        <div class="lbl">${esc(T("sNick"))}</div><input id="snick" maxlength="30" placeholder="${esc(T("sNickPh"))}" value="${esc(d.nick)}">
        <div class="tpl">${nicks.map(n => `<button type="button" data-act="snickc" data-v="${esc(n)}">${esc(n)}</button>`).join("")}</div>
        <div class="lbl">${esc(T("sWho"))}</div><div class="seg">${[1, 2, 3].map(w => `<button type="button" data-act="swho2" data-v="${w}" aria-pressed="${d.who === w}">${esc(T("sW" + w))}</button>`).join("")}</div>
        <input id="stitle" maxlength="80" placeholder="${esc(T("sTitle"))}" value="${esc(d.title)}">
        <textarea id="stext" rows="9" maxlength="6000" placeholder="${esc(T("sTextPh"))}">${esc(d.text)}</textarea>
        <p class="gfree" id="sshort"${d.text.trim().length && d.text.trim().length < 150 ? "" : " hidden"}>${esc(T("sShort"))}</p>
        <button type="button" class="more" data-act="sprev">${esc(T("sPreview"))}</button></div>`;
    }
    if (v === "preview") {
      const d = sDraft();
      return `<div class="gd lf"><button type="button" class="back" data-act="sedit">${esc(T("sEdit"))}</button><h2>${esc(stTitle(d))}</h2><div class="meta">${esc(d.nick || T("sGuest"))}${d.who ? " · " + esc(WHO(d.who)) : ""}</div><p class="stext">${esc(d.text)}</p></div>`;
    }
    if (v === "sent") return `<div class="gd"><h2>${esc(T("sSentT"))}</h2><p>${esc(T("sSentP"))}</p><button type="button" class="more" data-act="smine">📜 ${esc(T("sMine"))}</button><button type="button" class="more" data-act="slist">${esc(T("sBack"))}</button></div>`;
    if (v === "mine") {
      if (!SV.mine) { svLoad("mine"); return `<div class="gd"><p>…</p></div>`; }
      const st = x => x.st === "pub" ? T("sPub") + " · ❤️ " + (x.likes || 0) : x.st === "rej" ? T("sRej") : x.st === "gone" ? T("sGone") : T("sPend");
      return `<div class="gd lf">${back}<h2>${esc(T("sMine"))}</h2>${SV.mine.length ? SV.mine.map(x => `<div class="mys"><b>${esc(stTitle(x))}</b>
        <span class="meta">${esc(st(x))}${x.del && x.st !== "gone" ? " · " + esc(T("sDelS")) : ""}</span>
        ${x.st === "rej" && x.reason ? `<p class="why"><small>${esc(T("sReason"))}</small> ${esc(x.reason)}</p>` : ""}
        <div class="myb"><button type="button" data-act="sthread" data-id="${x.tid}">💬 ${esc(T("sChat"))}${x.unread ? ` <i class="badge">${x.unread}</i>` : ""}</button>
        ${x.st === "rej" ? `<button type="button" data-act="sfix" data-id="${x.id}">${esc(T("sFix"))}</button>` : ""}
        ${!x.del && x.st !== "gone" ? `<button type="button" data-act="sdel" data-id="${x.id}">${esc(T(SV.delq === x.id ? "sDelQ" : "sDelReq"))}</button>` : ""}</div></div>`).join("") : `<p>${esc(T("sNoMine"))}</p>`}</div>`;
    }
    if (v === "thread") {
      if (!SV.msgs) { svLoad("msgs"); return `<div class="gd"><p>…</p></div>`; }
      const contact = SV.back === "list";
      return `<div class="gd lf">${back}<h2>${esc(T(contact ? "sContact" : "sChat"))}</h2>${contact ? `<p class="gfree">${esc(T("sContactIntro"))}</p>` : ""}
        <div class="chat">${SV.msgs.length ? SV.msgs.map(m => `<div class="msg ${m.f === "u" ? "me" : "ad"}"><small>${esc(T(m.f === "u" ? "sYou" : "sAdmin"))} · ${dt(m.t)}</small>${esc(m.k && m.k !== "rej" && T("sMsg_" + m.k) || m.x)}</div>`).join("") : `<p class="gfree">${esc(T("sNoMsg"))}</p>`}</div>
        <textarea id="smsg" rows="3" maxlength="2000" placeholder="${esc(T("sChatPh"))}"></textarea><button type="button" class="go" data-act="ssend">${esc(T("sChatSend"))}</button></div>`;
    }
    return "";
  }
  function storiesDraw() {
    if (SV.view === "list") { SV.view = "write"; return lifeRe(); }
    if (SV.view === "write" || SV.view === "preview") {
      const d = sDraft(); if (!d.text.trim()) { const t = $("stext"); if (t) t.focus(); return; }
      const nick = d.nick.trim() || T("sGuest"); S.nick = d.nick.trim(); saveS();
      window.BE.submit({ nick, who: d.who, title: d.title.trim(), text: d.text.trim() }, SV.fix).then(() => {
        store("sdraft", { nick: S.nick, who: 0, title: "", text: "" }); SV.fix = null; SV.mine = null; SV.view = "sent"; chime(); lifeRe();
      }).catch(() => toast("netErr"));
    }
  }
  function storiesSaveDraft() {
    const d = sDraft(); d.nick = $("snick").value; d.title = $("stitle").value; d.text = $("stext").value; store("sdraft", d);
    const n = d.text.trim().length; $("sshort").hidden = !(n && n < 150);
  }
  async function storiesAct(b) {
    const a = b.dataset.act, go = (v, extra) => { Object.assign(SV, { view: v, delq: null, rep: null }, extra || {}); lifeRe(); };
    if (SV.view === "write" && $("stext")) storiesSaveDraft();
    if (a === "sback") return go(SV.view === "thread" ? SV.back : SV.view === "read" || SV.view === "write" || SV.view === "mine" ? "list" : "list", SV.view === "thread" && SV.back === "mine" ? { mine: null } : { pub: SV.view === "write" ? SV.pub : null });
    if (a === "slist") return go("list", { pub: null });
    if (a === "sread") return go("read", { cur: b.dataset.id });
    if (a === "smine") return go("mine", { mine: null });
    if (a === "scontact") { const tid = await window.BE.contact(); return go("thread", { tid, msgs: null, back: "list" }); }
    if (a === "sthread") return go("thread", { tid: b.dataset.id, msgs: null, back: "mine" });
    if (a === "slike") { await window.BE.like(SV.cur); SV.pub = await window.BE.published(); return lifeRe(true); }
    if (a === "srep") {
      if (SV.rep !== SV.cur) { SV.rep = SV.cur; return lifeRe(true); }
      await window.BE.report(SV.cur); SV.rep = null; toast("sReported"); return lifeRe(true);
    }
    if (a === "snickc") { $("snick").value = b.dataset.v; storiesSaveDraft(); return; }
    if (a === "swho2") { const d = sDraft(), w = +b.dataset.v; d.who = d.who === w ? 0 : w; store("sdraft", d); return lifeRe(true); }
    if (a === "sprev") { if (!sDraft().text.trim()) { $("stext").focus(); return; } return go("preview"); }
    if (a === "sedit") return go("write");
    if (a === "sfix") {
      const x = SV.mine.find(y => y.id === b.dataset.id); if (!x) return;
      store("sdraft", { nick: x.nick, who: x.who || 0, title: x.title, text: x.text }); return go("write", { fix: x.id });
    }
    if (a === "sdel") {
      if (SV.delq !== b.dataset.id) { SV.delq = b.dataset.id; return lifeRe(true); }
      await window.BE.delReq(b.dataset.id); toast("sDelSent"); SV.mine = null; SV.delq = null; return lifeRe(true);
    }
    if (a === "ssend") {
      const x = $("smsg").value.trim(); if (!x) return;
      if (!(await window.BE.send(SV.tid, x))) return toast("sBlocked");
      SV.msgs = await window.BE.thread(SV.tid); lifeRe(); const el = $("card"); el.scrollTop = el.scrollHeight;
    }
  }

  // ---- Mutaxassis yordami ----
  function helpHtml() {
    return `<div class="gd lf help"><div class="hav">🤝</div><h2>${esc(T("g_help"))}</h2><div class="meta">${esc(T("hWho"))}<br>${esc(T("hExp"))}</div>
      <div class="free">${esc(T("hFree"))}</div><p>${esc(T("hIntro"))}</p>
      <button type="button" class="hopt" data-act="hbot"><b>${esc(T("hBot"))}</b><span>${esc(T("hBotT"))}</span></button>
      <button type="button" class="hopt" data-act="hdir"><b>${esc(T("hDirect"))}</b><span>${esc(T("hDirectT"))}</span></button>
      <p class="gfree">${esc(T("hPaid"))}</p></div>`;
  }
  function helpAct(b) {
    const url = b.dataset.act === "hbot" ? window.CONF.bot && "https://t.me/" + window.CONF.bot + "?start=help" : window.CONF.direct && "https://t.me/" + window.CONF.direct;
    if (!url) return toast("hSoon");
    const tg = window.Telegram && window.Telegram.WebApp;
    if (tg && tg.openTelegramLink) tg.openTelegramLink(url); else window.open(url, "_blank", "noopener");
  }



  // ---- Umumiy ma'lumotlar ikki telefonda (kuponlar, sanalar) ----
  // Ulangan bo'lsa: server — asosiy manba, telefon esa nusxani saqlaydi (internetsiz ham ko'rinadi).
  const SH = {
    cpn: { get: () => CPN, set: v => { CPN = v; store("coupons", CPN); } },
    date: { get: () => DATES, set: v => { DATES = v; store("dates", DATES); } },
    // Xotiralar: PIN bilan qulflangan bo'lsa, ochilguncha kutadi (null — hozircha o'tkazib yuboriladi)
    memo: { get: () => MV.items || (MM.ct ? null : (MV.items = MM.items || [])), set: v => { MV.items = v; memoSave(); } },
    // 30 kunlik vazifa: bitta yozuv
    chal: { get: () => CH ? [{ id: "c", start: CH.start, done: CH.done }] : [], set: v => { CH = v[0] ? { start: v[0].start, done: v[0].done || [] } : null; store("challenge", CH); } },
    // Istaklar idishi: istaklar + "n" — bajarilganlar soni
    jar: { get: () => JAR.w.concat({ id: "n", d: JAR.d }), set: v => { JAR = { w: v.filter(x => x.id !== "n"), d: (v.find(x => x.id === "n") || { d: JAR.d }).d }; store("jar", JAR); } }
  };
  const shLive = () => window.PAIR && window.PAIR.live;
  // Ikki telefon ulangan bo'lsa, kuponni doim shu telefon egasi beradi — "Kim beradi?" so'ralmaydi
  const paired = () => { const s = window.PAIR ? window.PAIR.s : null; return !!(s && s.st === "on" && s.members.length > 1); };
  const cpFromMe = () => paired() ? (S.me || "1") : (LV.from || S.me || "1");
  // Serverga hali yetmagan o'zgarishlar navbati: yo'qolib qolmasligi uchun (k → id → "p" saqlash | "d" o'chirish)
  const shQ = () => load("shq", {});
  function shMark(k, id, v) { const q = shQ(); q[k] = q[k] || {}; if (v) q[k][id] = v; else delete q[k][id]; store("shq", q); }
  const shFly = new Set();
  function shSend(k, id, v, o) {
    const key = k + ":" + id + ":" + v + ":" + JSON.stringify(o || 0);
    if (!shLive() || shFly.has(key)) return;
    shFly.add(key);
    (v === "d" ? window.PAIR.del(k, id) : window.PAIR.put(k, o)).then(() => { if ((shQ()[k] || {})[id] === v) shMark(k, id, null); })
      .catch(() => {}).finally(() => shFly.delete(key));
  }
  function shPut(k, o) { if (!window.PAIR || !window.PAIR.used) return; shMark(k, o.id, "p"); shSend(k, o.id, "p", o); }
  function shDel(k, id) { if (!window.PAIR || !window.PAIR.used) return; shMark(k, id, "d"); shSend(k, id, "d"); }
  function shSync(s) {
    if (!shLive()) return;
    let fresh = false;
    for (const k in SH) {
      let srv = (s.items[k] || []).slice();
      const loc = SH[k].get(); if (!loc) continue;
      const flag = "shared:" + s.pid + ":" + k;
      // Birinchi ulanishda: shu telefondagi yozuvlarni umumiy ro'yxatga qo'shamiz
      if (!load(flag, 0)) { for (const o of loc) if (!srv.some(x => x.id === o.id)) shMark(k, o.id, "p"); store(flag, 1); }
      // Hali serverga yetmagan o'zgarishlarni saqlab qolamiz va qayta yuboramiz
      const qq = shQ()[k] || {};
      for (const id in qq) {
        if (qq[id] === "d") { srv = srv.filter(x => x.id !== id); shSend(k, id, "d"); continue; }
        const o = loc.find(x => x.id === id);
        if (!o) { shMark(k, id, null); continue; }
        srv = srv.filter(x => x.id !== id).concat(o); shSend(k, id, "p", o);
      }
      if (k === "cpn") { const known = new Set(loc.map(x => x.id)); if (srv.some(x => !known.has(x.id) && x.from !== S.me)) fresh = true; }
      SH[k].set(srv);
    }
    if (fresh) toast("cpGot");
    if (S.mode === "coupons" && $("home").hidden) cpSeen();
    if (S.mode === "memo" && $("home").hidden) mmSeen();
    usDot();
    if (!$("home").hidden) renderHome();
    else if ((S.mode === "coupons" && !LV.pick) || (S.mode === "dates" && !LV.form) || (S.mode === "memo" && MV.view === "list") || S.mode === "challenge" || (S.mode === "jar" && !LV.cur && !($("jrtxt") && $("jrtxt").value))) lifeRe(true);
  }

  // ---- Ikki telefon rejimi (server: window.PAIR, js/pair.js) ----
  const PV = { view: null, busy: false, err: "", ok: "", q: null };
  const PS = () => window.PAIR ? window.PAIR.s : { st: "off" };
  const dtm = t => { const d = new Date(t); return dt(t) + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };
  const partner = () => nm(S.me === "2" ? 1 : 2);
  function pairRe() {
    if (S.mode !== "pair" || !$("home").hidden) return;
    const keep = {}, f = document.activeElement && document.activeElement.id;
    for (const el of $("card").querySelectorAll("input,textarea")) if (el.id) keep[el.id] = el.value;
    lifeRe(true);
    for (const id in keep) if ($(id)) $(id).value = keep[id];
    if (f && $(f)) $(f).focus();
    if (PV.view === "msgs") { const c = $("pchat"); if (c) c.scrollTop = c.scrollHeight; }
  }
  function pairStatus() {
    const s = PS();
    if (s.st === "on") return s.members.length > 1 ? T("pStOn") + (s.unread ? " · 💌 " + T("pNew").replace("{n}", s.unread) : "") : T("pStCode");
    if (s.st === "wait") return T("pStWait");
    if (s.st === "load" || (s.st === "off" && window.PAIR && window.PAIR.used)) return T("pStLoad");
    return T("pStOff");
  }
  const pairRow = () => `<button class="helpcard pairc${PS().unread ? " dot" : ""}" data-go="pair"><span class="hi" aria-hidden="true">📱</span><span class="ht"><b>${esc(T("g_pair"))}</b><small id="pairst">${esc(pairStatus())}</small></span><span class="ha" aria-hidden="true">›</span></button>`;
  let svUnread = 0;
  // Turmush o'rtog'idan kelgan, hali ko'rilmagan kuponlar
  const cpNew = () => { const seen = load("cpseen", null); if (!seen) { store("cpseen", CPN.map(x => x.id)); return 0; } return CPN.filter(x => x.from !== S.me && !x.used && !seen.includes(x.id)).length; };
  const cpSeen = () => store("cpseen", CPN.map(x => x.id));
  // Turmush o'rtog'i yozgan, hali ko'rilmagan xotiralar
  const mmNew = () => { if (!MV.items && MM.ct) return 0; const it = MV.items || MM.items || [], seen = load("mmseen", null); if (!seen) { store("mmseen", it.map(x => x.id)); return 0; } return it.filter(x => x.by && x.by !== S.me && !seen.includes(x.id)).length; };
  const mmSeen = () => { if (MV.items || !MM.ct) store("mmseen", (MV.items || MM.items || []).map(x => x.id)); };
  // Salomlashish: ikki telefon ulangan bo'lsa — faqat shu telefon egasining ismi
  function helloPaint() {
    { const own = p => !!(p === 1 ? S.n1 : S.n2).trim(), mp = +(S.me || 1);
      $("hello").innerHTML = (paired() ? (own(mp) ? T("hello1").replace("{a}", esc(nm(mp))) : T("hello0")) : own(1) || own(2) ? T("hello").replace("{a}", esc(nm(1))).replace("{b}", esc(nm(2))) : T("hello0")) + " 💞"; }
  }
  function usDot() {
    rpDot();
    const cn = cpNew(), mn = mmNew();
    $("usdot").hidden = !(svUnread || PS().unread || cn || mn);
    const gm = document.querySelector('.gcard[data-go="memo"]'); if (gm) gm.classList.toggle("dot", !!mn);
    const g = document.querySelector('.gcard[data-go="coupons"]'); if (g) g.classList.toggle("dot", !!cn);
    const r = document.querySelector(".pairc"); if (r) { r.classList.toggle("dot", !!PS().unread); $("pairst").textContent = pairStatus(); }
  }
  function pairHook() {
    if (!window.PAIR) return;
    window.PAIR.on((s, ev) => {
      if (ev === "gone") { PV.view = null; toast("pGone"); }
      if (ev === "items") { shSync(s); rpSync(s); rateSync(); return; }
      if (S.mode === "pair" && PV.view === "msgs" && s.um && $("home").hidden) window.PAIR.seen();
      usDot(); helloPaint(); pairRe();
    });
    if (window.PAIR.used) setTimeout(() => window.PAIR.start(), 900);
  }
  const pBtn = (act, k, cls, extra) => `<button type="button" class="${cls || "more"}" data-act="${act}"${extra || ""}${PV.busy ? " disabled" : ""}>${esc(T(k))}</button>`;
  const pMsg = () => (PV.err ? `<p class="perr" role="alert">${esc(PV.err)}</p>` : "") + (PV.ok ? `<p class="pok">${esc(PV.ok)}</p>` : "");
  const pBack = (to) => `<button type="button" class="back" data-act="pv" data-v="${to || ""}">${esc(T("pBack"))}</button>`;
  const fp = s => `<div class="pfp">${s.split(" ").map(e => `<span>${e}</span>`).join("")}</div>`;
  // Asosiy amal pastdagi katta tugmada (boshqa o'yinlardagidek)
  function pairMain() {
    const s = PS(), v = PV.view;
    if (s.st === "err") return { k: "pRetry", act: "pretry" };
    if (v === "acct" && s.uid) return PV.q === "del" ? { k: "pDelGo", act: "pdodel" } : null;
    if (s.st === "out") return v === "reg" ? { k: "pReg", act: "pdoreg" } : v === "login" ? { k: "pLogin", act: "pdolog" } : v === "forgot" ? { k: "pResetGo", act: "pdofgt" } : { k: "pReg", act: "pv", v: "reg" };
    if (s.st === "nopair") return v === "join" ? { k: "pJoinGo", act: "pdojoin" } : { k: "pMk", act: "pmk" };
    if (s.st === "removed") return { k: "pAgain", act: "pagain" };
    if (s.st !== "on") return null;
    if (s.pend.length) return { k: "pAppOk", act: "pok", id: s.pend[0].id };
    if (s.members.length < 2) return s.code ? null : { k: "pCodeNew", act: "pnew" };
    if (v === "msgs") return { k: "pSend", act: "psend" };
    if (!v) return { k: "pMsgs", act: "pv", v: "msgs" };
    return null;
  }
  function pairHtml() {
    const s = PS(), v = PV.view, W = x => `<div class="gd lf pr">${x}</div>`;
    if (s.st === "off") { setTimeout(() => window.PAIR && window.PAIR.start()); return W(`<h2>${esc(T("g_pair"))}</h2><p class="pc">${esc(T("pStLoad"))}</p>`); }
    if (s.st === "load") return W(`<h2>${esc(T("g_pair"))}</h2><p class="pc">${esc(T("pStLoad"))}</p>`);
    if (s.st === "err") return W(`<h2>${esc(T("g_pair"))}</h2><p class="perr">${esc(T("pE_" + s.err) || T("pE_gen"))}</p>`);
    if (v === "acct" && s.uid) {
      return W(`${pBack()}<h2>${esc(T("pAcctH"))}</h2><p class="pc"><b>${esc(s.email)}</b></p><p class="gfree">${esc(T("pPriv"))}</p>${pMsg()}
        ${pBtn("pout", "pOut")}
        ${PV.q === "del" ? `<p class="gfree">${esc(T("pDelAccT"))}</p><input id="pdpw" type="password" autocomplete="current-password" placeholder="${esc(T("pPassL"))}">` : pBtn("pdel", "pDelAcc", "more warn")}`);
    }
    if (s.st === "out") {
      if (v === "reg" || v === "login") {
        const r = v === "reg";
        return W(`${pBack()}<h2>${esc(T(r ? "pReg" : "pLogin"))}</h2>
          <input id="pem" type="email" autocomplete="email" inputmode="email" autocapitalize="off" placeholder="${esc(T("pEmail"))}">
          <input id="ppw" type="password" autocomplete="${r ? "new-password" : "current-password"}" placeholder="${esc(T(r ? "pPass" : "pPassL"))}">
          ${r ? `<input id="ppw2" type="password" autocomplete="new-password" placeholder="${esc(T("pPass2"))}">` : ""}
          ${pMsg()}${r ? `<p class="gfree">${esc(T("pPriv"))}</p>` : `<button type="button" class="plink" data-act="pv" data-v="forgot">${esc(T("pForgot"))}</button>`}
          <button type="button" class="plink" data-act="pv" data-v="${r ? "login" : "reg"}">${esc(T(r ? "pHave" : "pNoAcc"))}</button>`);
      }
      if (v === "forgot") return W(`${pBack("login")}<h2>${esc(T("pResetH"))}</h2><p class="gfree">${esc(T("pResetT"))}</p>
          <input id="pem" type="email" autocomplete="email" inputmode="email" autocapitalize="off" placeholder="${esc(T("pEmail"))}">${pMsg()}`);
      return W(`<h2>📱 ${esc(T("pIntroH"))}</h2><p class="psm">${esc(T("pIntro"))}</p><ul class="pli">${[1, 2, 3, 4].map(i => `<li>${esc(T("pI" + i))}</li>`).join("")}</ul>
        <button type="button" class="plink" data-act="pv" data-v="login">${esc(T("pHave"))}</button>`);
    }
    const acct = `<button type="button" class="plink" data-act="pv" data-v="acct">👤 ${esc(s.email)}</button>`;
    if (s.st === "nopair") {
      if (v === "join") return W(`${pBack()}<h2>${esc(T("pJoinH"))}</h2>
        <input id="pcode" class="pcin" maxlength="6" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="${esc(T("pJoinPh"))}">${pMsg()}`);
      return W(`<h2>🔗 ${esc(T("pNoPairH"))}</h2><p>${esc(T("pNoPairT"))}</p>${pMsg()}${pBtn("pv", "pJoin", "more", ' data-v="join"')}${acct}`);
    }
    if (s.st === "wait") return W(`<h2>⏳ ${esc(T("pWaitH"))}</h2><p class="psm">${esc(T("pWaitT"))}</p>${fp(s.fp)}<p class="gfree">${esc(T("pWaitN"))}</p>${acct}`);
    if (s.st === "removed") return W(`<h2>${esc(T("pRemH"))}</h2><p>${esc(T("pRemT"))}</p>${pMsg()}${acct}`);
    if (s.st === "blocked") return W(`<h2>🚫 ${esc(T("pBlkH"))}</h2><p>${esc(T("pBlkT"))}</p>${acct}`);
    // st === "on". Tasdiq so'rovi bo'lsa — alohida ekran
    if (s.pend.length) {
      const d = s.pend[0];
      return W(`<h2>🔔 ${esc(T("pAppH"))}</h2><p class="pc"><b>${esc(d.mine ? T("pAppMe") : T("pAppP") + " · " + partner())}</b></p><p class="psm">${esc(T("pAppT"))}</p>${fp(d.fp)}${pMsg()}
        ${pBtn("pno", "pAppNo", "more", ` data-id="${d.id}"`)}`);
    }
    if (s.members.length < 2) {
      return W(`<h2>🔗 ${esc(T("pCodeH"))}</h2>${s.code ? `<div class="pcode">${esc(s.code)}</div><p class="psm">${esc(T("pCodeT"))}</p>${pBtn("pnew", "pCodeNew", "plink")}` : ""}${pMsg()}
        ${PV.q === "unl" ? `<p class="gfree">${esc(T("pUnlinkD"))}</p>` : ""}${pBtn("punl", PV.q === "unl" ? "pUnlinkQ" : "pUnlink", "plink warn")}${acct}`);
    }
    if (v === "msgs") {
      return W(`${pBack()}<h2>${esc(T("pMsgs"))}</h2><p class="gfree">${esc(T("pE2E"))}</p>
        <div class="chat pchat" id="pchat">${s.msgs.length ? s.msgs.map(m => `<div class="msg ${m.me ? "me" : "ad"}"><small>${esc(m.me ? T("pYou") : partner())} · ${dtm(m.t)}</small>${m.x == null ? esc(T("pBad")) : esc(m.x)}</div>`).join("") : `<p class="gfree">${esc(T("pNoMsg"))}</p>`}</div>
        <textarea id="pmsg" rows="2" maxlength="4000" placeholder="${esc(T("pMsgPh"))}"></textarea>${pMsg()}`);
    }
    if (v === "devs") {
      return W(`${pBack()}<h2>${esc(T("pDevs"))}</h2><p class="gfree">${esc(T("pDevNote"))}</p>${pMsg()}
        ${s.devs.slice().sort((a, b) => (b.id === s.myDid) - (a.id === s.myDid) || (b.uid === s.uid) - (a.uid === s.uid)).map(d => `<div class="pdev" data-dev="${d.id === s.myDid ? "me" : d.uid === s.uid ? "mine" : "his"}"><span><b>${esc(T(d.id === s.myDid ? "pDevMe" : d.uid === s.uid ? "pDevMine" : "pDevHis"))}</b><small>${d.at ? dtm(d.at.toMillis()) : ""}${d.ok ? "" : " · " + esc(T("pDevWait"))}</small></span>
          ${d.id !== s.myDid && d.uid === s.uid ? pBtn("pdevdel", PV.q === "dd" + d.id ? "pDevDelQ" : "pDevDel", "pdel", ` data-id="${d.id}"`) : ""}</div>`).join("")}`);
    }
    return W(`<h2>${esc(T("pOnH"))}</h2><p>${esc(T("pOnT").replace("{a}", nm(1)).replace("{b}", nm(2)))}</p>${pMsg()}
      ${s.um ? `<p class="pc pnew">💌 ${esc(T("pNew").replace("{n}", s.um))}</p>` : ""}
      ${pBtn("pv", "pDevs", "more", ' data-v="devs"')}${pBtn("pv", "pAcct", "more", ' data-v="acct"')}
      <p class="gfree">✅ ${esc(T("pShared"))}<br>${esc(T("pSoon"))}</p>
      ${PV.q === "unl" ? `<p class="gfree">${esc(T("pUnlinkD"))}</p>` : ""}${pBtn("punl", PV.q === "unl" ? "pUnlinkQ" : "pUnlink", "plink warn")}`);
  }
  async function pRun(fn, ok) {
    if (PV.busy) return;
    PV.busy = true; PV.err = ""; PV.ok = ""; pairRe();
    try { await fn(); if (ok) toast(ok); }
    catch (e) { PV.err = T("pE_" + (e && e.code)) || T("pE_gen"); }
    PV.busy = false; pairRe();
  }
  function pairAct(b) {
    const a = b.dataset.act, P_ = window.PAIR, val = id => ($(id) ? $(id).value.trim() : "");
    if (!["punl", "pdevdel", "pdel", "pdodel"].includes(a)) PV.q = null;
    if (a === "pv") { PV.view = b.dataset.v || null; PV.err = PV.ok = ""; if (PV.view === "msgs") P_.seen(); lifeRe(); if (PV.view === "msgs") pairRe(); return; }
    if (a === "pretry") return P_.start();
    const em = val("pem"), pw = $("ppw") ? $("ppw").value : "";
    const bad = k => { PV.err = T("pE_" + k); PV.ok = ""; pairRe(); };
    if (a === "pdoreg" || a === "pdolog" || a === "pdofgt") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) return bad("mail");
      if (a === "pdofgt") return pRun(async () => { await P_.reset(em); PV.ok = T("pResetSent"); });
      if (a === "pdoreg" && pw.length < 8) return bad("pass");
      if (a === "pdoreg" && pw !== $("ppw2").value) return bad("pass2");
      if (!pw) return bad("cred");
      return pRun(async () => { await (a === "pdoreg" ? P_.signUp(em, pw) : P_.signIn(em, pw)); PV.view = null; });
    }
    if (a === "pmk") return pRun(() => P_.create());
    if (a === "pnew") return pRun(() => P_.newCode());
    if (a === "pdojoin") { const c = val("pcode").toUpperCase(); if (c.length !== 6) return bad("code"); return pRun(async () => { await P_.join(c); PV.view = null; }); }
    if (a === "pok") return pRun(() => P_.approve(b.dataset.id));
    if (a === "pno") return pRun(() => P_.reject(b.dataset.id));
    if (a === "pagain") return pRun(() => P_.again());
    if (a === "psend") { const x = val("pmsg"); if (!x) return; return pRun(async () => { await P_.send(x); $("pmsg").value = ""; P_.seen(); }); }
    if (a === "pdevdel") { const k = "dd" + b.dataset.id; if (PV.q !== k) { PV.q = k; return pairRe(); } PV.q = null; return pRun(() => P_.reject(b.dataset.id)); }
    if (a === "punl") { if (PV.q !== "unl") { PV.q = "unl"; return pairRe(); } PV.q = null; return pRun(async () => { await P_.unlink(); PV.view = null; }, "pUnlinked"); }
    if (a === "pout") return pRun(async () => { await P_.signOut(); PV.view = null; });
    if (a === "pdel") { PV.q = "del"; return pairRe(); }
    if (a === "pdodel") { const p2 = $("pdpw") ? $("pdpw").value : ""; if (!p2) return bad("cred"); return pRun(async () => { await P_.deleteAccount(p2); PV.view = null; }, "pDelDone"); }
  }
  function lifeHtml() {
    const id = S.mode;
    if (id === "stories") return storiesHtml();
    if (id === "help") return helpHtml();
    if (id === "memo") return memoHtml();
    if (id === "role") return roleHtml();
    if (id === "read") return readHtml();
    if (id === "pair") return pairHtml();
    if (id === "sets") return setsHtml();
    if (id === "coupons") {
      if (LV.pick) {
        const from = cpFromMe(), two = paired();
        return `<div class="gd lf">${two ? `<div class="lbl">${esc(T("cpTo").replace("{b}", nm(from === "1" ? 2 : 1)))}</div>` : `<div class="lbl">${esc(T("cpFrom"))}</div><div class="seg">${["1", "2"].map(v => `<button type="button" data-act="from" data-v="${v}" aria-pressed="${from === v}">${esc(nm(+v))}</button>`).join("")}</div>`}
          <p>${esc(T("cpPick"))}</p><div class="tpl">${window.COUPONS.map((c, i) => window.COUPONS_HIDE && window.COUPONS_HIDE.has(i) ? "" : `<button type="button" data-act="give" data-i="${i}">${esc(tr(c[0], c[1]))}</button>`).join("")}</div>
          <textarea id="cpown" rows="2" maxlength="120" placeholder="${esc(T("cpOwn"))}"></textarea><button type="button" class="go" data-act="giveown">${esc(T("cpGive"))}</button>
          <button type="button" class="more" data-act="cancel">${esc(T("cpCancel"))}</button></div>`;
      }
      if (!CPN.length) return `<div class="gd"><h2>${esc(T("g_coupons"))}</h2><p>${esc(T("cpNone"))}</p></div>`;
      const list = CPN.slice().sort((a, b) => a.used - b.used || b.t - a.t);
      return `<div class="gd lf"><h2>${esc(T("g_coupons"))}</h2>${list.map(c => `<div class="ticket${c.used ? " used" : ""}"><small>${esc(T("cpFor").replace("{b}", nm(c.from === "1" ? 2 : 1)))}</small><b>${esc(c.tpl != null && window.COUPONS[c.tpl] ? tr(...window.COUPONS[c.tpl]) : raw(c.txt || ""))}</b><button type="button" data-act="use" data-id="${c.id}"${c.used ? " disabled" : ""}>${esc(T(c.used ? "cpUsed" : "cpUse"))}</button></div>`).join("")}</div>`;
    }
    if (id === "challenge") {
      if (!CH) return `<div class="gd"><h2>${esc(T("g_challenge"))}</h2><p>${esc(T("chIntro"))}</p></div>`;
      const d = chDayNo();
      if (d > 30) return `<div class="gd"><h2>${T("chEnd").replace("{n}", CH.done.length)}</h2></div>`;
      const t = window.CHALLENGE[d - 1], done = CH.done.includes(d);
      return `<div class="gd"><small>${esc(T("chDay").replace("{d}", d))}</small><h2>${esc(tr(t[0], t[1]))}</h2>${done ? `<p>${esc(T("chDoneT"))}</p>` : ""}
        <div class="chg">${[...Array(30)].map((_, i) => `<i class="${CH.done.includes(i + 1) ? "on" : ""}${i + 1 === d ? " now" : ""}"></i>`).join("")}</div><div class="gfree">${T("chStreak").replace("{n}", chStreak())}</div></div>`;
    }
    if (id === "dates") {
      const rows = DATES.map(x => ({ x, n: nextDate(x.d) })).sort((a, b) => a.n.days - b.n.days);
      const list = rows.length ? rows.map(({ x, n }) => `<div class="drow"><span><b>${esc(raw(x.name))}</b><small>${x.d.split("-").reverse().join(".")}${n.years > 0 ? " · " + esc(T("dtYears").replace("{n}", n.years)) : ""}</small></span><em>${esc(n.days ? T("dtLeft").replace("{n}", n.days) : T("dtToday"))}</em><button type="button" data-act="deld" data-id="${x.id}" aria-label="${esc(T("del"))}">✕</button></div>`).join("") : `<p>${esc(T("dtNone"))}</p>`;
      const form = LV.form ? `<div class="add"><div class="tpl">${[T("dtWed"), T("dtMet"), T("dtBirth").replace("{n}", nm(1)), T("dtBirth").replace("{n}", nm(2))].map(v => `<button type="button" data-act="sug" data-v="${esc(v)}">${esc(v)}</button>`).join("")}</div>
        <input id="dtname" maxlength="40" placeholder="${esc(T("dtName"))}"><input id="dtdate" type="date"><button type="button" class="go" data-act="saved">${esc(T("dtSave"))}</button></div>` : "";
      return `<div class="gd lf"><h2>${esc(T("g_dates"))}</h2>${form}${list}</div>`;
    }
    // jar
    const cnt = `<p class="gfree">${T("jrCount").replace("{n}", JAR.w.length).replace("{d}", JAR.d)}</p>`;
    if (LV.cur) return `<div class="gd"><h2>✨ ${esc(raw(LV.cur.t))}</h2><div class="ans"><button type="button" data-act="jdone">${esc(T("jrDone"))}</button><button type="button" data-act="jback">${esc(T("jrBack"))}</button></div>${cnt}</div>`;
    return `<div class="gd lf"><h2>${esc(T("g_jar"))}</h2>${JAR.w.length ? cnt : `<p>${esc(T("jrEmpty"))}</p>`}<textarea id="jrtxt" rows="3" maxlength="160" placeholder="${esc(T("jrPh"))}"></textarea><button type="button" class="go" data-act="jadd">${esc(T("jrAdd"))}</button></div>`;
  }
  function rsBtn() {
    if (RC || TQ) return null;
    rtCalc();
    if (!RS) return rtState() || rtResHtml() || (paired() && rpSame()) ? null : "rsRandom";
    if (rsTip) return "rsTipX";
    if (RS.two) { const k = rpBtn(); if (k !== undefined) return k; }
    const V = RS.view;
    if (V === "intro") return "rsStart";
    if (V === "secret") return RS.sp % 2 ? "rsHid" : "rsShow";
    if (V === "stage") {
      if (RS.al) return null;
      if (RS.pk) return RS.pk.sp < 0 ? null : RS.pk.sp ? "rsHid" : "rsShow";
      if (RS.tq) return RS.tq.sp ? "rsHid" : "rsShow";
      const L = RSL(), st = L.st[RS.i];
      if (st.ch && RS.chs[RS.i] == null && RS.chOpen) return null;
      if (SCN(RS.id).sus) { if (!RS.run) return "rsGoStage"; if (!RS.run.done) return null; }
      if (st.pick && !RS.route) return !RS.pick ? "rsPickGo" : RS.pick.sp % 2 ? null : "rsShow";
      return RS.i === L.st.length - 1 ? "rsReveal" : "rsNext";
    }
    if (V === "check") { const cp = RS.cp || 0; return RS.ok[cp < 2 ? "a" : "b"][cp % 2] == null ? null : cp === 3 ? "rsResult" : "rsNext"; }
    if (V === "vote") return RS.vp % 2 ? null : "rsShow";
    if (V === "end") return "rsGo";
    return "rsFinish";
  }
  function lifeBtns() {
    const id = S.mode, acts = $("draw").parentNode.parentNode;
    let k = null;
    if (id === "stories") k = SV.view === "list" ? "sWrite" : SV.view === "write" || SV.view === "preview" ? "sSend" : null;
    if (id === "memo") k = MV.view === "list" && (MV.items || !MM.ct) ? "mmWrite" : null;
    if (id === "role") { k = rsBtn(); rsArm(); rpTimer(); }
    if (id === "pair") { const m = pairMain(); k = m && (PV.busy ? "pWait" : m.k); }
    if (id === "read") k = AV.cur && ART_(AV.cur) ? (AV.pg >= arL(ART_(AV.cur)).p.length - 1 ? "arDone" : "arNext") : null;
    if (id === "sets") k = ST && !stWho && ST.i < ST.q.length ? (ST.i === ST.q.length - 1 ? "gFinish" : "stNext") : null;
    if (id === "coupons") k = LV.pick ? null : "cpGive";
    if (id === "challenge") { const d = chDayNo(); k = !CH ? "gStart" : d > 30 ? "chRestart" : CH.done.includes(d) ? null : "chDone"; }
    if (id === "dates") k = LV.form ? null : "dtAdd";
    if (id === "jar") k = LV.cur || !JAR.w.length ? null : "jrDraw";
    acts.style.visibility = k ? "" : "hidden";
    if (k) $("draw").innerHTML = T(k);
    $("skip").style.visibility = "hidden";
  }
  function lifeDraw() {
    const id = S.mode;
    if (id === "stories") return storiesDraw();
    if (id === "pair") { const m = pairMain(); if (m) pairAct({ dataset: { act: m.act, v: m.v || "", id: m.id || "" } }); return; }
    if (id === "memo") MV.view = "form";
    if (id === "role") {
      rsQ = false;
      if (!RS && (TQ || RC || rtState())) return;
      if (!RS && (rtResHtml() || (paired() && rpSame()))) return;
      let r;
      if (!RS) { const ok = window.SCENES.filter(x => !x.hidden); rsOpen(ok[rnd(ok.length)].id); chime(); }
      else r = rsDraw();
      if (r === "local") store("rs", RS); else rsSave(); if (!RS || RS.view !== "stage" || !RS.al) renderCard(true); lifeBtns(); return;
    }
    if (id === "sets" && ST) { stTimerStop(); ST.i++; store("set", ST); if (ST.i >= ST.q.length) chime(); }
    if (id === "coupons") { LV.pick = true; LV.from = S.me || "1"; }
    if (id === "challenge") { const d = chDayNo(); if (!CH || d > 30) CH = { start: dayKey(), done: [] }; else if (!CH.done.includes(d)) { CH.done.push(d); chime(); } store("challenge", CH); shPut("chal", { id: "c", start: CH.start, done: CH.done }); }
    if (id === "dates") LV.form = true;
    if (id === "read" && AV.cur) {
      if (AV.pg < arL(ART_(AV.cur)).p.length - 1) AV.pg++;
      else { READ.add(AV.cur); store("read", [...READ]); AV.cur = null; toast("arDoneT"); chime(); }
    }
    if (id === "jar" && JAR.w.length) { LV.cur = JAR.w[Math.floor(Math.random() * JAR.w.length)]; chime(); }
    renderCard(true); lifeBtns();
  }
  function lifeAct(b) {
    const a = b.dataset.act;
    if (S.mode === "memo") return memoAct(b);
    if (S.mode === "stories") return storiesAct(b).catch(() => toast("netErr"));
    if (S.mode === "help") return helpAct(b);
    if (S.mode === "role") return rsAct(b);
    if (S.mode === "pair") return pairAct(b);
    if (S.mode === "read") {
      if (a === "arp" && AV.pg) AV.pg--;
      if (a === "arl") AV.cur = null;
      if (a === "arc") AV.cat = b.dataset.v;
      return lifeRe();
    }
    if (a === "stmr") return stTimer(b);
    if (a === "slen") S.setlen = b.dataset.v, saveS();
    if (a === "sgo") { const st = window.SETS.find(x => x.id === b.dataset.v); if (st.blind === 1) stWho = st.id; else { setStart(st.id, 0); markNight(); chime(); } }
    if (a === "swho") { setStart(stWho, +b.dataset.v); stWho = null; markNight(); chime(); }
    if (a === "sback") stWho = null;
    if (a === "sre") { stTimerStop(); ST = null; stWho = null; store("set", null); }
    if (a === "from") LV.from = b.dataset.v;
    if (a === "cancel") LV.pick = false;
    if (a === "give" || a === "giveown") {
      const txt = a === "giveown" ? $("cpown").value.replace(/\s+/g, " ").trim() : null;
      if (a === "giveown" && !txt) return;
      CPN.push({ id: "k" + Date.now().toString(36), from: cpFromMe(), tpl: a === "give" ? +b.dataset.i : null, txt, used: false, t: Date.now() });
      store("coupons", CPN); shPut("cpn", CPN[CPN.length - 1]); LV.pick = false; toast("cpGiven");
    }
    if (a === "use") { const c = CPN.find(x => x.id === b.dataset.id); if (c) { c.used = true; store("coupons", CPN); shPut("cpn", c); chime(); } }
    if (a === "sug") $("dtname").value = b.dataset.v;
    if (a === "saved") {
      const n = $("dtname").value.trim(), d = $("dtdate").value; if (!n || !d) return;
      DATES.push({ id: "d" + Date.now().toString(36), name: n, d }); store("dates", DATES); shPut("date", DATES[DATES.length - 1]); LV.form = false;
    }
    if (a === "deld") { DATES = DATES.filter(x => x.id !== b.dataset.id); store("dates", DATES); shDel("date", b.dataset.id); }
    if (a === "jadd") { const t = $("jrtxt").value.replace(/\s+/g, " ").trim(); if (!t) return; const w = { id: "w" + Date.now().toString(36), t }; JAR.w.push(w); store("jar", JAR); shPut("jar", w); toast("jrAdded"); }
    if (a === "jdone") { const id = LV.cur.id; JAR.w = JAR.w.filter(x => x.id !== id); JAR.d++; LV.cur = null; store("jar", JAR); shDel("jar", id); shPut("jar", { id: "n", d: JAR.d }); }
    if (a === "jback") LV.cur = null;
    if (a !== "sug") lifeRe(["use", "deld", "from"].includes(a));
  }

  function skip() {
    if (game().type === "guide") return guidePause(); if (!cur) return draw(); turn ^= 1; draw(); }

  // ---- Chizish ----
  function renderCard(anim, empty) {
    const el = $("card"), g = game();
    $("fav").hidden = $("ban").hidden = !(cur && !cur.gen);
    el.classList.remove("dice");
    el.classList.toggle("match", g.type === "match" || g.type === "life");
    if (g.type === "match" || g.type === "life") {
      el.style.setProperty("--pic", ART[g.art]);
      el.innerHTML = g.type === "match" ? matchHtml() : lifeHtml(); el.scrollTop = 0;
      const sc = S.mode === "sets" && stCard(); if (sc) el.style.setProperty("--pic", ART[BG[sc.s]] || ART.act);
      if (S.mode === "role" && RS) el.style.setProperty("--pic", ART[SCN(RS.id).art] || ART.lips);
      el.classList.toggle("alarm", S.mode === "role" && !!(RS && RS.al));
      el.classList.remove("flip");
      if (anim) { void el.offsetWidth; el.classList.add("flip"); }
      return;
    }
    if (g.type === "guide") {
      el.style.setProperty("--pic", ART[g.art]);
      el.innerHTML = guideHtml();
      el.classList.remove("flip");
      if (anim) { void el.offsetWidth; el.classList.add("flip"); }
      return;
    }
    if (g.type === "dice") {
      const face = f => !f ? "?" : S.lang === "ru" ? f[1] : S.lang === "uz-cyrl" ? window.toCyr(f[0]) : f[0];
      const F = cur && cur.faces || [0, 0, 0];
      el.style.setProperty("--pic", ART.cmd);
      el.innerHTML = `<div class="dicebox${anim ? " roll" : ""}"><div class="dice3">${F.map((f, i) => `<div class="dcol"><div class="die" style="--i:${i}"><span>${esc(face(f))}</span></div><small>${esc(T(["dA", "dP", "dT"][i]))}</small></div>`).join("")}</div><p>${esc(cur ? fill(cur, curPeople) : T(g.start))}</p></div>`;
      return;
    }
    if (g.type === "wheel") {
      el.style.setProperty("--pic", ART.pose);
      el.innerHTML = `<div class="wheelbox"><div class="wheel" style="--r:${wRot}deg">${wheelSvg()}</div><p>${esc(cur ? fill(cur, curPeople) : T(g.start))}</p></div>`;
      el.querySelector(".w").style.setProperty("--r", wRot + "deg");
      return;
    }
    $("fav").setAttribute("aria-pressed", !!(cur && FAV.has(cur.id)));
    el.classList.toggle("match", S.mode === "favs" && !cur);
    if (!cur && S.mode === "favs") {
      const L = allCards().filter(inMode), pp = people();
      el.style.setProperty("--pic", ART.lips);
      el.innerHTML = `<div class="gd lf favl"><h2>♡ ${esc(T("g_favs"))}</h2><p class="rtx">${esc(L.length ? T("favsN").replace("{n}", L.length) : T("favsNone"))}</p>${L.length ? `<ul class="favs">${L.map(c => `<li><span>${esc(fill(c, pp))}</span><button type="button" data-unfav="${esc(c.id)}" aria-label="${esc(T("favsDel"))}">✕</button></li>`).join("")}</ul>` : ""}</div>`;
    } else if (!cur) {
      el.style.setProperty("--pic", S.mode === "blind" ? ART.pose : ART.act);
      el.innerHTML = `<p>${esc(T(empty ? (S.mode === "favs" ? "favsNone" : "emptyPool") : g.start))}</p>`;
    } else {
      el.style.setProperty("--pic", ART[BG[cur.s]] || ART.act);
      el.innerHTML = `<p>${esc(fill(cur, curPeople))}</p>`;
    }
    el.classList.remove("flip");
    if (anim) { void el.offsetWidth; el.classList.add(g.type === "dice" ? "dice" : "flip"); }
  }
  function renderTurn() {
    const [a, b] = S.mode === "guide" || ["match", "life"].includes(game().type) ? [1, 2] : people();
    const k = S.mode === "blind" ? "blindTurn" : S.mode === "massage" || S.mode === "bathm" ? "massTurn" : S.mode === "guide" || ["match", "life"].includes(game().type) ? "guideTurn" : S.who === "turn" ? "turn" : "fixed";
    $("turn").innerHTML = T(k).replace("{a}", esc(nm(a))).replace("{b}", esc(nm(b)));
    const sw = (S.safe || "").trim(), showSafe = sw && (["blind", "guide", "role", "sets"].includes(S.mode) || (cur && cur.s === "boss"));
    $("safew").hidden = !showSafe;
    if (showSafe) $("safew").innerHTML = T("safeShow").replace("{w}", esc(S.lang === "uz-cyrl" ? window.toCyr(sw) : sw));
  }
  // Almashtirgich (iPhone uslubida): S[id] — "1" yoqilgan, "0" o'chirilgan
  function swt(id, after) {
    const el = $(id); el.setAttribute("aria-checked", S[id] === "1");
    el.onclick = () => { S[id] = S[id] === "1" ? "0" : "1"; saveS(); el.setAttribute("aria-checked", S[id] === "1"); after && after(); };
  }
  function seg(id, list, key, after) {
    const el = $(id);
    el.innerHTML = list.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${S[key] == v}">${esc(l)}</button>`).join("");
    el.onclick = e => { const b = e.target.closest("button"); if (!b) return; S[key] = b.dataset.v; saveS(); seg(id, list, key, after); after && after(); };
  }
  function renderCal() {
    const t = new Set(CAL[dayKey()] || []), L = lastSeen(), pool = allCards().filter(c => inMode(c) && allowed(c));
    const today = pool.filter(c => t.has(c.id)).length, fresh = pool.filter(c => !t.has(c.id) && !L[c.id]).length;
    $("calnote").innerHTML = T("calNote").replace("{n}", today).replace("{m}", fresh);
  }
  function renderSettings() {
    const LANGS = [["uz", "O'zbek"], ["uz-cyrl", "Ўзбек"], ["ru", "Русский"]];
    seg("lang", LANGS, "lang", applyLang);
    // Er-xotin kartasi va qator qiymatlari
    $("uav1").textContent = nm(1).slice(0, 1).toUpperCase(); $("uav2").textContent = nm(2).slice(0, 1).toUpperCase();
    $("unames").textContent = T("sPair").replace("{a}", nm(1)).replace("{b}", nm(2));
    $("upair").textContent = pairStatus().split(" · ")[0]; $("upair").classList.toggle("on", paired());
    $("openlock").setAttribute("aria-checked", !!LK);
    const nOff = S.off.length; $("limval").textContent = nOff ? T("sLimOff").replace("{n}", nOff) : T("sLimAll");
    const sw = (S.safe || "").trim(); $("safeval").textContent = sw ? "«" + (S.lang === "uz-cyrl" ? window.toCyr(sw) : sw) + "»" : T("sNone");
    $("mineval").textContent = MINE.length ? T("sMineN").replace("{n}", MINE.length) : T("sNone");
    seg("me", [["1", T("meHusband")], ["2", T("meWife")]], "me");
    seg("who", [["turn", T("byTurn")], ["1", nm(1)], ["2", nm(2)]], "who", () => { renderTurn(); });
    seg("bl", [["1", nm(1)], ["2", nm(2)]], "bl", () => { renderTurn(); renderCal(); if (cur && cur.s === "blind") { curPeople = people(); renderCard(false); } });
    seg("ord", [["0", T("random")], ["1", T("softToHot")]], "ord");
    swt("tmr", () => { $("timer").hidden = S.tmr !== "1"; if (S.tmr !== "1") stopT(); });
    swt("snd"); swt("hide", privOff);
    $("whobox").hidden = S.mode === "blind" || S.mode === "guide";
    $("timer").hidden = S.tmr !== "1" || game().type === "guide";
    $("blindbox").hidden = S.mode !== "blind";
    $("sub").textContent = T(S.mode === "blind" ? "subBlind" : S.mode === "main" ? "subMain" : "gd_" + S.mode);
    $("draw").innerHTML = T(game().btn);
    $("calnote").closest(".srow").hidden = game().type !== "cards";
    $("ordbox").hidden = game().type !== "cards";
    renderMusic(); renderGuideBtns(); renderMatchBtns();
    renderCal(); renderHome(); renderLimits();
  }
  // O'yinlar menyusi
  // ---- Bosh ekran ----
  // Bosh ekran bo'limlari: Bugun · O'yinlar · Biz
  const HOME = { games: ["main", "favs", "blind", "role", "bath", "dice", "wheel", "qa"], guides: ["massage", "guide", "bathm"], us: ["memo", "dates", "coupons", "challenge", "jar", "match"] };
  const SETART = { romantic: "act", slow: "cmd", hot: "pose", blind: "pose", blind2: "pose", massage: "cmd", rolenight: "lips", quick: "act", bath: "cmd" };
  const HEART = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -3c-1.6-2.6-5.5-1.6-5.2 1.4C-5 .6 0 4 0 4s5-3.4 5.2-5.6C5.5-4.6 1.6-5.6 0-3z" fill="currentColor" stroke="none"/>`;
  const ICONS = {
    favs: `<path d="M24 39s-13-8-15.5-16C6.6 16.8 10 11 15.6 11c3.6 0 6 2 7.4 4.2.5.7 1.5.7 2 0C26.4 13 28.8 11 32.4 11 38 11 41.4 16.8 39.5 23 37 31 24 39 24 39z"/><path d="M17 21c.6-2 2-3 4-3"/>`,
    bath: `<path d="M8 25h32v4c0 6-5 10-11 10H19c-6 0-11-4-11-10z"/><path d="M13 25V12a4 4 0 0 1 8 0"/><path d="M15 39l-2 4M33 39l2 4"/><path d="M29 10c1.5 2.2 2.5 3.6 2.5 5a2.5 2.5 0 0 1-5 0c0-1.4 1-2.8 2.5-5zM37 14c1 1.5 1.7 2.5 1.7 3.4a1.7 1.7 0 0 1-3.4 0c0-.9.7-1.9 1.7-3.4z"/>`,
    bathm: `<path d="M14 30c-3-3-4-7-2-9 2-1.5 4 0 5 2l1 1V12a2 2 0 0 1 4 0v9-11a2 2 0 0 1 4 0v11-9a2 2 0 0 1 4 0v10-6a2 2 0 0 1 4 0v12c0 7-5 12-12 12-3.5 0-6-1.5-8-3.5z"/><path d="M40 6c1.5 2.2 2.5 3.6 2.5 5a2.5 2.5 0 0 1-5 0c0-1.4 1-2.8 2.5-5z"/>`,
    main: `<rect x="8" y="11" width="19" height="27" rx="4" transform="rotate(-12 17 24)"/><rect x="21" y="10" width="19" height="27" rx="4" transform="rotate(10 30 24)"/>${HEART(30, 24, 1.1)}`,
    blind: `<path d="M7 20c5-3 11-3 17 0 6-3 12-3 17 0v5c-1 6-7 9-12 7-3-1-3.5-3-5-3s-2 2-5 3c-5 2-11-1-12-7z"/><path d="M7 22l-4-3M41 22l4-3"/><path d="M12 25c2 1.5 4 1.5 6 0M30 25c2 1.5 4 1.5 6 0"/>`,
    dice: `<rect x="6" y="18" width="18" height="18" rx="4"/><rect x="24" y="8" width="17" height="17" rx="4" transform="rotate(14 32 16)"/><g fill="currentColor" stroke="none"><circle cx="11" cy="23" r="1.6"/><circle cx="15" cy="27" r="1.6"/><circle cx="19" cy="31" r="1.6"/><circle cx="30" cy="14" r="1.6"/><circle cx="35" cy="19" r="1.6"/></g>`,
    wheel: `<circle cx="24" cy="26" r="15"/><path d="M24 11v30M9 26h30M13.4 15.4l21.2 21.2M34.6 15.4L13.4 36.6"/><circle cx="24" cy="26" r="3.5" fill="currentColor"/><path d="M20 5h8l-4 6z" fill="currentColor"/>`,
    qa: `<path d="M7 10h34v22H23l-9 7v-7H7z"/><path d="M19.5 17.5a4.5 4.5 0 1 1 6 4.2c-1.2.5-1.5 1.3-1.5 2.6"/><circle cx="24" cy="28" r="1.4" fill="currentColor" stroke="none"/>`,
    massage: `<path d="M13 31V15a2.2 2.2 0 0 1 4.4 0v9M17.4 23V11a2.2 2.2 0 0 1 4.4 0v12M21.8 22V10a2.2 2.2 0 0 1 4.4 0v12.5M26.2 23v-8a2.2 2.2 0 0 1 4.4 0v14c0 7-4.5 11-10.5 11-5 0-8-3-10-7l-3-6.5a2.2 2.2 0 0 1 3.7-2.3L13 30"/><path d="M34 9c2 1.5 2 3.5 0 5s-2 3.5 0 5M39 9c2 1.5 2 3.5 0 5s-2 3.5 0 5"/>`,
    guide: `<path d="M24 14c-5-4-12-4.5-17-2.5v25c5-2 12-1.5 17 2.5 5-4 12-4.5 17-2.5v-25c-5-2-12-1.5-17 2.5z"/><path d="M24 14v25"/>${HEART(15.5, 24, .9)}${HEART(32.5, 24, .9)}`,
    coupons: `<path d="M6 14h36v6a4 4 0 0 0 0 8v6H6v-6a4 4 0 0 0 0-8z"/><path d="M31 15v18" stroke-dasharray="2.5 3"/>${HEART(19, 24, 1.2)}`,
    challenge: `<rect x="7" y="10" width="34" height="30" rx="5"/><path d="M7 18h34M15 6v8M33 6v8"/><path d="M17 29l5 5 9-10"/>`,
    dates: `<path d="M9 40h30V27a4 4 0 0 0-4-4H13a4 4 0 0 0-4 4z"/><path d="M9 32c4 3 6 3 10 0s6-3 10 0 6 3 10 0"/><path d="M24 23v-6"/><path d="M24 8c2.2 2.2 2.2 4.4 0 6.6-2.2-2.2-2.2-4.4 0-6.6z" fill="currentColor"/>`,
    memo: `<path d="M10 8h24a4 4 0 0 1 4 4v28H14a4 4 0 0 1-4-4z"/><path d="M10 36a4 4 0 0 1 4-4h24"/>${HEART(24, 19, 1.4)}`,
    role: `<path d="M7 10c6 3 14 3 20 0v12c0 7-4 12-10 12S7 29 7 22z"/><path d="M12 19h3M19 19h3M13 26c2 2 6 2 8 0"/><path d="M27 15c5 1 10 0 14-2v11c0 7-4 12-10 12-2 0-4-.6-5.4-1.7"/><path d="M31 23h3M35 29c-2-1.5-5-1.5-7 0"/>`,
    sets: `<rect x="14" y="8" width="22" height="30" rx="4" transform="rotate(10 25 23)"/><rect x="10" y="10" width="22" height="30" rx="4" transform="rotate(-6 21 25)"/>${HEART(21, 25, 1.4)}`,
    stories: `<path d="M24 12c-4-3-10-4-16-3v27c6-1 12 0 16 3 4-3 10-4 16-3V9c-6-1-12 0-16 3z"/><path d="M24 12v27"/>${HEART(16, 21, 1.1)}<path d="M29 18h7M29 23h7M29 28h5"/>`,
    help: `<path d="M8 20c0-7 6-12 13-12s13 5 13 12-6 12-13 12c-2 0-4-.4-5.8-1L9 33l2-5.5C9 25.3 8 22.8 8 20z"/><path d="M34 18c4 1.5 7 5 7 9 0 2.4-1 4.6-2.6 6.3L40 38l-5.6-2c-1.5.6-3.2.9-5 .9-3 0-5.8-1-7.8-2.6"/>${HEART(21, 20, 1.2)}`,
    jar: `<path d="M16 7h16v6H16z"/><path d="M16 13c-4 3-7 7-7 12v9a6 6 0 0 0 6 6h18a6 6 0 0 0 6-6v-9c0-5-3-9-7-12"/>${HEART(24, 29, 1.4)}`,
    match: `${HEART(17, 22, 2)}${HEART(31, 28, 2)}<path d="M8 40h32"/>`,
    limits: `<path d="M24 6l14 5v11c0 9-6 15.5-14 19.5C16 37.5 10 31 10 22V11z"/>${HEART(24, 23, 1.3)}`
  };
  const TINT = { favs: "232,120,150", bath: "90,180,220", bathm: "120,170,230", main: "255,92,122", blind: "150,90,220", dice: "242,196,109", wheel: "255,120,90", qa: "90,170,220", massage: "230,150,110", guide: "255,92,160", limits: "160,200,140", match: "255,92,122", coupons: "242,160,90", challenge: "120,190,160", dates: "240,200,110", jar: "170,140,230", memo: "200,150,110", stories: "255,140,170", help: "242,196,109", role: "230,110,170", sets: "255,120,80", pair: "255,92,122" };
  const icon = id => `<span class="ic"><svg viewBox="0 0 48 48" aria-hidden="true">${ICONS[id]}</svg></span>`;
  const gcard = id => { const g = GAMES.find(x => x.id === id); return `<button type="button" class="gcard" data-go="${id}" style="--t:${TINT[id]};--pic:${esc(ART[g.art])}">${icon(id)}<b>${esc(T("g_" + id))}</b><span>${esc(T("gd_" + id))}</span></button>`; };
  const banner = (id, top, title, desc, art) => `<button type="button" class="banner" data-go="${id}" style="--t:${TINT[id]};--pic:${esc(ART[art])}"><small>${top}</small><b>${esc(title)}</b><span>${esc(desc)}</span></button>`;
  const helpRow = () => `<button class="helpcard" data-go="help"><span class="hi" aria-hidden="true">🤝</span><span class="ht"><b>${esc(T("hCard"))}</b><small>${esc(T("hCardT"))}</small></span><span class="ha" aria-hidden="true">›</span></button>`;
  function paintTabs() {
    const t = ["today", "games", "guides", "us"].includes(S.tab) ? S.tab : "today";
    for (const k of ["today", "games", "guides", "us"]) $("tab-" + k).hidden = k !== t;
    for (const b of $("tabbar").children) b.setAttribute("aria-current", b.dataset.tab === t ? "page" : "false");
  }
  const tile = id => `<button type="button" class="tile" data-go="${id}" style="--t:${TINT[id]}">${icon(id)}<b>${esc(T(id === "limits" ? "limitsBtn" : "g_" + id))}</b><span>${esc(T("gd_" + id))}</span></button>`;
  function daySeed() { let h = 7; for (const ch of dayKey()) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }
  // ===== Admin e'lonlari ("Bugun" sahifasida; yopilgani qayta chiqmaydi) =====
  function annRender() {
    const el = $("ann"), R = window.REMOTE; if (!el || !R) return;
    const dis = load("anndis", []), a = R.ann.find(x => !dis.includes(x.id));
    el.hidden = !a; if (!a) { el.innerHTML = ""; return; }
    const t = S.lang === "ru" ? a.ru : S.lang === "uz-cyrl" ? window.toCyr(a.uz) : a.uz;
    el.innerHTML = `<span class="ai" aria-hidden="true">📢</span><p>${esc(t)}</p><button type="button" class="ax" aria-label="${esc(T("close"))}">✕</button>`;
    el.querySelector(".ax").onclick = () => { store("anndis", dis.concat(a.id).slice(-30)); annRender(); };
  }
  // ===== Fonga o'tganda ekranni yashirish (ochiq ilovalar ro'yxatida matn ko'rinmasin) =====
  function privOff() { if (S.hide !== "1") document.documentElement.classList.remove("priv"); }
  function privInit() {
    const on = () => { if (S.hide === "1") document.documentElement.classList.add("priv"); };
    const off = () => setTimeout(() => document.documentElement.classList.remove("priv"), 80);
    // blur — faqat o'rnatilgan ilovada (brauzer oynasida boshqa joy bosilganda yopilib qolmasin)
    const app = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
    if (app) window.addEventListener("blur", on);
    window.addEventListener("pagehide", on);
    document.addEventListener("visibilitychange", () => (document.hidden ? on() : off()));
    window.addEventListener("focus", off); window.addEventListener("pageshow", off);
  }
  // ===== Tun bahosi: o'yin kechasidan keyin 1–5 yurak va «nima yoqdi» belgilari =====
  // RATES[kun] = { j: {v,t} } — bitta telefonda birga; { 1: {v,t}, 2: {v,t} } — ikki telefonda har kim o'zi
  let RATES = load("rates", {}), RV = { v: 0, t: [] };
  const RTAGS = ["mas", "role", "card", "talk", "bath", "hot", "laugh", "hug"];
  const rtE = { mas: "💆", role: "🎭", card: "🃏", talk: "💬", bath: "🫧", hot: "🔥", laugh: "😂", hug: "🤗" };
  const rtDay = d => d.replace(/-/g, "");
  const rtDays = () => { const t = dayKey(), y = new Date(Date.now() - 6 * 36e5 - 864e5); return [t, y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0")]; };
  const rtMine = r => r && (r.j || r[ME()]);
  // Ikki telefondan kelgan baholarni birlashtirish (serverda shifrlangan)
  function rateSync() {
    if (!shLive()) return;
    let ch = false;
    for (const x of (PS().items || {}).rate || []) {
      if (!/^\d{4}-\d\d-\d\d$/.test(x.d) || ![1, 2].includes(x.w) || !(x.v >= 1 && x.v <= 5)) continue;
      const r = RATES[x.d] || (RATES[x.d] = {});
      if (!r[x.w] || r[x.w].v !== x.v) { r[x.w] = { v: x.v, t: (x.t || []).filter(k => RTAGS.includes(k)) }; ch = true; }
    }
    if (ch) { store("rates", RATES); if (!$("home").hidden) rateRender(); }
  }
  // Bahoni ochish mumkinmi: bitta telefonda darhol; ikki telefonda ikkalasi ham berganda
  const rtOpen = r => !!(r && (r.j || (r[1] && r[2])));
  const rtVal = r => r.j ? r.j.v : (r[1].v + r[2].v) / 2;
  function rateStats() {
    const ds = Object.keys(RATES).filter(d => rtOpen(RATES[d]));
    if (!ds.length) return null;
    const avg = ds.reduce((n, d) => n + rtVal(RATES[d]), 0) / ds.length, cnt = {};
    for (const d of ds) { const r = RATES[d]; for (const o of [r.j, r[1], r[2]]) if (o) for (const k of o.t || []) cnt[k] = (cnt[k] || 0) + 1; }
    const top = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
    return { n: ds.length, avg, top, best: ds.filter(d => rtVal(RATES[d]) >= 4.5).length };
  }
  const hearts = (v, act) => `<div class="rhearts" role="group" aria-label="${esc(T("rtHearts"))}">${[1, 2, 3, 4, 5].map(i => act
    ? `<button type="button" data-rv="${i}" aria-pressed="${i <= v}" aria-label="${i}">${i <= v ? "❤️" : "🤍"}</button>`
    : `<i>${i <= Math.round(v) ? "❤️" : "🤍"}</i>`).join("")}</div>`;
  function rateRender() {
    const el = $("rate"); if (!el) return;
    const two = shLive(), skip = load("rskip", "");
    // Baholanmagan eng yaqin kecha (bugun yoki kecha)
    const d = rtDays().find(x => NIGHTS.has(x) && !rtMine(RATES[x]) && skip !== x);
    if (d) {
      const q = T(d === dayKey() ? "rtQToday" : "rtQYest");
      el.hidden = false; el.dataset.d = d;
      el.innerHTML = `<div class="rq"><b>🌙 ${esc(q)}</b><small>${esc(T(two ? "rtSelf" : "rtBoth"))}</small></div>${hearts(RV.v, 1)}
        ${RV.v ? `<p class="rlbl">${esc(T("rtLiked"))}</p><div class="rtags">${RTAGS.map(k => `<button type="button" data-rt="${k}" aria-pressed="${RV.t.includes(k)}">${rtE[k]} ${esc(T("rtg_" + k))}</button>`).join("")}</div>
        <div class="rbt"><button type="button" class="go" data-ra="save">${esc(T("rtSave"))}</button></div>` : `<button type="button" class="rlater" data-ra="later">${esc(T("rtLater"))}</button>`}`;
      return;
    }
    // Ikki telefonda: sherik bahosini kutish
    const w = rtDays().find(x => { const r = RATES[x]; return r && r[ME()] && !rtOpen(r); });
    if (w) { el.hidden = false; el.dataset.d = ""; el.innerHTML = `<div class="rq"><b>🌙 ${esc(T("rtWaitH"))}</b><small>${esc(T("rtWait").replace("{b}", partner()))}</small></div>`; return; }
    // Yangi ochilgan natija (bugun yoki kecha)
    const o = rtDays().find(x => rtOpen(RATES[x]) && load("rseen", "") !== x);
    if (o) {
      const r = RATES[o], both = !r.j;
      el.hidden = false; el.dataset.d = o;
      el.innerHTML = `<div class="rq"><b>🌙 ${esc(T("rtRes"))}</b>${hearts(rtVal(r))}</div>
        ${both ? `<p class="rboth">${esc(nm(1))}: ${"❤️".repeat(r[1].v)} · ${esc(nm(2))}: ${"❤️".repeat(r[2].v)}</p>` : ""}
        <p class="rmsg">${esc(T(rtVal(r) >= 4.5 ? "rtR5" : rtVal(r) >= 3 ? "rtR3" : "rtR1"))}</p><button type="button" class="rlater" data-ra="seen">${esc(T("rtOk"))}</button>`;
      return;
    }
    el.hidden = true; el.innerHTML = "";
  }
  function rateInit() {
    $("rate").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      const d = $("rate").dataset.d;
      if (b.dataset.rv) { RV.v = +b.dataset.rv; }
      else if (b.dataset.rt) { const k = b.dataset.rt; RV.t = RV.t.includes(k) ? RV.t.filter(x => x !== k) : RV.t.concat(k); }
      else if (b.dataset.ra === "later") { store("rskip", d); }
      else if (b.dataset.ra === "seen") { store("rseen", d); }
      else if (b.dataset.ra === "save" && d && RV.v) {
        const o = { v: RV.v, t: RV.t.slice() }, r = RATES[d] || (RATES[d] = {});
        if (shLive()) { r[ME()] = o; rpPut("rate", { id: rtDay(d) + "w" + ME(), d, w: ME(), v: o.v, t: o.t }); }
        else r.j = o;
        // Eski baholar: faqat oxirgi 120 kun saqlanadi
        const ks = Object.keys(RATES).sort(); while (ks.length > 120) delete RATES[ks.shift()];
        store("rates", RATES); RV = { v: 0, t: [] }; toast("rtThanks"); paintNights();
      }
      rateRender();
    });
  }
  function renderHome() {
    $("gamename").textContent = T("g_" + S.mode);
    // Davom etish
    const last = S.last && GAMES.find(g => g.id === S.last);
    $("cont").hidden = !last;
    if (last) {
      let t = T("g_" + last.id);
      if (last.type === "guide" && GS.mode === last.id && GS.i >= 0 && !GS.done) t += ` · ${GS.i + 1}/${gOf(last.id, GS.prog).steps.length} ${T("step")}`;
      $("contname").textContent = t;
    }
    // Bugungi takliflar (har kuni soat 6:00 da yangilanadi)
    const h = daySeed(), games = HOME.games, guides = HOME.guides;
    // Bugungi kecha (Romantik kayfiyatda — yumshoqroq kechalar)
    // «Bugun nima qilamiz?» — kayfiyatga mos kecha; «Boshqa taklif» navbatdagisini ko'rsatadi
    if (!S.vibe) S.vibe = S.mood === "soft" ? "soft" : "hot";
    const VIBE = { soft: ["romantic", "slow", "massage"], mid: ["blind", "rolenight", "bath", "blind2"], hot: ["hot", "blind2", "rolenight", "quick"] };
    const nsets = VIBE[S.vibe].map(id => window.SETS.find(x => x.id === id)).filter(Boolean);
    const ns = nsets[(h + (S.vofs || 0)) % nsets.length];
    const qs = D.filter(c => c.s === "qa" && allowed(c)), q = qs[h % Math.max(1, qs.length)];
    const g1 = games[h % games.length], g2 = guides[(h >> 3) % guides.length];
    const items = [
      `<button type="button" class="tcard hero" data-set="${ns.id}" style="--pic:${esc(ART[SETART[ns.id]])}"><small>${esc(T("tdNight"))}</small><b>${ns.e} ${esc(tr(ns.uz[0], ns.ru[0]))}</b><span>${esc(tr(ns.uz[1], ns.ru[1]))} · ${esc(T("stTotal").replace("{n}", setMins(ns, S.setlen === "s")))}</span><em>${esc(T("tdGo"))}</em></button>`,
      `<button type="button" class="tcard" data-go="${g1}" style="--pic:${esc(ART[GAMES.find(g => g.id === g1).art])}"><small>${esc(T("tdGame"))}</small><b>${esc(T("g_" + g1))}</b><span>${esc(T("gd_" + g1))}</span></button>`,
      `<button type="button" class="tcard" data-go="${g2}" style="--pic:${esc(ART[GAMES.find(g => g.id === g2).art])}"><small>${esc(T("tdGuide"))}</small><b>${esc(T("g_" + g2))}</b><span>${esc(T("gd_" + g2))}</span></button>`
    ];
    if (q) items.push(`<button type="button" class="tcard q" data-go="qa" style="--pic:${esc(ART.lips)}"><small>${esc(T("tdQ"))}</small><b>${esc(fill(q, [1, 2]))}</b><span>${esc(T("g_qa"))} ›</span></button>`);
    const sl = $("today").scrollLeft;
    $("today").innerHTML = items.join("");
    $("today").scrollLeft = sl;
    $("dots").innerHTML = items.map(() => "<i></i>").join("");
    paintDots();
    // O'yinlar va Biz bo'limlari
    $("tab-games").innerHTML = banner("sets", window.SETS.map(x => x.e).filter((e, i, a) => a.indexOf(e) === i).join(" "), T("gNights"), T("gd_sets"), "act")
      + `<div class="grid2">${HOME.games.map(gcard).join("")}</div>`;
    $("tab-guides").innerHTML = `<div class="lbl">${esc(T("gPractical"))}</div><div class="grid2">${HOME.guides.map(gcard).join("")}</div>`
      + `<div class="lbl">📖 ${esc(T("g_read"))}</div><div class="arl">${window.ARTICLES.filter(a => !READ.has(a.id)).concat(window.ARTICLES.filter(a => READ.has(a.id))).slice(0, 3).map(arRow).join("")}<button type="button" class="arow all" data-go="read"><i>📚</i><span><b>${esc(T("arAll"))}</b><small>${esc(T("arAllD").replace("{n}", window.ARTICLES.length))}</small></span><em>›</em></button></div><p class="arnote">${esc(T("arNote"))}</p>${helpRow()}`;
    $("tab-us").innerHTML = banner("stories", "📖", T("g_stories"), T("gd_stories"), "lips") + pairRow()
      + `<div class="grid2">${HOME.us.map(gcard).join("")}</div>${helpRow()}`;
    if (window.BE) window.BE.unread().then(n => { const t = document.querySelector('.banner[data-go="stories"]'); if (t) t.classList.toggle("dot", n > 0); svUnread = n; usDot(); });
    paintTabs();
    // Eng yaqin muhim sana (60 kun ichida)
    const nd = DATES.map(x => ({ x, n: nextDate(x.d) })).filter(o => o.n.days <= 60).sort((a, b) => a.n.days - b.n.days)[0];
    $("nextdate").textContent = nd ? (nd.n.days ? T("dtHome").replace("{n}", nd.n.days) : T("dtHomeToday")).replace("{name}", raw(nd.x.name)) : T("ndAdd");
    $("nextdate").classList.toggle("empty", !nd);
    // Salom, kayfiyat, shamlar
    helloPaint();
    $("vnext").onclick = () => { S.vofs = (S.vofs || 0) + 1; saveS(); renderHome(); $("today").scrollLeft = 0; };
    seg("mood", [["soft", T("moodSoft")], ["mid", T("moodMid")], ["hot", T("moodHot")]], "vibe", () => { S.mood = S.vibe === "soft" ? "soft" : "hot"; S.vofs = 0; saveS(); $("today").scrollLeft = 0; renderHome(); renderCal(); if (cur && !allowed(cur) && !cur.gen) { cur = null; renderCard(false); } });
    paintNights(); rateRender(); annRender();
    $("hprivacy").href = "privacy.html#" + S.lang;
  }
  function paintNights() {
    const days = [...Array(7)].map((_, i) => { const d = new Date(Date.now() - 6 * 36e5 - (6 - i) * 864e5); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); });
    const candle = on => `<svg class="cd${on ? " on" : ""}" viewBox="0 0 16 30" aria-hidden="true"><path class="fl" d="M8 1c3 3.5 3 6.5 0 9.5-3-3-3-6 0-9.5z"/><rect x="4.5" y="12" width="7" height="17" rx="1.5"/></svg>`;
    const st = rateStats();
    $("nights").innerHTML = `<div class="cds">${days.map(d => candle(NIGHTS.has(d))).join("")}</div><div class="nt"><span>${esc(T("nightsShort").replace("{n}", NIGHTS.size))}</span>${st ? `<small>❤️ ${st.avg.toFixed(1).replace(".0", "")}${st.top ? " · " + rtE[st.top] + " " + esc(T("rtg_" + st.top)) : ""}</small>` : ""}</div>`;
  }
  function paintDots() {
    const el = $("today"), i = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
    [...$("dots").children].forEach((d, k) => d.classList.toggle("on", k === i));
  }
  // Chegaralar, o'z kartalarim, sevimlilar soni
  function renderLimits() {
    $("limlist").innerHTML = Object.keys(TAGS).map(k => `<button type="button" data-v="${k}" role="switch" aria-checked="${k === "cheat" ? !!S.cheatOK : !S.off.includes(k)}"><span>${esc(T("lim_" + k))} <small>· ${esc(k === "cheat" ? T("limCheatS") : T("cnt").replace("{n}", D.filter(c => (TAGOF.get(c.id) || []).includes(k)).length))}</small></span><i aria-hidden="true"></i></button>`).join("");
    $("safe").placeholder = T("safePh"); $("safe").value = S.safe || "";
    seg("newmode", [["main", T("g_main")], ["blind", T("g_blind")], ["qa", T("g_qa")]], "nm");
    $("newcard").placeholder = T("cardPh");
    $("mylist").innerHTML = MINE.length ? MINE.map(c => `<li><span><small>${esc(T("g_" + (c.s === "blind" || c.s === "qa" ? c.s : "main")))}</small>${esc(c.uz)}</span><button type="button" data-id="${c.id}" aria-label="${esc(T("del"))}">✕</button></li>`).join("") : `<li class="none">${esc(T("noMine"))}</li>`;
    $("favnote").innerHTML = T("favNote").replace("{n}", FAV.size);
    $("bannote").innerHTML = T("banNote").replace("{n}", BAN.size);
  }
  // Pastdagi qisqa xabar
  let toastT = null;
  function toast(k) {
    const el = $("toast"); el.textContent = T(k); el.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 2400);
  }
  // Barcha qat'iy matnlarni tanlangan tilga o'tkazish
  function applyLang() {
    document.documentElement.lang = S.lang === "ru" ? "ru" : S.lang === "uz-cyrl" ? "uz-Cyrl" : "uz";
    for (const el of document.querySelectorAll("[data-t]")) el.textContent = T(el.dataset.t);
    for (const el of document.querySelectorAll("[data-th]")) el.innerHTML = T(el.dataset.th);
    for (const el of document.querySelectorAll("[data-ta]")) el.setAttribute("aria-label", T(el.dataset.ta));
    $("n1").placeholder = T("defHusband"); $("n2").placeholder = T("defWife");
    $("tgo").textContent = timer ? T("timerStop") : T("timerGo");
    $("privacy").href = "privacy.html#" + S.lang;
    renderSettings(); renderTurn(); renderCard(false);
  }

  // ---- Taymer ----
  let timer = null, left = 0;
  function stopT() { clearInterval(timer); timer = null; $("tgo").textContent = T("timerGo"); $("tval").textContent = S.t; }
  function startT() {
    if (timer) return stopT();
    left = S.t; $("tgo").textContent = T("timerStop");
    timer = setInterval(() => { left--; $("tval").textContent = left; if (left <= 0) { stopT(); chime(); $("tval").textContent = "✓"; } }, 1000);
  }

  // ---- Ovoz: arfa kabi mayin kuy (yengil, telefonni band qilmaydi) ----
  let AC = null, MASTER = null, LP = null, CI = 0;
  const CHORDS = [[349.23, 440, 523.25, 659.25], [392, 493.88, 587.33, 739.99], [329.63, 415.3, 493.88, 622.25], [293.66, 369.99, 440, 554.37]];
  function unlockAudio() {
    if (S.snd !== "1") return;
    try {
      if (navigator.audioSession) navigator.audioSession.type = "ambient"; // boshqa ilova musiqasini to'xtatmaydi
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === "suspended") AC.resume();
    } catch (e) {}
  }
  function chain() {
    if (MASTER) return;
    MASTER = AC.createGain(); MASTER.gain.value = 0.3; MASTER.connect(AC.destination);
    LP = AC.createBiquadFilter(); LP.type = "lowpass"; LP.frequency.value = 2600; LP.connect(MASTER);
    const dl = AC.createDelay(1), fb = AC.createGain(), wet = AC.createGain();
    dl.delayTime.value = 0.23; fb.gain.value = 0.35; wet.gain.value = 0.35;
    LP.connect(dl); dl.connect(fb).connect(dl); dl.connect(wet).connect(MASTER);
  }
  // Taymer qo'ng'irog'i: "Ovoz" sozlamasidan qat'i nazar chaladi (taymerni o'zingiz yoqqansiz)
  function audioOn() {
    try {
      if (navigator.audioSession) navigator.audioSession.type = "ambient";
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === "suspended") AC.resume();
    } catch (e) {}
  }
  function bell() {
    if (!AC) return;
    try {
      if (AC.state === "suspended") AC.resume();
      const t0 = AC.currentTime + 0.05;
      [0, 1.1, 2.2].forEach(d => [880, 1318.5].forEach((f, j) => {
        const st = t0 + d + j * 0.12, o = AC.createOscillator(), g = AC.createGain();
        o.type = "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0, st); g.gain.linearRampToValueAtTime(0.4, st + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, st + 1.0);
        o.connect(g); g.connect(AC.destination); o.start(st); o.stop(st + 1.05);
        o.onended = () => { o.disconnect(); g.disconnect(); };
      }));
    } catch (e) {}
    try { navigator.vibrate && navigator.vibrate([300, 150, 300, 150, 300]); } catch (e) {}
  }
  function chime() {
    if (S.snd !== "1" || !AC) return;
    try {
      chain();
      const t = AC.currentTime + 0.03, ch = CHORDS[CI++ % CHORDS.length];
      ch.forEach((f, j) => {
        const st = t + j * 0.11;
        for (const [type, mul, v] of [["sine", 1, 0.3], ["triangle", 1, 0.07], ["sine", 2, 0.035]]) {
          const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f * mul;
          g.gain.setValueAtTime(0, st); g.gain.linearRampToValueAtTime(v, st + 0.025); g.gain.exponentialRampToValueAtTime(0.0001, st + 2.2);
          o.connect(g); g.connect(LP); o.start(st); o.stop(st + 2.3);
          o.onended = () => { o.disconnect(); g.disconnect(); };
        }
      });
    } catch (e) {}
  }

  // ---- Fon musiqasi: telefon o'zi yaratadi (yozib olingan qo'shiq yo'q) ----
  const MUS = ["off", "rain", "sea", "fire", "pad"];
  let mNode = null, mStop = [];
  function getAC() {
    try {
      if (navigator.audioSession) navigator.audioSession.type = "ambient"; // boshqa ilova musiqasini to'xtatmaydi
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === "suspended") AC.resume();
      return AC;
    } catch (e) { return null; }
  }
  function noise(sec, brown) {
    const n = AC.sampleRate * sec, b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w; }
    const s = AC.createBufferSource(); s.buffer = b; s.loop = true; return s;
  }
  const filt = (type, f, q) => { const x = AC.createBiquadFilter(); x.type = type; x.frequency.value = f; if (q) x.Q.value = q; return x; };
  function stopMusic() {
    if (!mNode) return;
    const g = mNode, list = mStop; mNode = null; mStop = [];
    try { g.gain.setTargetAtTime(0, AC.currentTime, 0.4); } catch (e) {}
    setTimeout(() => { for (const f of list) try { f(); } catch (e) {} try { g.disconnect(); } catch (e) {} }, 1800);
  }
  function startMusic() {
    stopMusic();
    if (S.mus === "off" || !getAC()) return;
    const out = AC.createGain(); out.gain.value = 0; out.connect(AC.destination);
    out.gain.setTargetAtTime(S.vol / 100 * 0.6, AC.currentTime + 0.05, 0.8);
    mNode = out;
    const run = (src, ...chain) => { let n = src; for (const c of chain) { n.connect(c); n = c; } n.connect(out); src.start(); mStop.push(() => src.stop()); };
    if (S.mus === "rain") {
      const g1 = AC.createGain(); g1.gain.value = 0.35; run(noise(4), filt("highpass", 700), filt("lowpass", 7000), g1);
      const g2 = AC.createGain(); g2.gain.value = 0.5; run(noise(6, 1), filt("lowpass", 400), g2);
    } else if (S.mus === "sea") {
      const g = AC.createGain(); g.gain.value = 0.45;
      const lfo = AC.createOscillator(), depth = AC.createGain(); lfo.frequency.value = 0.08; depth.gain.value = 0.4;
      lfo.connect(depth).connect(g.gain); lfo.start(); mStop.push(() => lfo.stop());
      const lp = filt("lowpass", 700); const l2 = AC.createOscillator(), d2 = AC.createGain(); l2.frequency.value = 0.08; d2.gain.value = 350;
      l2.connect(d2).connect(lp.frequency); l2.start(); mStop.push(() => l2.stop());
      run(noise(8, 1), lp, g);
    } else if (S.mus === "fire") {
      const g = AC.createGain(); g.gain.value = 0.7; run(noise(6, 1), filt("lowpass", 350), g);
      const cr = AC.createGain(); cr.gain.value = 0.5; cr.connect(out);
      const buf = noise(0.05).buffer;
      const tick = setInterval(() => {
        if (Math.random() > 0.35) return;
        const s = AC.createBufferSource(), e = AC.createGain(), h = filt("bandpass", 1500 + Math.random() * 3000, 2), t = AC.currentTime;
        s.buffer = buf; e.gain.setValueAtTime(0.2 + Math.random() * 0.6, t); e.gain.exponentialRampToValueAtTime(0.001, t + 0.03 + Math.random() * 0.05);
        s.connect(h).connect(e).connect(cr); s.start(t); s.stop(t + 0.1); s.onended = () => { s.disconnect(); e.disconnect(); };
      }, 90);
      mStop.push(() => clearInterval(tick));
    } else if (S.mus === "pad") {
      const CH = [[174.61, 220, 261.63, 329.63], [196, 246.94, 293.66, 369.99], [164.81, 207.65, 246.94, 311.13], [146.83, 184.99, 220, 277.18]];
      const lp = filt("lowpass", 900); const g = AC.createGain(); g.gain.value = 0.12; lp.connect(g).connect(out);
      const os = CH[0].map((f, i) => { const o = AC.createOscillator(); o.type = i % 2 ? "triangle" : "sine"; o.frequency.value = f; o.detune.value = (i - 1.5) * 4; o.connect(lp); o.start(); mStop.push(() => o.stop()); return o; });
      let ci = 0;
      const tick = setInterval(() => { ci = (ci + 1) % CH.length; os.forEach((o, i) => o.frequency.setTargetAtTime(CH[ci][i], AC.currentTime, 1.5)); }, 9000);
      mStop.push(() => clearInterval(tick));
    }
  }
  function renderMusic() {
    seg("mlist", MUS.map(k => [k, T("m_" + k)]), "mus", startMusic);
    $("vol").value = S.vol;
    $("mus").classList.toggle("on", S.mus !== "off");
  }

  // ---- Birinchi sozlash: bu telefon egasi (ikki telefon rejimi uchun) va ismlar ----
  function setup() {
    if (S.me) return;
    const el = $("setup"); el.hidden = false;
    for (const x of el.querySelectorAll("[data-t]")) x.textContent = T(x.dataset.t);
    $("sn1").placeholder = T("defHusband"); $("sn2").placeholder = T("defWife");
    $("sn1").value = S.n1; $("sn2").value = S.n2;
    const paint = () => {
      $("me1").innerHTML = [["1", T("meHusband")], ["2", T("meWife")]].map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${S.me0 === v}">${esc(l)}</button>`).join("");
      $("setgo").disabled = !S.me0;
    };
    $("me1").onclick = e => { const b = e.target.closest("button"); if (!b) return; S.me0 = b.dataset.v; paint(); };
    $("setgo").onclick = () => {
      S.me = S.me0; delete S.me0;
      S.n1 = $("sn1").value.trim(); S.n2 = $("sn2").value.trim(); saveS();
      $("n1").value = S.n1; $("n2").value = S.n2;
      el.hidden = true; applyLang();
    };
    paint();
  }

  // ---- PIN qulf: ilovani begona ko'zdan yopadi (PIN o'zi saqlanmaydi, faqat uning izi) ----
  let LK = load("lock", null), lkOpen = false, lkHid = 0;
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
  async function lkHash(pin, salt) {
    const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]);
    return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", salt: new TextEncoder().encode(salt), iterations: 120000, hash: "SHA-256" }, k, 256));
  }
  // md: "enter" — ochish, "new" — o'rnatish, "off" — o'chirish uchun tasdiq
  function lockUI(md, then) {
    const el = $("lock"); el.hidden = false; lkOpen = true;
    let pin = "", first = null, st = md, fq = false, bad = 0, wait = 0, busy = false;
    const head = () => T(st === "again" ? "lkAgain" : st === "new" ? "lkNew" : "lkEnter");
    const paint = (err) => {
      $("lkt").textContent = head();
      $("lkd").innerHTML = [0, 1, 2, 3].map(i => `<i class="${i < pin.length ? "on" : ""}"></i>`).join("");
      $("lkd").classList.toggle("bad", !!err); $("lke").textContent = err || "";
      $("lkf").textContent = T(md === "enter" ? (fq ? "lkForgotQ" : "lkForgot") : "mmCancel");
    };
    const close = ok => { el.hidden = true; lkOpen = false; $("lkp").onclick = $("lkf").onclick = null; if (then) then(ok); };
    $("lkp").innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map(d => d === "" ? "<span></span>" : `<button type="button" data-v="${d}">${d}</button>`).join("");
    $("lkp").onclick = async e => {
      const b = e.target.closest("button"); if (!b || busy) return;
      if (Date.now() < wait) return paint(T("lkWait"));
      const v = b.dataset.v;
      if (v === "⌫") { pin = pin.slice(0, -1); return paint(); }
      if (pin.length >= 4) return;
      pin += v; paint(); if (pin.length < 4) return;
      busy = true;
      try {
        if (st === "new") { first = pin; pin = ""; st = "again"; return paint(); }
        if (st === "again") {
          if (pin !== first) { pin = ""; st = "new"; return paint(T("lkMis")); }
          const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
          LK = { s: salt, h: await lkHash(pin, salt) }; store("lock", LK); toast("lkSetT"); return close(true);
        }
        const ok = LK && await lkHash(pin, LK.s) === LK.h;
        if (!ok) { pin = ""; bad++; if (bad >= 5) { wait = Date.now() + 30000; bad = 0; } return paint(T(Date.now() < wait ? "lkWait" : "lkBad")); }
        if (md === "off") { LK = null; store("lock", null); toast("lkOffT"); }
        close(true);
      } finally { busy = false; }
    };
    $("lkf").onclick = () => {
      if (md !== "enter") return close(false);
      if (!fq) { fq = true; return paint(); }
      // Unutilgan PIN: faqat barcha ma'lumotlarni o'chirib qayta boshlash mumkin
      for (const k of Object.keys(localStorage)) if (k.startsWith(LS)) localStorage.removeItem(k);
      location.reload();
    };
    paint();
  }
  function lockGate(next) { if (LK && CRY) lockUI("enter", () => next()); else next(); }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") lkHid = Date.now();
    else if (LK && CRY && !lkOpen && lkHid && Date.now() - lkHid > 30000) lockUI("enter");
  });

  // ---- Tanishtiruv: yangi foydalanuvchiga bir marta, 3 ekran ----
  function onboard(next) {
    if (S.me || load("onb", false)) return next();
    const el = $("onb"); el.hidden = false; let i = 0;
    const SL = [["💞", "onb1T", "onb1X"], ["🛡", "onb2T", "onb2X"], ["📱", "onb3T", "onb3X"]];
    const done = () => { store("onb", true); el.hidden = true; next(); };
    const paint = () => {
      const [e, t, x] = SL[i];
      $("onbs").innerHTML = `<div class="onbsl"><i aria-hidden="true">${e}</i><h2>${esc(T(t))}</h2><p>${esc(T(x))}</p></div>`;
      $("odots").innerHTML = SL.map((_, k) => `<i${k === i ? ' class="on"' : ""}></i>`).join("");
      $("onext").textContent = T(i < SL.length - 1 ? "gNext" : "onbGo");
      $("oskip").textContent = T("onbSkip"); $("oskip").style.visibility = i < SL.length - 1 ? "" : "hidden";
    };
    const go = d => { const n = i + d; if (n >= SL.length) return done(); if (n < 0) return; i = n; paint(); };
    $("onext").onclick = () => go(1); $("oskip").onclick = done;
    let y0 = null;
    el.addEventListener("touchstart", e => { y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener("touchend", e => { if (y0 == null) return; const dy = e.changedTouches[0].clientY - y0; y0 = null; if (Math.abs(dy) > 50) go(dy < 0 ? 1 : -1); }, { passive: true });
    paint();
  }

  // ---- 18+ oynasi va ochilish ekrani ----
  function gate(next) {
    if (load("adult", false)) return next();
    const g = $("gate"); g.hidden = false;
    const LANGS = [["uz", "O'zbek"], ["uz-cyrl", "Ўзбек"], ["ru", "Русский"]];
    const paint = () => {
      for (const el of g.querySelectorAll("[data-t]")) el.textContent = T(el.dataset.t);
      $("gprivacy").href = "privacy.html#" + S.lang;
      $("glang").innerHTML = LANGS.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${S.lang === v}">${l}</button>`).join("");
    };
    $("glang").onclick = e => { const b = e.target.closest("button"); if (!b) return; S.lang = b.dataset.v; saveS(); paint(); applyLang(); };
    $("gyes").onclick = () => { store("adult", true); g.hidden = true; applyLang(); next(); };
    $("gno").onclick = () => { $("gtxt").textContent = T("gateBye"); $("gyes").hidden = $("gno").hidden = true; };
    paint();
  }

  // ---- Ishga tushirish ----
  function start() {
    $("n1").value = S.n1; $("n2").value = S.n2;
    $("tval").textContent = S.t;
    $("timer").hidden = S.tmr !== "1";
    if (!GAMES.some(g => g.id === S.mode)) S.mode = "main";
    S.mus = "off"; // musiqa faqat bosilganda boshlanadi (telefon talab qiladi)
    S.nm = S.nm || "main";
    applyLang();
    $("draw").onclick = draw; $("skip").onclick = skip; $("tgo").onclick = startT;
    swipeInit();
    $("tplus").onclick = () => { S.t = Math.min(600, S.t + 15); saveS(); if (!timer) $("tval").textContent = S.t; };
    $("tminus").onclick = () => { S.t = Math.max(15, S.t - 15); saveS(); if (!timer) $("tval").textContent = S.t; };
    for (const k of ["n1", "n2"]) $(k).addEventListener("input", () => { S[k] = $(k).value; saveS(); renderTurn(); renderSettings(); if (cur) renderCard(false); });
    // Oynalar: bir vaqtda faqat bittasi ochiq
    const SHEETS = ["sheet", "limits", "music"];
    const open = id => {
      for (const s of SHEETS) $(s).hidden = s !== id;
      $("gear").setAttribute("aria-expanded", id === "sheet");
      $("mus").setAttribute("aria-expanded", id === "music");
      if (id === "sheet") { renderSettings(); $("namesbox").hidden = true; $("uedit").setAttribute("aria-expanded", false); $("sheet").scrollTop = 0; }
      if (id === "limits") renderLimits();
    };
    $("gear").onclick = () => open($("sheet").hidden ? "sheet" : null);
    // Bosh ekran va o'yinga kirish
    const showHome = v => {
      $("home").hidden = !v; open(null);
      if (v) { if (game().type === "guide") guideLeave(); memoLock(); stTimerStop(); stopT(); rsClear(); RC = null; TQ = null; rsQ = false; renderHome(); }
      else if (S.mode === "role") rsArm();
    };
    const enter = id => {
      const changed = S.mode !== id;
      S.mode = S.last = id; saveS();
      if (changed) { cur = null; }
      if (game().type === "guide") guideEnter();
      renderSettings(); renderTurn(); renderCard(false);
      showHome(false);
      if (changed && S.mode === "blind") open("sheet");
    };
    $("gamebtn").onclick = () => showHome(true);
    let limHome = false;
    $("home").onclick = e => {
      const tb = e.target.closest("[data-tab]");
      if (tb) { S.tab = tb.dataset.tab; saveS(); paintTabs(); $("home").scrollTop = 0; return; }
      const hs = e.target.closest("[data-set]");
      if (hs) {
        const st = window.SETS.find(x => x.id === hs.dataset.set);
        if (!(ST && ST.id === st.id && ST.i < ST.q.length)) { stTimerStop(); ST = null; stWho = null; if (st.blind === 1) stWho = st.id; else { setStart(st.id, 0); markNight(); } }
        enter("sets"); return;
      }
      const ar = e.target.closest("[data-art]");
      if (ar) { AV.cur = ar.dataset.art; AV.pg = 0; enter("read"); return; }
      const b = e.target.closest("[data-go]"); if (!b) return;
      if (b.dataset.go === "limits") { limHome = true; open("limits"); return; }
      if (b.dataset.go === "stories") Object.assign(SV, { view: "list", pub: null });
      if (b.dataset.go === "coupons") cpSeen();
      if (b.dataset.go === "memo") mmSeen();
      enter(b.dataset.go);
    };
    $("cont").onclick = () => { if (S.last === "coupons") cpSeen(); if (S.last === "memo") mmSeen(); enter(S.last); };
    $("today").addEventListener("scroll", paintDots, { passive: true });
    $("hgear").onclick = () => open("sheet");
    $("hmus").onclick = () => open("music");
    $("done").onclick = () => open(null);
    $("openlim").onclick = () => open("limits");
    $("opensafe").onclick = () => { open("limits"); limHome = false; setTimeout(() => $("safe").focus(), 50); };
    $("openmine").onclick = () => { open("limits"); limHome = false; setTimeout(() => $("newcard").scrollIntoView({ block: "center" }), 50); };
    $("uedit").onclick = () => { const b = $("namesbox"), o = b.hidden; b.hidden = !o; $("uedit").setAttribute("aria-expanded", o); if (o) $("n1").focus(); };
    $("mus").onclick = () => open($("music").hidden ? "music" : null);
    $("musdone").onclick = () => open(null);
    $("vol").oninput = () => { S.vol = +$("vol").value; saveS(); if (mNode) mNode.gain.setTargetAtTime(S.vol / 100 * 0.6, AC.currentTime, 0.1); };
    $("limdone").onclick = () => { open(limHome ? null : "sheet"); limHome = false; renderCal(); };
    $("openlim").addEventListener("click", () => { limHome = false; });
    $("card").addEventListener("input", e => { if (S.mode === "stories" && SV.view === "write" && e.target.closest(".sform")) storiesSaveDraft(); });
    $("openlock").hidden = !CRY;
    $("openlock").onclick = () => lockUI(LK ? "off" : "new", () => renderSettings());
    $("opencontact").onclick = async () => { open(null); let tid; try { tid = await window.BE.contact(); } catch (e) { return toast("netErr"); } Object.assign(SV, { view: "thread", tid, msgs: null, back: "list" }); enter("stories"); };
    $("card").addEventListener("click", e => {
      const a = e.target.closest("[data-ans]"); if (a && MS.st === "q") return matchAnswer(a.dataset.ans);
      const cg = e.target.closest("[data-go]"); if (cg) return enter(cg.dataset.go);
      const ca = e.target.closest("[data-art]"); if (ca && S.mode === "read") { AV.cur = ca.dataset.art; AV.pg = 0; return lifeRe(); }
      const la = e.target.closest("[data-act]"); if (la && game().type === "life") return lifeAct(la);
      const uf = e.target.closest("[data-unfav]"); if (uf) { FAV.delete(uf.dataset.unfav); store("favs", [...FAV]); return renderCard(false); }
      const gp = e.target.closest("[data-gp]"); if (gp && game().type === "guide") { S.gp = Object.assign({}, S.gp, { [S.mode]: gp.dataset.gp }); saveS(); return renderCard(false); }
      if (la && la.dataset.act === "gpg" && game().type === "guide") { gPg = +la.dataset.v; return pagerGo($("card"), gPg); }
      if (e.target.closest("#mapply")) {
        const r = matchResult(); S.off = [...new Set(S.off.concat(r.noTags))]; saveS();
        toast("mApplied"); renderCard(false); renderCal();
      }
    });
    $("safe").addEventListener("input", () => { S.safe = $("safe").value; saveS(); renderTurn(); });
    // Chegaralar
    $("limlist").onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      const k = b.dataset.v;
      if (k === "cheat") { if (!S.cheatOK) return toast("limCheatHow"); S.cheatOK = false; saveS(); if (paired() && rtMe()) rtPush(rtMe()); renderLimits(); return toast("rsCClosed"); }
      S.off = S.off.includes(k) ? S.off.filter(x => x !== k) : S.off.concat(k); saveS();
      renderLimits(); renderCal();
    };
    // O'z kartam
    $("addcard").onclick = () => {
      const v = $("newcard").value.replace(/\s+/g, " ").trim(); if (!v) return;
      MINE.push({ id: "u" + Date.now().toString(36), s: S.nm === "blind" || S.nm === "qa" ? S.nm : "rom", l: 3, u: 1, uz: v, ru: v });
      store("custom", MINE); $("newcard").value = ""; renderLimits(); renderCal();
    };
    $("mylist").onclick = e => {
      const b = e.target.closest("button[data-id]"); if (!b) return;
      MINE = MINE.filter(c => c.id !== b.dataset.id); store("custom", MINE);
      if (cur && cur.id === b.dataset.id) { cur = null; renderCard(false); }
      renderLimits(); renderCal();
    };
    // Sevimlilar va "Bizga emas"
    $("fav").onclick = () => {
      if (!cur) return;
      if (FAV.has(cur.id)) { FAV.delete(cur.id); toast("favOff"); } else { FAV.add(cur.id); toast("favOn"); }
      store("favs", [...FAV]); $("fav").setAttribute("aria-pressed", FAV.has(cur.id));
    };
    let banArm = 0, banT = null;
    $("ban").onclick = () => {
      if (!cur) return;
      if (!banArm) { banArm = 1; $("ban").classList.add("armed"); toast("banSure"); clearTimeout(banT); banT = setTimeout(() => { banArm = 0; $("ban").classList.remove("armed"); }, 3000); return; }
      banArm = 0; clearTimeout(banT); $("ban").classList.remove("armed");
      BAN.add(cur.id); FAV.delete(cur.id); store("blocked", [...BAN]); store("favs", [...FAV]);
      toast("banDone"); draw();
    };
    const twoTap = (id, fn) => { let a = 0; $(id).onclick = () => {
      if (!a) { a = 1; $(id).textContent = T("calSure"); setTimeout(() => { a = 0; $(id).textContent = T("reset"); }, 3000); return; }
      a = 0; fn(); $(id).textContent = T("calDone"); renderLimits(); renderCal(); if (cur) renderCard(false);
    }; };
    twoTap("favclr", () => { FAV = new Set(); store("favs", []); });
    twoTap("banclr", () => { BAN = new Set(); store("blocked", []); });
    let arm = 0;
    $("calclr").onclick = () => {
      if (!arm) { arm = 1; $("calclr").textContent = T("calSure"); setTimeout(() => { arm = 0; $("calclr").textContent = T("calClr2"); }, 3000); return; }
      arm = 0; CAL = {}; store(CALK, CAL); $("calclr").textContent = T("calDone"); renderCal();
    };
    // Ochilish ekranini yopish
    const sp = $("splash");
    setTimeout(() => { sp.classList.add("out"); setTimeout(() => sp.remove(), 500); lockGate(() => gate(() => onboard(setup))); }, 700);
    pairHook(); rateInit(); privInit();
    if (window.REMOTE) {
      window.REMOTE.onUpdate = () => { if (!$("home").hidden) annRender(); };
      setTimeout(() => window.REMOTE.sync(), 1500);
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") window.REMOTE.sync(); });
    }
  }

  // Internetsiz ishlash (faqat https yoki localhost sahifada)
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").then(r => r.update()).catch(() => {}));
    // Yangi versiya o'rnatilsa — sahifani bir marta avtomatik yangilaymiz
    const hadCtl = !!navigator.serviceWorker.controller; let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadCtl && !reloaded) { reloaded = true; location.reload(); } });
  }
  start();
})();
