// Ikkimiz — asosiy mantiq
(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const D = window.CARDS, ART = window.ART, I18N = window.I18N;
  const BG = { rom: "act", mas: "cmd", blind: "pose", ice: "cmd", boss: "lips", talk: "act", strip: "act", wall: "cmd", oral: "lips", pose: "pose" };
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
  const S = Object.assign({ lang: detectLang(), mode: "main", who: "turn", bl: "2", ord: "0", tmr: "0", snd: "1", t: 60, n1: "", n2: "", off: [] }, load("settings", {}));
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
    { id: "main", art: "act" },
    { id: "blind", art: "pose" }
  ];

  // ---- Chegaralar: karta mavzulari (bo'lim va matndan aniqlanadi) ----
  const TAGS = {
    oral: c => c.s === "oral" || /og.iz bilan (chuqur )?erkalash|oral erkala|lablar bilan erkalaydi/i.test(c.uz),
    tongue: c => /(^|\s)til\s/i.test(c.uz),
    tie: c => /qo.llarini [^.]*bog.la/i.test(c.uz),
    ice: c => c.s === "ice" || /(^|\s)muz/i.test(c.uz),
    strip: c => c.s === "strip" || /echin/i.test(c.uz),
    dom: c => c.s === "boss" || /bo.ysun|izmingga|ixtiyoringizda|taslim/i.test(c.uz),
    stand: c => c.s === "wall" || /tik turgan|tik turib|ko.tarib/i.test(c.uz),
    self: c => /o.zini [^.]*erkalaydi/i.test(c.uz)
  };
  const TAGOF = new Map();
  for (const c of D) TAGOF.set(c.id, Object.keys(TAGS).filter(k => !c.u && TAGS[k](c)));

  // ---- Sevimlilar, "Bizga emas", o'z kartalarim ----
  let FAV = new Set(load("favs", [])), BAN = new Set(load("blocked", [])), MINE = load("custom", []) || [];
  const allCards = () => D.concat(MINE);
  const allowed = c => !BAN.has(c.id) && !(TAGOF.get(c.id) || []).some(t => S.off.includes(t));

  const inMode = c => (S.mode === "blind") === (c.s === "blind") && (!c.g || c.g === (S.bl === "1" ? "w" : "m"));

  // ---- Qizg'inlik (yumshoqdan qizg'inga tartibi uchun) ----
  const HOT = /og['‘’]iz|oral|\btil|nozik|ichki son|sonlar|pastga|pastroq|dadil|qattiq|oxirigacha|echin|cho'qqi|taslim|bo'ysun|izmingga|kuchli/gi;
  const heat = c => c.l * 10 + Math.min(4, (c.uz.match(HOT) || []).length) * 2;

  // ---- Karta tortish ----
  function draw() {
    unlockAudio();
    let pool = allCards().filter(c => inMode(c) && allowed(c));
    if (!pool.length) { cur = null; renderCard(false, true); return; }
    const seen = new Set(CAL[dayKey()] || []);
    const fresh = pool.filter(c => !seen.has(c.id)); if (fresh.length) pool = fresh;
    if (S.ord === "1") { const m = Math.min(...pool.map(heat)); pool = pool.filter(c => heat(c) <= m + 1); }
    const L = lastSeen(), ls = c => L[c.id] || "", minL = pool.map(ls).sort()[0];
    pool = pool.filter(c => ls(c) === minL || FAV.has(c.id)); // sevimlilar navbat kutmaydi
    const bag = []; for (const c of pool) { bag.push(c); if (FAV.has(c.id)) bag.push(c); } // sevimlilar 2 baravar ko'p
    let c; do { c = bag[Math.floor(Math.random() * bag.length)]; } while (pool.length > 1 && c === cur);
    curPeople = people(); cur = c; calRecord(c);
    renderCard(true); renderCal();
    setTimeout(chime, 0);
    turn ^= 1; renderTurn(); stopT();
  }
  function skip() { if (!cur) return draw(); turn ^= 1; draw(); }

  // ---- Chizish ----
  function renderCard(anim, empty) {
    const el = $("card");
    $("fav").style.visibility = $("ban").style.visibility = cur ? "" : "hidden";
    $("fav").setAttribute("aria-pressed", !!(cur && FAV.has(cur.id)));
    if (!cur) {
      el.style.setProperty("--pic", S.mode === "blind" ? ART.pose : ART.act);
      el.innerHTML = `<p>${esc(T(empty ? "emptyPool" : S.mode === "blind" ? "startBlind" : "startMain"))}</p>`;
    } else {
      el.style.setProperty("--pic", ART[BG[cur.s]] || ART.act);
      el.innerHTML = `<p>${esc(fill(cur, curPeople))}</p>`;
    }
    el.classList.remove("flip");
    if (anim) { void el.offsetWidth; el.classList.add("flip"); }
  }
  function renderTurn() {
    const [a, b] = people();
    const k = S.mode === "blind" ? "blindTurn" : S.who === "turn" ? "turn" : "fixed";
    $("turn").innerHTML = T(k).replace("{a}", esc(nm(a))).replace("{b}", esc(nm(b)));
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
    seg("who", [["turn", T("byTurn")], ["1", nm(1)], ["2", nm(2)]], "who", () => { renderTurn(); });
    seg("bl", [["1", nm(1)], ["2", nm(2)]], "bl", () => { renderTurn(); renderCal(); if (cur && cur.s === "blind") { curPeople = people(); renderCard(false); } });
    seg("ord", [["0", T("random")], ["1", T("softToHot")]], "ord");
    seg("tmr", [["1", T("on")], ["0", T("off")]], "tmr", () => { $("timer").hidden = S.tmr !== "1"; if (S.tmr !== "1") stopT(); });
    seg("snd", [["1", T("on")], ["0", T("off")]], "snd");
    $("whobox").hidden = S.mode === "blind";
    $("blindbox").hidden = S.mode !== "blind";
    $("sub").textContent = T(S.mode === "blind" ? "subBlind" : "subMain");
    renderCal(); renderGames(); renderLimits();
  }
  // O'yinlar menyusi
  function renderGames() {
    $("gamename").textContent = T("g_" + S.mode);
    $("gamelist").innerHTML = GAMES.map(g => `<button type="button" class="game" data-v="${g.id}" aria-pressed="${S.mode === g.id}" style="--pic:${ART[g.art]}"><b>${esc(T("g_" + g.id))}</b><span>${esc(T("gd_" + g.id))}</span></button>`).join("");
  }
  // Chegaralar, o'z kartalarim, sevimlilar soni
  function renderLimits() {
    $("limlist").innerHTML = Object.keys(TAGS).map(k => `<button type="button" data-v="${k}" role="switch" aria-checked="${!S.off.includes(k)}"><span>${esc(T("lim_" + k))}</span><i aria-hidden="true"></i></button>`).join("");
    seg("newmode", [["main", T("g_main")], ["blind", T("g_blind")]], "nm");
    $("newcard").placeholder = T("cardPh");
    $("mylist").innerHTML = MINE.length ? MINE.map(c => `<li><span><small>${esc(T("g_" + (c.s === "blind" ? "blind" : "main")))}</small>${esc(c.uz)}</span><button type="button" data-id="${c.id}" aria-label="${esc(T("del"))}">✕</button></li>`).join("") : `<li class="none">${esc(T("noMine"))}</li>`;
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
    $("glang").onclick = e => { const b = e.target.closest("button"); if (!b) return; S.lang = b.dataset.v; saveS(); paint(); };
    $("gyes").onclick = () => { store("adult", true); g.hidden = true; next(); };
    $("gno").onclick = () => { $("gtxt").textContent = T("gateBye"); $("gyes").hidden = $("gno").hidden = true; };
    paint();
  }

  // ---- Ishga tushirish ----
  function start() {
    $("n1").value = S.n1; $("n2").value = S.n2;
    $("tval").textContent = S.t;
    $("timer").hidden = S.tmr !== "1";
    if (!GAMES.some(g => g.id === S.mode)) S.mode = "main";
    S.nm = S.nm || "main";
    applyLang();
    $("draw").onclick = draw; $("skip").onclick = skip; $("tgo").onclick = startT;
    $("tplus").onclick = () => { S.t = Math.min(600, S.t + 15); saveS(); if (!timer) $("tval").textContent = S.t; };
    $("tminus").onclick = () => { S.t = Math.max(15, S.t - 15); saveS(); if (!timer) $("tval").textContent = S.t; };
    for (const k of ["n1", "n2"]) $(k).addEventListener("input", () => { S[k] = $(k).value; saveS(); renderTurn(); renderSettings(); if (cur) renderCard(false); });
    // Oynalar: bir vaqtda faqat bittasi ochiq
    const SHEETS = ["sheet", "games", "limits"];
    const open = id => {
      for (const s of SHEETS) $(s).hidden = s !== id;
      $("gear").setAttribute("aria-expanded", id === "sheet");
      $("gamebtn").setAttribute("aria-expanded", id === "games");
      if (id === "sheet") renderCal();
      if (id === "limits") renderLimits();
    };
    $("gear").onclick = () => open($("sheet").hidden ? "sheet" : null);
    $("gamebtn").onclick = () => open($("games").hidden ? "games" : null);
    $("done").onclick = () => open(null);
    $("openlim").onclick = () => open("limits");
    $("limdone").onclick = () => { open("sheet"); renderCal(); };
    $("gamelist").onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      const changed = S.mode !== b.dataset.v;
      S.mode = b.dataset.v; saveS(); open(null);
      if (!changed) return;
      cur = null; renderSettings(); renderTurn(); renderCard(false);
      if (S.mode === "blind") open("sheet");
    };
    // Chegaralar
    $("limlist").onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      const k = b.dataset.v;
      S.off = S.off.includes(k) ? S.off.filter(x => x !== k) : S.off.concat(k); saveS();
      renderLimits(); renderCal();
    };
    // O'z kartam
    $("addcard").onclick = () => {
      const v = $("newcard").value.replace(/\s+/g, " ").trim(); if (!v) return;
      MINE.push({ id: "u" + Date.now().toString(36), s: S.nm === "blind" ? "blind" : "rom", l: 3, u: 1, uz: v, ru: v });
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
      if (!arm) { arm = 1; $("calclr").textContent = T("calSure"); setTimeout(() => { arm = 0; $("calclr").textContent = T("calClear"); }, 3000); return; }
      arm = 0; CAL = {}; store(CALK, CAL); $("calclr").textContent = T("calDone"); renderCal();
    };
    // Ochilish ekranini yopish
    const sp = $("splash");
    setTimeout(() => { sp.classList.add("out"); setTimeout(() => sp.remove(), 500); gate(() => {}); }, 700);
  }

  // Internetsiz ishlash (faqat https yoki localhost sahifada)
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
  start();
})();
