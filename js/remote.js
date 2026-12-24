// Ikkimiz — admin paneldan chiqarilgan yangi kartalar va e'lonlar.
// Ilova Firestore'dagi bitta ochiq hujjatni (pub/app) o'qiydi: unda faqat kontent bor, foydalanuvchi haqida hech narsa yuborilmaydi.
// Oxirgi nusxa telefonda saqlanadi: ilova internetsiz ham ishlaydi, yangi kartalar keyingi ochilishda qo'shiladi.
(function () {
  "use strict";
  const KEY = "ikkimiz:remote", EVERY = 6e4;
  const EMU = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && localStorage.getItem("ikkimiz:emu") === "1";
  const BASE = (EMU ? "http://127.0.0.1:8085" : "https://firestore.googleapis.com") + `/v1/projects/${window.FBCONF.projectId}/databases/(default)/documents/pub/`;
  const SEC = ["rom", "mas", "blind", "ice", "boss", "talk", "strip", "wall", "oral", "pose", "qa", "bath"];
  const ID = /^[a-z][a-z0-9]{1,11}$/;
  const str = (v, n) => typeof v === "string" && v.trim() && v.length <= n;
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } };

  // Bitta kartani tekshirish: noto'g'ri yozuv ilovani buzmasin
  function card(c) {
    if (!c || !ID.test(c.id) || !SEC.includes(c.s) || !str(c.uz, 700) || !str(c.ru, 700)) return null;
    const l = +c.l; if (!(l >= 1 && l <= 4)) return null;
    const o = { id: c.id, s: c.s, l, uz: c.uz.trim(), ru: c.ru.trim() };
    if (c.s === "blind" && (c.g === "w" || c.g === "m")) o.g = c.g;
    return o;
  }
  // Rolli o'yin senariysini tekshirish: asosiy tuzilma to'g'ri bo'lmasa, ilova uni umuman olmaydi
  const isS = (v, n) => typeof v === "string" && v.length <= (n || 3000);
  const arr = (v, a, b) => Array.isArray(v) && v.length >= a && v.length <= b;
  function lang(L, hid) {
    if (!L || !["t", "d", "ra", "rb", "set", "rule"].every(k => isS(L[k]) && L[k].trim())) return false;
    if (!L.cards || !["a", "b"].every(r => arr(L.cards[r], 1, 8) && L.cards[r].every(c => c && isS(c.c) && isS(c.g) && isS(c.l) && (c.gs == null || isS(c.gs))))) return false;
    if (!arr(L.st, hid ? 4 : 3, 10) || !L.st.every(x => x && isS(x.t) && isS(x.x) && arr(x.s, 2, 2) && (x.s[0] === "a" || x.s[0] === "b") && isS(x.s[1]) && +x.m >= 1 && +x.m <= 30
      && (!x.ch || (isS(x.ch.q) && arr(x.ch.o, 2, 4) && x.ch.o.every(o => arr(o, 2, 2) && isS(o[0]) && isS(o[1])))))) return false;
    if (L.tw != null && !(arr(L.tw, 0, 12) && L.tw.every(t => t && isS(t.x) && (t.to == null || t.to === "a" || t.to === "b")))) return false;
    return !!L.end && ["soft", "hot", "fail"].every(k => isS(L.end[k]) && L.end[k].trim());
  }
  function scene(o) {
    const x = o && o.s;
    if (!x || !ID.test(x.id) || !isS(x.e, 12) || !(window.ART || {})[x.art] || (o.list !== "main" && o.list !== "hidden")) return null;
    const hid = o.list === "hidden";
    if (!lang(x.uz, hid) || !lang(x.ru, hid)) return null;
    if (x.uz.st.length !== x.ru.st.length || ["a", "b"].some(r => x.uz.cards[r].length !== x.ru.cards[r].length)) return null;
    return { list: o.list, s: x };
  }
  // Mavzuli kechalar, maqolalar, massaj va qo'llanmalar
  const pr = v => arr(v, 2, 2) && isS(v[0]) && isS(v[1]) && v[0].trim() && v[1].trim();
  const num = (v, a, b) => typeof v === "number" && v >= a && v <= b;
  const CODE = /^(dice|wheel|mass|match|role|tw|(rom|mas|blind|ice|boss|talk|strip|wall|oral|pose|bath)[34]|qa[123])\*?$/;
  const ZN = ["", "back", "neck", "upper", "lower", "arms", "legs", "feet", "all", "head"];
  const gstep = (x, z) => x && num(x.m, 1, 30) && pr(x.t) && pr(x.x) && (!z || x.z == null || ZN.includes(x.z));
  const CT = {
    set: x => pr(x.uz) && pr(x.ru) && arr(x.ph, 1, 6) && x.ph.every(p => arr(p, 1, 14) && p.every(t => typeof t === "string" ? CODE.test(t) : arr(t, 4, 4) && isS(t[0]) && isS(t[1]) && t[0].trim() && t[1].trim() && num(t[2], 1, 30) && (t[3] === 0 || t[3] === 1))) && (x.blind == null || x.blind === 1 || x.blind === 2),
    art: x => ["rel", "int", "hlth"].includes(x.c) && !!(window.ART || {})[x.art] && num(x.min, 1, 60) && ["uz", "ru"].every(l => x[l] && isS(x[l].t) && x[l].t.trim() && isS(x[l].d) && arr(x[l].p, 1, 40) && x[l].p.every(q => q && isS(q.h) && isS(q.x, 6000) && q.x.trim())) && x.uz.p.length === x.ru.p.length,
    gm: x => pr(x.t) && pr(x.d) && arr(x.steps, 1, 24) && x.steps.every(t => gstep(t, 1)),
    gg: x => pr(x.t) && pr(x.d) && (x.intro == null || pr(x.intro)) && arr(x.steps, 1, 24) && x.steps.every(t => gstep(t)),
    gb: x => pr(x.intro) && pr(x.done) && arr(x.steps, 1, 24) && x.steps.every(t => gstep(t, 1))
  };
  const ct = o => o && CT[o.t] && o.s && (o.t === "gb" || (ID.test(o.s.id) && isS(o.s.e, 12))) && CT[o.t](o.s) ? o : null;
  function parse(j) {
    const out = { v: 0, add: [], edit: [], hide: [], ann: [], sc: [], schide: [], ct: [], cthide: [], cp: { ed: {}, add: [], hide: [] } };
    if (!j || typeof j !== "object") return out;
    out.v = +j.v || 0;
    out.add = (Array.isArray(j.add) ? j.add : []).map(card).filter(Boolean).slice(0, 2000);
    out.edit = (Array.isArray(j.edit) ? j.edit : []).map(card).filter(Boolean).slice(0, 2000);
    out.hide = (Array.isArray(j.hide) ? j.hide : []).filter(x => typeof x === "string" && x.length <= 12).slice(0, 2000);
    out.ann = (Array.isArray(j.ann) ? j.ann : []).filter(a => a && ID.test(a.id) && str(a.uz, 600) && str(a.ru, 600))
      .map(a => ({ id: a.id, uz: a.uz.trim(), ru: a.ru.trim(), until: typeof a.until === "string" ? a.until : "" })).slice(0, 5);
    out.sc = (Array.isArray(j.sc) ? j.sc : []).map(scene).filter(Boolean).slice(0, 60);
    out.schide = (Array.isArray(j.schide) ? j.schide : []).filter(x => typeof x === "string" && x.length <= 12).slice(0, 100);
    out.ct = (Array.isArray(j.ct) ? j.ct : []).map(ct).filter(Boolean).slice(0, 200);
    out.cthide = (Array.isArray(j.cthide) ? j.cthide : []).filter(h => h && CT[h.t] && typeof h.id === "string" && h.id.length <= 12).slice(0, 200);
    const cp = j.cp && typeof j.cp === "object" ? j.cp : {};
    if (cp.ed && typeof cp.ed === "object") Object.keys(cp.ed).forEach(k => { if (/^\d{1,3}$/.test(k) && pr(cp.ed[k])) out.cp.ed[k] = cp.ed[k]; });
    out.cp.add = (Array.isArray(cp.add) ? cp.add : []).filter(c => pr(c) && c[0].length <= 160 && c[1].length <= 160).slice(0, 200);
    out.cp.hide = (Array.isArray(cp.hide) ? cp.hide : []).filter(i => Number.isInteger(i) && i >= 0 && i < 1000);
    return out;
  }

  // Saqlangan nusxani kartalar va senariylarga qo'llash (ilova ishga tushishidan oldin va yangisi kelganda)
  // Kuponlar raqami (tartibi) bo'yicha saqlanadi: shuning uchun asl ro'yxat o'zgarmaydi, yangilari oxiriga qo'shiladi, yashirilgani faqat tanlovdan olinadi
  const CP0 = (window.COUPONS || []).map(c => c.slice());
  let R = parse((read() || {}).j);
  apply(R);
  function apply(R) {
  const C = window.CARDS || [], have = new Map(C.map((c, i) => [c.id, i]));
  for (const e of R.edit) { const i = have.get(e.id); if (i != null) Object.assign(C[i], e); }
  for (const a of R.add) if (!have.has(a.id)) { C.push(a); have.set(a.id, C.length - 1); }
  if (R.hide.length) { const h = new Set(R.hide); for (let i = C.length - 1; i >= 0; i--) if (h.has(C[i].id)) C.splice(i, 1); }

  // Rolli o'yinlar: tahrirlangan senariy o'rniga qo'yiladi, yangisi ro'yxatga qo'shiladi, yashirilgani ro'yxatdan olinadi
  const SC = window.SCENES, SL = window.SCENE_LIST;
  if (SC && SL) {
    const row = x => [x.id, x.e, x.uz.t, x.ru.t];
    const unlist = id => ["main", "hidden"].forEach(k => { const i = SL[k].findIndex(r => r[0] === id); if (i >= 0) SL[k].splice(i, 1); });
    for (const { list, s: x } of R.sc) {
      const i = SC.findIndex(c => c.id === x.id);
      if (list === "hidden") x.hidden = 1; else delete x.hidden;
      if (i >= 0) {
        const old = SC[i]; Object.keys(old).forEach(k => delete old[k]); Object.assign(old, x);
        let done = false; ["main", "hidden"].forEach(k => SL[k].forEach((r, j) => { if (r[0] === x.id) { if (k === list) { SL[k][j] = row(x); done = true; } else SL[k].splice(j, 1); } }));
        if (!done) SL[list].push(row(x));
      } else { SC.push(x); SL[list].push(row(x)); }
    }
    R.schide.forEach(unlist);
  }
  // Kuponlar
  if (window.COUPONS) {
    const K = window.COUPONS; K.length = 0; CP0.forEach(c => K.push(c.slice()));
    Object.keys(R.cp.ed).forEach(i => { if (K[+i]) K[+i] = R.cp.ed[i]; });
    R.cp.add.forEach(c => K.push(c));
    window.COUPONS_HIDE = new Set(R.cp.hide);
  }
  // Mavzuli kechalar (t:set), maqolalar (art), massaj dasturlari (gm), qo'llanmalar (gg), vanna massaji (gb)
  const G = window.GUIDES || {};
  const LST = { set: () => window.SETS, art: () => window.ARTICLES, gm: () => G.massage && G.massage.progs, gg: () => G.guide && G.guide.progs };
  for (const { t, s: x } of R.ct) {
    if (t === "gb") { if (G.bathm) Object.assign(G.bathm, x); continue; }
    const L = LST[t] && LST[t](); if (!L) continue;
    const i = L.findIndex(c => c.id === x.id);
    if (i >= 0) { const o = L[i]; Object.keys(o).forEach(k => delete o[k]); Object.assign(o, x); } else L.push(x);
  }
  for (const { t, id } of R.cthide) {
    const L = LST[t] && LST[t](); if (!L || (t === "gm" && id === "relax")) continue;
    const i = L.findIndex(c => c.id === id); if (i >= 0 && L.length > 1) L.splice(i, 1);
  }
  }

  const today = () => new Date().toISOString().slice(0, 10);
  window.REMOTE = {
    get ann() { return R.ann.filter(a => !a.until || a.until >= today()); },
    onUpdate: null,
    // Har ochilganda (1 daqiqada bir martadan ko'p emas) faqat kichik «pub/ver» hujjati o'qiladi;
    // versiya o'zgargan bo'lsagina to'liq kontent (pub/app) yuklanadi va darhol qo'llanadi
    async sync(force) {
      const o = read() || {};
      if (!force && o.at && Date.now() - o.at < EVERY) return;
      if (navigator.onLine === false) return;
      try {
        const g = async n => { const r = await fetch(BASE + n, { cache: "no-store" }); return r.status === 404 ? null : r.ok ? r.json() : undefined; };
        const vd = await g("ver"), v = vd && vd.fields && vd.fields.v ? +(vd.fields.v.integerValue || vd.fields.v.doubleValue || 0) : 0;
        if (vd === undefined) return;
        if (v && o.j && +o.j.v === v) { localStorage.setItem(KEY, JSON.stringify({ ...o, at: Date.now() })); return; }
        const d = await g("app"); if (d === undefined) return;
        const s = d && d.fields && d.fields.j && d.fields.j.stringValue, j = s ? JSON.parse(s) : null;
        localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), j }));
        if (JSON.stringify(j) === JSON.stringify(o.j)) return;
        R = parse(j); apply(R);
        if (this.onUpdate) this.onUpdate();
      } catch (e) {}
    }
  };
})();
