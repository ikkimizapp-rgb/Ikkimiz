// Ikkimiz — ikki telefon rejimi: akkaunt, juftlik, uchidan-uchiga shifrlash.
//
// Tuzilishi:
//  - "Kriptografiya" va "Kalitlar ombori" qismlari serverga bog'liq emas.
//  - "Server" qismi (SV) — Firebase. Boshqa serverga o'tilsa, faqat shu qism almashtiriladi.
//
// Xavfsizlik tamoyili:
//  - Har bir qurilma o'z ECDH (P-256) kalit juftini yaratadi; maxfiy kalit qurilmadan chiqmaydi (IndexedDB, eksport qilinmaydi).
//  - Juftlik kaliti (AES-256-GCM) birinchi telefonda yaratiladi va yangi qurilmaga faqat
//    allaqachon ulangan qurilma tasdiqlaganda, ECDH orqali o'ralgan holda beriladi.
//  - Serverda xatlar faqat shifrlangan holda turadi. Server (va biz) ularni o'qiy olmaydi.
//  - Tasdiqlashda ikkala telefonda bir xil belgilar chiqadi — kalit almashtirilmaganini tekshirish uchun.
(function () {
  "use strict";

  const CONF = window.FBCONF;
  const LIBS = ["js/vendor/firebase-app-compat.js", "js/vendor/firebase-auth-compat.js", "js/vendor/firebase-firestore-compat.js"];
  // Faqat kompyuterda sinash uchun (localhost + maxsus belgi): mahalliy emulyator
  const EMU = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && localStorage.getItem("ikkimiz:emu") === "1";
  const LS = "ikkimiz:";
  const lget = (k, d) => { try { const v = localStorage.getItem(LS + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const lset = (k, v) => { try { if (v == null) localStorage.removeItem(LS + k); else localStorage.setItem(LS + k, JSON.stringify(v)); } catch (e) {} };

  // ---------- Kriptografiya ----------
  const C = crypto.subtle, te = new TextEncoder(), td = new TextDecoder();
  const b64 = buf => { const u = new Uint8Array(buf); let s = ""; for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); };
  const ub = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const rid = n => { const a = crypto.getRandomValues(new Uint8Array(n)); return Array.from(a, x => "abcdefghijkmnpqrstuvwxyz23456789"[x & 31]).join(""); };
  const EC = { name: "ECDH", namedCurve: "P-256" };

  async function newDevice() {
    const kp = await C.generateKey(EC, false, ["deriveBits"]);
    const j = await C.exportKey("jwk", kp.publicKey);
    return { did: rid(16), priv: kp.privateKey, pub: { kty: j.kty, crv: j.crv, x: j.x, y: j.y } };
  }
  // Ikki qurilma o'rtasidagi o'rash kaliti (ECDH → HKDF → AES-GCM)
  async function wrapKey(priv, pubJwk, pid) {
    const pub = await C.importKey("jwk", pubJwk, EC, false, []);
    const bits = await C.deriveBits({ name: "ECDH", public: pub }, priv, 256);
    const hk = await C.importKey("raw", bits, "HKDF", false, ["deriveKey"]);
    return C.deriveKey({ name: "HKDF", hash: "SHA-256", salt: te.encode("ikkimiz:" + pid), info: te.encode("ikkimiz-wrap-v1") }, hk, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  async function enc(key, bytes, ad) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await C.encrypt({ name: "AES-GCM", iv, additionalData: te.encode(ad) }, key, bytes);
    return { iv: b64(iv), ct: b64(ct) };
  }
  const dec = (key, o, ad) => C.decrypt({ name: "AES-GCM", iv: ub(o.iv), additionalData: te.encode(ad) }, key, ub(o.ct));
  const newPairKey = () => C.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]);
  const importPairKey = raw => C.importKey("raw", raw, { name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]);

  // Tekshiruv belgilari: qurilma ochiq kalitidan 4 ta emoji (ikkala telefonda bir xil chiqishi kerak)
  const EMO = "🍓🌙🔑🦋🌹🍒🐚🎈🍯🌻🐝🍋🎀🕯🍀🐬⭐🍇🦊🌈🍉🐢🎵🍑🌊🐱🍩🔔🌵🦉🍄🐞🍪🧸🌸🐳🍊🎁🦄🍫🌴🐼🥥🔥💎🐧🍰🌷🍎🐰🧁🌺🐠🍭🦚☀️🐨🫐🌼🐿🍦⚓🦩🍬".match(/\p{Extended_Pictographic}\uFE0F?/gu);
  async function finger(pub) {
    const h = new Uint8Array(await C.digest("SHA-256", te.encode(pub.x + "." + pub.y)));
    return [0, 1, 2, 3].map(i => EMO[h[i] % EMO.length]).join(" ");
  }

  // ---------- Kalitlar ombori (IndexedDB) ----------
  let dbP = null;
  const idb = () => dbP || (dbP = new Promise((ok, no) => {
    const r = indexedDB.open("ikkimiz-keys", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("k");
    r.onsuccess = () => ok(r.result); r.onerror = () => { dbP = null; no(r.error); };
  }));
  const tx = (mode, fn) => idb().then(d => new Promise((ok, no) => { const r = fn(d.transaction("k", mode).objectStore("k")); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
  const kget = k => tx("readonly", s => s.get(k));
  const kset = (k, v) => tx("readwrite", s => s.put(v, k));
  const kdel = k => tx("readwrite", s => s.delete(k));

  // ---------- Holat ----------
  // st: off | load | out | nopair | wait | on | err
  const P = { st: "off", email: "", uid: null, pid: null, members: [], devs: [], myDid: null, fp: "", code: null, msgs: [], pend: [], unread: 0, err: null };
  let K = null, dev = null, fb = null, auth = null, db = null, readyP = null, subs = [], fps = {};
  const fns = new Set(), plain = {};
  const emit = () => { P.unread = unread(); for (const f of fns) try { f(P); } catch (e) {} };
  const off = () => { for (const u of subs) try { u(); } catch (e) {} subs = []; };

  function loadScript(src) {
    return new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => no(Object.assign(new Error("load"), { code: "load" })); document.head.appendChild(s); });
  }
  function ready() {
    if (!readyP) readyP = (async () => {
      for (const s of LIBS) await loadScript(s);
      fb = window.firebase; fb.initializeApp(CONF);
      auth = fb.auth(); db = fb.firestore();
      if (EMU) { auth.useEmulator("http://127.0.0.1:9099", { disableWarnings: true }); db.useEmulator("127.0.0.1", 8085); }
    })().catch(e => { readyP = null; throw e; });
    return readyP;
  }
  // Boshqa qismlar (hikoyalar, savollar) shu ulanishdan foydalanadi
  window.FBX = { ready: () => ready().then(() => ({ fb, db, auth })) };
  const now = () => fb.firestore.FieldValue.serverTimestamp();
  const pref = () => db.collection("pairs").doc(P.pid);

  // ---------- Server bilan ishlash (Firebase) ----------
  async function boot(u) {
    off(); K = null; dev = null;
    Object.assign(P, { uid: u ? u.uid : null, email: u ? u.email : "", pid: null, members: [], devs: [], msgs: [], pend: [], myDid: null, fp: "", err: null });
    if (!u) { P.st = "out"; lset("pact", null); return emit(); }
    lset("pact", 1);
    P.st = "load"; emit();
    try {
      const us = await db.doc("users/" + u.uid).get(), ud = us.exists ? us.data() : {};
      if (ud.blk) { P.st = "blocked"; return emit(); }
      // Hisob ma'lumoti (admin uchun): e-mail, ro'yxatdan o'tgan va oxirgi kirgan kun — kuniga bir marta
      const day = new Date().toISOString().slice(0, 10);
      if (lget("plast:" + u.uid, "") !== day || !ud.email) {
        const o = { email: u.email || "", last: day }; if (!ud.at) o.at = now();
        try { await db.doc("users/" + u.uid).set(o, { merge: true }); lset("plast:" + u.uid, day); } catch (e) {}
      }
      const pid = ud.pair;
      if (!pid) { P.st = "nopair"; return emit(); }
      await attach(pid);
    } catch (e) { P.st = "err"; P.err = code(e); emit(); }
  }
  async function attach(pid) {
    seenMe = false; P.pid = pid; P.code = lget("pcode:" + pid, null);
    dev = await kget("dev:" + P.uid);
    if (!dev) { dev = await newDevice(); await kset("dev:" + P.uid, dev); }
    P.myDid = dev.did; P.fp = await finger(dev.pub);
    K = (await kget("ck:" + pid)) || null;
    subs.push(pref().onSnapshot(s => {
      if (!s.exists) return gone();
      P.members = s.data().members || [];
      if (P.members.length > 1 && P.code) dropCode();
      emit();
    }, () => gone()));
    subs.push(pref().collection("devices").onSnapshot(q => {
      P.devs = q.docs.map(d => Object.assign({ id: d.id }, d.data()));
      syncKey().catch(() => {});
    }, () => {}));
  }
  let syncing = false, seenMe = false;
  async function syncKey() {
    if (syncing) return; syncing = true;
    try {
      const me = P.devs.find(d => d.id === P.myDid);
      if (!me) {
        // Bu qurilma ro'yxatda yo'q. Avval bor edi (yoki kalit bor) — demak chiqarib yuborilgan:
        // kalitni o'chiramiz va foydalanuvchi o'zi qayta so'ramaguncha kutamiz. Aks holda — yangi qurilma.
        if (seenMe || K) { seenMe = false; K = null; await kdel("ck:" + P.pid); stopMsgs(); P.st = "removed"; return emit(); }
        if (P.st === "removed") return;
        seenMe = true;
        await pref().collection("devices").doc(P.myDid).set({ uid: P.uid, pub: dev.pub, at: now(), ok: false });
        P.st = "wait"; return emit();
      }
      seenMe = true;
      if (!K && me.w) {
        const from = P.devs.find(d => d.id === me.w.f);
        if (from) {
          try {
            const wk = await wrapKey(dev.priv, from.pub, P.pid);
            K = await importPairKey(await dec(wk, me.w, P.pid + "/" + P.myDid));
            await kset("ck:" + P.pid, K);
          } catch (e) { K = null; }
        }
      }
      P.st = K ? "on" : "wait";
      if (K) {
        P.pend = [];
        for (const d of P.devs) if (!d.ok && d.id !== P.myDid) { fps[d.id] = fps[d.id] || await finger(d.pub); P.pend.push(Object.assign({ fp: fps[d.id], mine: d.uid === P.uid }, d)); }
        startMsgs();
      }
      emit();
    } finally { syncing = false; }
  }
  let msgSub = null, itemSub = null;
  // Umumiy ma'lumotlar (kuponlar, sanalar…): har bir yozuv alohida shifrlanadi
  const ID = /^[A-Za-z0-9]{1,30}$/;
  function startItems() {
    if (itemSub) return;
    const cache = {};
    itemSub = pref().collection("items").onSnapshot(async q => {
      const out = {};
      for (const d of q.docs) {
        const x = d.data(), key = d.id + ":" + x.ct.slice(0, 24);
        if (!(key in cache)) { try { cache[key] = JSON.parse(td.decode(await dec(K, x, P.pid + "/i/" + d.id))); } catch (e) { cache[key] = null; } }
        const v = cache[key]; if (v && v.id) (out[x.k] = out[x.k] || []).push(v);
      }
      P.items = out; P.itemsOk = true; emit();
      for (const f of fns) try { f(P, "items"); } catch (e) {}
    }, () => {
      // Ulanish uzilsa yoki ruxsat yo'q bo'lsa — biroz kutib qayta urinamiz
      itemSub = null; P.itemsOk = false;
      setTimeout(() => { if (K && P.pid && !itemSub) startItems(); }, 15000);
    });
  }
  function stopItems() { if (itemSub) { itemSub(); itemSub = null; } P.items = {}; P.itemsOk = false; }
  function startMsgs() {
    startItems();
    if (msgSub) return;
    msgSub = pref().collection("msgs").orderBy("at", "asc").limitToLast(300).onSnapshot(async q => {
      const out = [];
      for (const d of q.docs) {
        const x = d.data();
        if (!(d.id in plain)) { try { plain[d.id] = td.decode(await dec(K, x, P.pid + "/m")); } catch (e) { plain[d.id] = null; } }
        out.push({ id: d.id, me: x.f === P.uid, t: x.at ? x.at.toMillis() : Date.now(), x: plain[d.id] });
      }
      P.msgs = out; emit();
    }, () => {});
    subs.push(() => stopMsgs());
  }
  function stopMsgs() { stopItems(); if (msgSub) { msgSub(); msgSub = null; } P.msgs = []; }
  async function gone() {
    // Juftlik o'chirildi (turmush o'rtog'i uzdi) — shu telefondagi hammasini tozalaymiz
    const pid = P.pid; if (!pid) return;
    off(); stopMsgs();
    await wipeLocal(pid);
    try { await db.doc("users/" + P.uid).set({ pair: null }, { merge: true }); } catch (e) {}
    Object.assign(P, { pid: null, members: [], devs: [], pend: [], st: "nopair", code: null });
    emit(); for (const f of fns) try { f(P, "gone"); } catch (e) {}
  }
  async function wipeLocal(pid) {
    K = null; for (const k of Object.keys(plain)) delete plain[k];
    try { await kdel("ck:" + pid); } catch (e) {}
    lset("pcode:" + pid, null); lset("pread:" + pid, null);
  }
  function dropCode() {
    const c = P.code; P.code = null; lset("pcode:" + P.pid, null);
    if (c) db.doc("codes/" + c).delete().catch(() => {});
  }
  async function makeCode() {
    const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    for (let i = 0; i < 4; i++) {
      const c = Array.from(crypto.getRandomValues(new Uint8Array(6)), x => A[x % A.length]).join("");
      try { await db.doc("codes/" + c).set({ pair: P.pid, by: P.uid, at: now() }); P.code = c; lset("pcode:" + P.pid, c); P.codeAt = Date.now(); return c; }
      catch (e) { if (code(e) !== "perm") throw e; }
    }
    throw Object.assign(new Error("code"), { code: "gen" });
  }
  function unread() {
    const r = P.pid ? lget("pread:" + P.pid, 0) : 0;
    P.um = P.msgs.filter(m => !m.me && m.t > r).length;
    return P.um + (P.pend || []).length;
  }
  function code(e) {
    const c = (e && e.code) || "";
    if (/network|unavailable|load/.test(c)) return "net";
    if (/email-already/.test(c)) return "used";
    if (/invalid-email/.test(c)) return "mail";
    if (/weak-password/.test(c)) return "pass";
    if (/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)) return "cred";
    if (/too-many/.test(c)) return "many";
    if (/permission-denied/.test(c)) return "perm";
    if (/requires-recent-login/.test(c)) return "cred";
    if (["code", "full", "self", "gen"].includes(c)) return c;
    return "gen";
  }
  const fail = e => { throw Object.assign(new Error("pair"), { code: code(e) }); };

  // ---------- Ilovaga ochiq interfeys ----------
  let started = null;
  window.PAIR = {
    get s() { return P; },
    on(f) { fns.add(f); return () => fns.delete(f); },
    // Akkaunt bilan bir marta kirgan bo'lsa, ilova ochilganda fon rejimida ulanadi
    get used() { return !!lget("pact", 0); },
    start() {
      if (!started) {
        P.st = "load"; emit();
        started = ready().then(() => new Promise(ok => auth.onAuthStateChanged(u => { boot(u).then(ok); })))
          .catch(e => { started = null; P.st = "err"; P.err = code(e); emit(); });
      }
      return started;
    },
    async signUp(email, pw) { try { await ready(); await auth.createUserWithEmailAndPassword(email, pw); } catch (e) { fail(e); } },
    async signIn(email, pw) { try { await ready(); await auth.signInWithEmailAndPassword(email, pw); } catch (e) { fail(e); } },
    async reset(email) { try { await ready(); await auth.sendPasswordResetEmail(email); } catch (e) { if (!/user-not-found/.test(e.code || "")) fail(e); } },
    async signOut() { off(); stopMsgs(); await auth.signOut(); },
    // Juftlik yaratish: kalit shu telefonda tug'iladi
    async create() {
      try {
        const ref = db.collection("pairs").doc();
        await ref.set({ members: [P.uid], at: now() });
        await db.doc("users/" + P.uid).set({ pair: ref.id }, { merge: true });
        P.pid = ref.id;
        dev = (await kget("dev:" + P.uid)) || await newDevice(); await kset("dev:" + P.uid, dev);
        K = await newPairKey(); await kset("ck:" + ref.id, K);
        await ref.collection("devices").doc(dev.did).set({ uid: P.uid, pub: dev.pub, at: now(), ok: true });
        await makeCode();
        await attach(ref.id);
      } catch (e) { fail(e); }
    },
    async newCode() { try { if (P.code) dropCode(); await makeCode(); emit(); } catch (e) { fail(e); } },
    async join(c) {
      c = String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
      try {
        const cs = await db.doc("codes/" + c).get();
        if (!cs.exists) throw { code: "code" };
        const d = cs.data(); if (d.by === P.uid) throw { code: "self" };
        try { await db.doc("pairs/" + d.pair).update({ members: fb.firestore.FieldValue.arrayUnion(P.uid), jc: c }); }
        catch (e) { throw { code: code(e) === "perm" ? "full" : e.code }; }
        await db.doc("users/" + P.uid).set({ pair: d.pair }, { merge: true });
        await attach(d.pair);
      } catch (e) { fail(e); }
    },
    async approve(did) {
      const d = P.devs.find(x => x.id === did); if (!d || !K) return;
      try {
        const wk = await wrapKey(dev.priv, d.pub, P.pid);
        const w = await enc(wk, await C.exportKey("raw", K), P.pid + "/" + did);
        await pref().collection("devices").doc(did).update({ w: { iv: w.iv, ct: w.ct, f: P.myDid }, ok: true });
      } catch (e) { fail(e); }
    },
    async again() { P.st = "wait"; emit(); syncing = false; await syncKey(); },
    async reject(did) { try { await pref().collection("devices").doc(did).delete(); } catch (e) { fail(e); } },
    async send(text) {
      text = String(text || "").trim().slice(0, 4000); if (!text || !K) return;
      try { const o = await enc(K, te.encode(text), P.pid + "/m"); await pref().collection("msgs").add({ f: P.uid, iv: o.iv, ct: o.ct, at: now() }); } catch (e) { fail(e); }
    },
    // Umumiy yozuvni saqlash / o'chirish (k — tur: "cpn", "date"…)
    get live() { return P.st === "on" && P.members.length > 1 && !!K && !!P.itemsOk; },
    async put(k, obj) {
      if (!K || !ID.test(String(obj.id)) || !/^[a-z]{2,8}$/.test(k)) return;
      const id = k + "_" + obj.id, o = await enc(K, te.encode(JSON.stringify(obj)), P.pid + "/i/" + id);
      await pref().collection("items").doc(id).set({ k, iv: o.iv, ct: o.ct, at: now() });
    },
    async del(k, id) { if (P.pid) await pref().collection("items").doc(k + "_" + id).delete(); },
    seen() { if (P.pid) { lset("pread:" + P.pid, Date.now()); emit(); } },
    // Ulanishni uzish: serverdagi barcha xat, qurilma va juftlik yozuvlari butunlay o'chiriladi
    async unlink() {
      const pid = P.pid; if (!pid) return;
      try {
        off(); stopMsgs();
        if (P.code) dropCode();
        for (const col of ["msgs", "items", "devices"]) {
          for (;;) {
            const q = await pref().collection(col).limit(400).get(); if (q.empty) break;
            const b = db.batch(); q.docs.forEach(d => b.delete(d.ref)); await b.commit();
          }
        }
        await pref().delete();
        await db.doc("users/" + P.uid).set({ pair: null }, { merge: true });
        await wipeLocal(pid);
        Object.assign(P, { pid: null, members: [], devs: [], pend: [], msgs: [], st: "nopair" }); emit();
      } catch (e) { fail(e); }
    },
    // Akkauntni butunlay o'chirish (parol bilan tasdiqlanadi)
    async deleteAccount(pw) {
      try {
        const u = auth.currentUser;
        await u.reauthenticateWithCredential(fb.auth.EmailAuthProvider.credential(u.email, pw));
        if (P.pid) await window.PAIR.unlink();
        await db.doc("users/" + u.uid).delete();
        try { await kdel("dev:" + u.uid); } catch (e) {}
        off(); await u.delete();
      } catch (e) { fail(e); }
    }
  };
})();
