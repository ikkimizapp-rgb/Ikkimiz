// Ikkimiz — admin paneldan chiqarilgan yangi kartalar va e'lonlar.
// Ilova Firestore'dagi bitta ochiq hujjatni (pub/app) o'qiydi: unda faqat kontent bor, foydalanuvchi haqida hech narsa yuborilmaydi.
// Oxirgi nusxa telefonda saqlanadi: ilova internetsiz ham ishlaydi, yangi kartalar keyingi ochilishda qo'shiladi.
(function () {
  "use strict";
  const KEY = "ikkimiz:remote", EVERY = 3 * 36e5;
  const EMU = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && localStorage.getItem("ikkimiz:emu") === "1";
  const URL_ = (EMU ? "http://127.0.0.1:8085" : "https://firestore.googleapis.com") + `/v1/projects/${window.FBCONF.projectId}/databases/(default)/documents/pub/app`;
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
  function parse(j) {
    const out = { v: 0, add: [], edit: [], hide: [], ann: [] };
    if (!j || typeof j !== "object") return out;
    out.v = +j.v || 0;
    out.add = (Array.isArray(j.add) ? j.add : []).map(card).filter(Boolean).slice(0, 2000);
    out.edit = (Array.isArray(j.edit) ? j.edit : []).map(card).filter(Boolean).slice(0, 2000);
    out.hide = (Array.isArray(j.hide) ? j.hide : []).filter(x => typeof x === "string" && x.length <= 12).slice(0, 2000);
    out.ann = (Array.isArray(j.ann) ? j.ann : []).filter(a => a && ID.test(a.id) && str(a.uz, 600) && str(a.ru, 600))
      .map(a => ({ id: a.id, uz: a.uz.trim(), ru: a.ru.trim(), until: typeof a.until === "string" ? a.until : "" })).slice(0, 5);
    return out;
  }

  // Ilova ishga tushishidan oldin: saqlangan nusxani kartalarga qo'llash
  const R = parse((read() || {}).j);
  const C = window.CARDS || [], have = new Map(C.map((c, i) => [c.id, i]));
  for (const e of R.edit) { const i = have.get(e.id); if (i != null) Object.assign(C[i], e); }
  for (const a of R.add) if (!have.has(a.id)) { C.push(a); have.set(a.id, C.length - 1); }
  if (R.hide.length) { const h = new Set(R.hide); for (let i = C.length - 1; i >= 0; i--) if (h.has(C[i].id)) C.splice(i, 1); }

  const today = () => new Date().toISOString().slice(0, 10);
  window.REMOTE = {
    get ann() { return R.ann.filter(a => !a.until || a.until >= today()); },
    onUpdate: null,
    // Fon rejimida yangilash (3 soatda bir martadan ko'p emas)
    async sync(force) {
      const o = read() || {};
      if (!force && o.at && Date.now() - o.at < EVERY) return;
      if (navigator.onLine === false) return;
      try {
        const r = await fetch(URL_, { cache: "no-store" });
        if (r.status === 404) { localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), j: null })); return; }
        if (!r.ok) return;
        const d = await r.json(), s = d.fields && d.fields.j && d.fields.j.stringValue;
        const j = s ? JSON.parse(s) : null;
        localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), j }));
        const n = parse(j);
        if (JSON.stringify(n.ann) !== JSON.stringify(R.ann)) { R.ann = n.ann; if (this.onUpdate) this.onUpdate(); }
      } catch (e) {}
    }
  };
})();
