// Ikkimiz — boshqaruv paneli.
// Kirish: Firebase e-mail/parol. Ruxsat: Firestore'dagi admins/{uid} = { role: "admin" | "spec" }.
// Himoya brauzerda emas, Firestore qoidalarida: ro'yxatda bo'lmagan odam hech narsani o'qiy olmaydi.
// Panel shaxsiy yozishmalarni ko'rsatmaydi: ular shifrlangan (kalit faqat juftlik telefonlarida).
(function () {
  "use strict";
  const fb = window.firebase;
  fb.initializeApp(window.FBCONF);
  const auth = fb.auth(), db = fb.firestore();
  const EMU = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && localStorage.getItem("ikkimiz:emu") === "1";
  if (EMU) { auth.useEmulator("http://127.0.0.1:9099", { disableWarnings: true }); db.useEmulator("127.0.0.1", 8085); }
  auth.setPersistence(fb.auth.Auth.Persistence.SESSION).catch(() => {});
  const ts = () => fb.firestore.FieldValue.serverTimestamp(), inc = n => fb.firestore.FieldValue.increment(n);
  const CONSOLE = "https://console.firebase.google.com/project/" + window.FBCONF.projectId;

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ms = v => (v && v.toMillis ? v.toMillis() : +v || 0);
  const pad = n => String(n).padStart(2, "0");
  const dt = v => { const t = ms(v); if (!t) return "—"; const d = new Date(t); return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const ago = v => {
    const t = ms(v); if (!t) return "—";
    const m = Math.round((Date.now() - t) / 6e4);
    if (m < 1) return "hozir"; if (m < 60) return m + " daqiqa oldin";
    const h = Math.round(m / 60); if (h < 24) return h + " soat oldin";
    const d = Math.round(h / 24); return d === 1 ? "kecha" : d + " kun oldin";
  };
  const day = (o) => new Date(Date.now() - (o || 0) * 864e5).toISOString().slice(0, 10);
  const lastT = s => { if (!s) return "—"; if (s === day()) return "Bugun"; if (s === day(1)) return "Kecha"; const [y, m, d] = s.split("-"); return `${d}.${m}.${y}`; };
  let toastT;
  function toast(t) { let el = $("toast"); if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; document.body.appendChild(el); } el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 2600); }
  const errT = e => {
    const c = (e && e.code) || "";
    if (/too-many-requests/.test(c)) return "Ko'p marta xato kiritildi. Bir oz kuting va qayta urinib ko'ring.";
    if (/wrong-password|invalid-credential|user-not-found|invalid-login/.test(c)) return "E-mail yoki parol noto'g'ri.";
    if (/invalid-email/.test(c)) return "E-mail noto'g'ri yozilgan.";
    if (/network/.test(c)) return "Internet yo'q yoki server javob bermadi.";
    if (/permission/.test(c)) return "Ruxsat yo'q (Firestore qoidalari bu amalni taqiqladi).";
    return "Xato: " + (c || (e && e.message) || "noma'lum");
  };
  // Ikki marta bosib tasdiqlash (xavfli amallar uchun)
  const ARM = {};
  function armed(key, btn, text) {
    if (ARM[key] && Date.now() - ARM[key] < 4000) { delete ARM[key]; return true; }
    ARM[key] = Date.now(); const old = btn.textContent; btn.textContent = text || "Aniqmi? Yana bosing";
    setTimeout(() => { if (btn.isConnected) btn.textContent = old; delete ARM[key]; }, 4000);
    return false;
  }

  // ---------- Holat ----------
  const V = { user: null, role: "", view: "dash", sel: null, q: "", uf: "all", sf: "pend", busy: false, msg: "", err: "" };
  const C = { counts: null, users: null, threads: null, stories: null, reports: null };
  const app = $("app");

  auth.onAuthStateChanged(async u => {
    V.user = u; V.role = "";
    if (u) {
      try { const a = await db.doc("admins/" + u.uid).get(); V.role = a.exists ? (a.data().role || "") : ""; } catch (e) { V.role = ""; }
      if (V.role === "spec") V.view = "q";
    }
    render();
  });

  function render() {
    if (!V.user) return loginView();
    if (!["admin", "spec"].includes(V.role)) return noAccess();
    shell();
  }

  // ---------- Kirish ----------
  function loginView(info) {
    app.innerHTML = `<div class="login"><form class="cd" id="lf" autocomplete="on">
      <div class="lg"><i>♥</i><div><b>Ikkimiz</b><small>BOSHQARUV</small></div></div>
      <h1 class="serif" style="font-size:30px">Kirish</h1>
      <p class="note">Faqat ro'yxatdagi adminlar va mutaxassislar uchun.</p>
      <div class="fl"><label for="le">E-MAIL</label><input class="in" id="le" type="email" autocomplete="username" required></div>
      <div class="fl"><label for="lp">PAROL</label><input class="in" id="lp" type="password" autocomplete="current-password" required minlength="6"></div>
      <p class="err" id="lerr" role="alert">${esc(info && info.err || "")}</p>
      <p class="okm" id="lok">${esc(info && info.ok || "")}</p>
      <button class="bt" type="submit" id="lgo">Kirish</button>
      <button class="lnk" type="button" id="lfg" style="justify-self:start">Parolni unutdim</button>
      <p class="note">🔒 Ko'p marta xato kiritilsa, Firebase kirishni vaqtincha to'xtatadi. Kompyuterdan ketishda «Chiqish»ni bosing — brauzer yopilganda ham sessiya tugaydi.</p>
    </form></div>`;
    $("lf").onsubmit = async e => {
      e.preventDefault(); $("lgo").disabled = true; $("lerr").textContent = "";
      try { await auth.signInWithEmailAndPassword($("le").value.trim(), $("lp").value); }
      catch (x) { $("lerr").textContent = errT(x); $("lgo").disabled = false; }
    };
    $("lfg").onclick = async () => {
      const em = $("le").value.trim(); if (!em) { $("lerr").textContent = "Avval e-mail'ni yozing."; return; }
      try { await auth.sendPasswordResetEmail(em); } catch (x) { if (!/user-not-found/.test(x.code || "")) { $("lerr").textContent = errT(x); return; } }
      $("lerr").textContent = ""; $("lok").textContent = "Agar bu e-mail ro'yxatda bo'lsa, parolni tiklash xati yuborildi.";
    };
  }
  function noAccess() {
    app.innerHTML = `<div class="login"><div class="cd">
      <div class="lg"><i>♥</i><div><b>Ikkimiz</b><small>BOSHQARUV</small></div></div>
      <h1 class="serif" style="font-size:28px">Ruxsat yo'q</h1>
      <p>Siz <b>${esc(V.user.email)}</b> bilan kirdingiz, lekin bu akkaunt adminlar ro'yxatida yo'q.</p>
      <p class="note">Admin qilish uchun Firebase Console → Firestore Database'da <b>admins</b> to'plamiga hujjat qo'shing:<br>
      Document ID: <code id="myuid">${esc(V.user.uid)}</code><br>maydon: <code>role</code> = <code>admin</code> (yoki mutaxassis uchun <code>spec</code>)</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="bt g" id="cpuid">📋 UID nusxalash</button><a class="bt g" href="${CONSOLE}/firestore" target="_blank" rel="noopener">Firestore'ni ochish ↗</a></div>
      <button class="bt" id="rechk">Qayta tekshirish</button>
      <button class="lnk" id="nout" style="justify-self:start">Chiqish</button>
    </div></div>`;
    $("cpuid").onclick = () => navigator.clipboard.writeText(V.user.uid).then(() => toast("Nusxalandi"));
    $("rechk").onclick = async () => { const a = await db.doc("admins/" + V.user.uid).get().catch(() => null); V.role = a && a.exists ? a.data().role || "" : ""; if (!V.role) toast("Hali ro'yxatda yo'q"); render(); };
    $("nout").onclick = () => auth.signOut();
  }

  // ---------- Asosiy qobiq ----------
  const NAV = [
    ["dash", "📊", "Bosh sahifa", "admin"], ["users", "👥", "Foydalanuvchilar", "admin"],
    ["q", "🤝", "Savollar", "spec"], ["st", "📖", "Hikoyalar", "admin"]
  ];
  const SOON = [["🌙", "Mavzuli kechalar"], ["💆", "Massaj va qo'llanma"], ["🎟", "Kuponlar"], ["📚", "Maqolalar"]];
  function shell() {
    const can = r => V.role === "admin" || r === "spec";
    const badge = k => { const c = C.counts; if (!c) return ""; const n = k === "q" ? c.q : k === "st" ? c.pend + c.rep : 0; return n ? `<em>${n}</em>` : ""; };
    app.innerHTML = `<div class="ap"><nav class="sb">
      <div class="lg"><i>♥</i><div><b>Ikkimiz</b><small>BOSHQARUV</small></div></div>
      ${NAV.filter(n => can(n[3])).map(([k, e, t]) => `<button class="ni${V.view === k ? " on" : ""}" data-nav="${k}">${e} ${t}${badge(k)}</button>`).join("")}
      ${V.role === "admin" ? `<div class="sg">KONTENT</div><button class="ni${V.view === "cards" ? " on" : ""}" data-nav="cards">🃏 Kartalar</button><button class="ni${V.view === "role" ? " on" : ""}" data-nav="role">🎭 Rolli o'yinlar</button><button class="ni${V.view === "ann" ? " on" : ""}" data-nav="ann">📢 E'lonlar</button>
      <div class="sg">TEZ ORADA</div>${SOON.map(([e, t]) => `<div class="ni soon">${e} ${t}</div>`).join("")}<div class="ni soon">🩺 Mutaxassislar</div>` : ""}
      <div class="sp"></div>
      <div class="me"><i>${esc((V.user.email || "?")[0].toUpperCase())}</i><div><b>${esc(V.user.email)}</b><small>${V.role === "admin" ? "Bosh admin" : "Mutaxassis"}</small></div><button id="out" title="Chiqish">Chiqish</button></div>
    </nav><main class="mn" id="mn"></main></div>`;
    app.querySelectorAll("[data-nav]").forEach(b => b.onclick = () => { V.view = b.dataset.nav; V.sel = null; shell(); });
    $("out").onclick = () => auth.signOut();
    ({ dash, users, q: questions, st: stories, cards, ann: anns, role: roles })[V.view]();
    if (!C.counts && V.role === "admin") loadCounts().then(() => { if (V.view !== "dash") shell(); }).catch(() => {});
  }
  const M = html => { $("mn").innerHTML = html; };
  const fail = e => M(`<div class="cd"><p class="err">${esc(errT(e))}</p><p class="note">Firestore qoidalari yangilanganini tekshiring (firestore.rules fayli Firebase Console → Firestore → Rules'ga qo'yilgan bo'lishi kerak).</p></div>`);

  // ---------- Statistika ----------
  // Sonni hisoblash: Firestore'ning COUNT so'rovi (hujjatlarning o'zi yuklanmaydi; 1000 tagacha — 1 o'qish)
  const BASE = (EMU ? "http://127.0.0.1:8085" : "https://firestore.googleapis.com") + `/v1/projects/${window.FBCONF.projectId}/databases/(default)/documents:runAggregationQuery`;
  const val = v => v instanceof Date ? { timestampValue: v.toISOString() } : typeof v === "number" ? { integerValue: String(v) } : typeof v === "boolean" ? { booleanValue: v } : { stringValue: String(v) };
  const OPS = { "==": "EQUAL", ">": "GREATER_THAN", ">=": "GREATER_THAN_OR_EQUAL", "<": "LESS_THAN", "<=": "LESS_THAN_OR_EQUAL" };
  async function cnt(col, ...fl) {
    const f = fl.map(([k, op, v]) => ({ fieldFilter: { field: { fieldPath: k }, op: OPS[op], value: val(v) } }));
    const sq = { from: [{ collectionId: col }] };
    if (f.length) sq.where = f.length === 1 ? f[0] : { compositeFilter: { op: "AND", filters: f } };
    const r = await fetch(BASE, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + await auth.currentUser.getIdToken() },
      body: JSON.stringify({ structuredAggregationQuery: { structuredQuery: sq, aggregations: [{ alias: "n", count: {} }] } }) });
    const j = await r.json();
    if (!r.ok) throw { code: r.status === 403 ? "permission-denied" : "http-" + r.status };
    const a = (Array.isArray(j) ? j : [j]).find(x => x.result);
    return a ? +a.result.aggregateFields.n.integerValue : 0;
  }
  async function loadCounts() {
    const T = db.collection("threads");
    const [users, paired, today, pend, rep, th] = await Promise.all([
      cnt("users"), cnt("pairs", ["jc", ">", ""]), cnt("users", ["last", "==", day()]),
      cnt("stories", ["st", "==", "pend"]), cnt("reports"),
      T.where("na", ">", 0).limit(200).get()
    ]);
    const q = th.docs.filter(d => d.data().kind === "contact").length, sq = th.docs.length - q;
    const week = [];
    for (let i = 6; i >= 0; i--) {
      const a = new Date(); a.setHours(0, 0, 0, 0); a.setDate(a.getDate() - i); const b = new Date(a.getTime() + 864e5);
      week.push({ d: a, n: await cnt("users", ["at", ">=", a], ["at", "<", b]) });
    }
    const wk = new Date(); wk.setDate(wk.getDate() - 7);
    C.counts = { users, paired, today, pend, rep, q, sq, week, newWeek: week.reduce((n, x) => n + x.n, 0) };
  }
  async function dash() {
    M(`<div class="th"><h1>Bosh sahifa</h1><div class="r"><button class="bt g" id="rf">↻ Yangilash</button></div></div><div class="cd empty">Yuklanmoqda…</div>`);
    $("rf").onclick = () => { C.counts = null; shell(); };
    try {
      if (!C.counts) await loadCounts();
      const c = C.counts, mx = Math.max(1, ...c.week.map(x => x.n)), DN = ["Ya", "Du", "Se", "Ch", "Pa", "Ju", "Sh"];
      const [tl, sl] = await Promise.all([
        db.collection("threads").where("na", ">", 0).limit(30).get(),
        db.collection("stories").where("st", "==", "pend").limit(10).get()
      ]);
      const wait = tl.docs.map(d => ({ id: d.id, ...d.data(), _k: "th" })).concat(sl.docs.map(d => ({ id: d.id, ...d.data(), _k: "st" }))).sort((a, b) => ms(b.t) - ms(a.t)).slice(0, 8);
      M(`<div class="th"><h1>Bosh sahifa</h1><div class="r"><button class="bt g" id="rf">↻ Yangilash</button></div></div>
      <div class="kp">
        <div class="cd"><small>Foydalanuvchilar (akkaunt)</small><b>${c.users}</b><span>+${c.newWeek} shu hafta</span></div>
        <div class="cd"><small>Ulangan juftliklar</small><b>${c.paired}</b><span>ikki telefon</span></div>
        <div class="cd"><small>Bugun kirganlar</small><b>${c.today}</b><span>akkaunti borlar</span></div>
        <div class="cd"><small>Javob kutmoqda</small><b>${c.q + c.sq + c.pend}</b><span class="w">${c.q} savol · ${c.pend} hikoya${c.rep ? " · " + c.rep + " shikoyat" : ""}</span></div>
      </div>
      <div class="g2">
        <div class="cd"><h3>Yangi foydalanuvchilar · 7 kun</h3>
          <div class="bars">${c.week.map(x => `<div><small>${x.n || ""}</small><i style="height:${Math.round(x.n / mx * 88)}%"></i></div>`).join("")}</div>
          <div class="bl">${c.week.map(x => `<span>${DN[x.d.getDay()]}</span>`).join("")}</div>
          <p class="note" style="margin-top:14px">Faqat umumiy sonlar. Akkaunt ochmagan (faqat bitta telefonda o'ynaydigan) foydalanuvchilar bu yerda hisoblanmaydi — ilova ular haqida serverga hech narsa yubormaydi. Kim nima o'ynagani, xatlar va baholar ko'rinmaydi — ular shifrlangan.</p></div>
        <div class="cd"><h3>Javob kutmoqda</h3>${wait.length ? wait.map(w => `<button class="li" data-go="${w._k === "st" ? "st" : w.kind === "contact" ? "q" : "st"}" data-id="${w._k === "st" ? w.id : w.kind === "contact" ? w.id : w.sid}">
          <span class="tg ${w._k === "st" ? "" : "n"}">${w._k === "st" ? "Hikoya" : w.kind === "contact" ? "Savol" : "Hikoya xati"}</span>
          <div class="t"><b>${w._k === "st" ? "«" + esc(w.title || "Nomsiz") + "»" : esc(w.na + " ta yangi xat")}</b><small>${ago(w.t)}</small></div></button>`).join("") : `<p class="empty">Hammasi javob berilgan 💚</p>`}</div>
      </div>`);
      $("rf").onclick = () => { C.counts = null; shell(); };
      $("mn").querySelectorAll("[data-go]").forEach(b => b.onclick = () => { V.view = b.dataset.go; V.sel = b.dataset.id; if (V.view === "st") V.sf = "any"; shell(); });
    } catch (e) { fail(e); }
  }

  // ---------- Foydalanuvchilar ----------
  async function users() {
    const head = `<div class="th"><h1>Foydalanuvchilar</h1></div>
      <form class="srch" id="uf"><input class="in" id="uq" placeholder="🔍  E-mail bo'yicha qidirish (boshi yetarli)…" value="${esc(V.q)}" autocomplete="off">
      <div class="seg">${[["all", "Hammasi"], ["pair", "Ulangan"], ["blk", "Bloklangan"]].map(([k, t]) => `<button type="button" data-uf="${k}" class="${V.uf === k ? "on" : ""}">${t}</button>`).join("")}</div></form>`;
    M(head + `<div class="cd empty">Yuklanmoqda…</div>`);
    try {
      const U = db.collection("users"), q = V.q.trim().toLowerCase();
      const snap = q ? await U.where("email", ">=", q).where("email", "<=", q + "\uf8ff").limit(50).get() : await U.orderBy("at", "desc").limit(100).get();
      let list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      if (V.uf === "pair") list = list.filter(u => u.pair); if (V.uf === "blk") list = list.filter(u => u.blk);
      C.users = list;
      const sel = list.find(u => u.id === V.sel);
      M(head + `<div class="g2" style="grid-template-columns:${sel ? "1.5fr 1fr" : "1fr"}">
        <div class="cd" style="padding:6px 8px;overflow-x:auto">${list.length ? `<table><thead><tr><th>E-MAIL</th><th>RO'YXATDAN O'TGAN</th><th>OXIRGI KIRISH</th><th>HOLAT</th></tr></thead><tbody>
          ${list.map(u => `<tr data-u="${esc(u.id)}" class="${u.id === V.sel ? "sel" : ""}"><td><b>${esc(u.email || "(e-mail yo'q)")}</b></td><td>${dt(u.at).split(",")[0]}</td><td>${lastT(u.last)}</td>
          <td>${u.blk ? `<span class="tg n">Bloklangan</span>` : u.pair ? `<span class="tg ok">Ulangan</span>` : `<span class="tg m">Ulanmagan</span>`}</td></tr>`).join("")}</tbody></table>`
          : `<p class="empty">${q ? "Hech kim topilmadi" : "Hali foydalanuvchi yo'q"}</p>`}
          <p class="note" style="padding:8px 12px">Ro'yxatda ikki telefon rejimi uchun akkaunt ochganlar. Eski akkauntlar ilovani keyingi ochganda paydo bo'ladi.</p></div>
        ${sel ? `<div class="cd" id="ud"><p class="empty">Yuklanmoqda…</p></div>` : ""}</div>`);
      $("mn").querySelectorAll("[data-u]").forEach(r => r.onclick = () => { V.sel = r.dataset.u; users(); });
      if (sel) userDetail(sel);
    } catch (e) { fail(e); }
    $("uf").onsubmit = e => { e.preventDefault(); V.q = $("uq").value; V.sel = null; users(); };
    $("mn").querySelectorAll("[data-uf]").forEach(b => b.onclick = () => { V.uf = b.dataset.uf; V.sel = null; users(); });
  }
  async function userDetail(u) {
    let pinfo = "Ulanmagan";
    if (u.pair) {
      try {
        const p = await db.doc("pairs/" + u.pair).get();
        if (p.exists) { const n = (p.data().members || []).length, dv = await db.collection("pairs").doc(u.pair).collection("devices").get(); pinfo = (n > 1 ? "Ulangan" : "Sherik kutilmoqda") + ` · ${dv.size} ta telefon`; }
        else pinfo = "Juftlik o'chirilgan";
      } catch (e) { pinfo = "—"; }
    }
    $("ud").innerHTML = `<h3 style="word-break:break-all">${esc(u.email || "(e-mail yo'q)")}</h3>
      <div class="dl">
        <div class="row"><small>Ro'yxatdan o'tgan</small><b>${dt(u.at)}</b></div>
        <div class="row"><small>Oxirgi kirish</small><b>${lastT(u.last)}</b></div>
        <div class="row"><small>Juftlik</small><b>${esc(pinfo)}</b></div>
        <div class="row"><small>Holat</small><b>${u.blk ? "🚫 Bloklangan" : "Faol"}</b></div>
        <div class="row"><small>UID</small><b><code>${esc(u.id)}</code></b></div>
      </div>
      <p class="note" style="margin:12px 0">🔒 Xatlar, kuponlar, sanalar, baholar — shifrlangan, admin ocholmaydi.</p>
      <div class="acts">
        ${u.email ? `<button class="bt g" id="ureset">🔑 Parolni tiklash xatini yuborish</button>` : ""}
        <button class="bt d" id="ublk">${u.blk ? "✅ Blokdan chiqarish" : "🚫 Bloklash"}</button>
        <button class="bt d" id="udel">🗑 Hisob ma'lumotlarini o'chirish</button>
        <p class="note" id="umsg"></p>
      </div>`;
    if ($("ureset")) $("ureset").onclick = async () => {
      try { await auth.sendPasswordResetEmail(u.email); toast("Xat yuborildi"); } catch (e) { toast(errT(e)); }
    };
    $("ublk").onclick = async e => {
      if (!u.blk && !armed("blk" + u.id, e.target, "Bloklansinmi? Yana bosing")) return;
      try { await db.doc("users/" + u.id).update({ blk: !u.blk }); toast(u.blk ? "Blokdan chiqarildi" : "Bloklandi"); users(); } catch (x) { toast(errT(x)); }
    };
    $("udel").onclick = async e => {
      if (!armed("del" + u.id, e.target, "Juftligi ham o'chadi. Aniqmi? Yana bosing")) return;
      e.target.disabled = true;
      try {
        if (u.pair) {
          const pr = db.collection("pairs").doc(u.pair);
          for (const col of ["msgs", "items", "devices"]) {
            for (;;) { const q = await pr.collection(col).limit(400).get(); if (q.empty) break; const b = db.batch(); q.docs.forEach(d => b.delete(d.ref)); await b.commit(); }
          }
          await pr.delete().catch(() => {});
        }
        await db.doc("users/" + u.id).delete();
        V.sel = null; C.counts = null;
        $("ud").innerHTML = `<h3>O'chirildi</h3><p>Serverdagi hisob ma'lumotlari va juftlik yozuvlari o'chirildi.</p>
          <p class="note">Oxirgi qadam: kirish akkauntining o'zini Firebase Console → Authentication'da o'chiring (brauzerdan buni qilib bo'lmaydi). E-mail: <b>${esc(u.email)}</b></p>
          <a class="bt g" href="${CONSOLE}/authentication/users" target="_blank" rel="noopener">Authentication'ni ochish ↗</a>`;
      } catch (x) { e.target.disabled = false; toast(errT(x)); }
    };
  }

  // ---------- Suhbat (savol yoki hikoya bo'yicha) ----------
  const TPL = [
    "Assalomu alaykum! Savolingiz qabul qilindi, mutaxassis tez orada javob beradi.",
    "Rahmat, ochiq yozganingiz uchun. Bu holat ko'p juftliklarda uchraydi.",
    "Bu savol bo'yicha shifokor bilan yuzma-yuz maslahatlashishni tavsiya qilamiz.",
    "Agar o'zingizni xavfsiz his qilmasangiz, iltimos, yaqinlaringizga yoki tegishli xizmatlarga murojaat qiling."
  ];
  async function chatBox(el, tid, opts) {
    const o = opts || {};
    const t = await db.doc("threads/" + tid).get();
    if (!t.exists) { el.innerHTML = `<p class="empty">Suhbat topilmadi</p>`; return; }
    const th = t.data(), ms_ = (await db.collection("threads").doc(tid).collection("msgs").orderBy("t").limit(300).get()).docs.map(d => d.data());
    if (th.na) db.doc("threads/" + tid).update({ na: 0 }).then(() => { C.counts = null; }).catch(() => {});
    el.innerHTML = `${o.title ? `<h3>${o.title}${th.blocked ? ` <span class="tg n">Bloklangan</span>` : ""}</h3>` : ""}
      <div class="chat" id="chat">${ms_.length ? ms_.map(m => `<div class="msg ${m.f === "a" ? "a" : "u"}">${esc(m.x)}<small>${m.f === "a" ? "Javob · " : ""}${dt(m.t)}</small></div>`).join("") : `<p class="empty">Hali xat yo'q</p>`}</div>
      <div class="tpl" style="margin-top:12px">${TPL.map((x, i) => `<button data-tpl="${i}">${esc(x.slice(0, 34))}…</button>`).join("")}</div>
      <textarea class="in" id="rep" placeholder="Javob yozing…" style="margin-top:10px" maxlength="4000"></textarea>
      <div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap"><button class="bt" id="send">Yuborish</button>
      ${V.role === "admin" || th.kind === "contact" ? `<button class="bt g" id="tblk">${th.blocked ? "Blokdan chiqarish" : "🚫 Suhbatni bloklash"}</button>` : ""}
      ${V.role === "admin" && th.kind === "contact" ? `<button class="bt d" id="tdel" style="margin-left:auto">🗑 O'chirish</button>` : ""}</div>
      <p class="note" style="margin-top:8px">Muallif kimligi ko'rinmaydi. Javob ilovada uning o'ziga boradi.</p>`;
    const ch = $("chat"); ch.scrollTop = ch.scrollHeight;
    el.querySelectorAll("[data-tpl]").forEach(b => b.onclick = () => { $("rep").value = TPL[+b.dataset.tpl]; $("rep").focus(); });
    $("send").onclick = async () => {
      const x = $("rep").value.trim(); if (!x) return; $("send").disabled = true;
      try {
        const b = db.batch();
        b.set(db.collection("threads").doc(tid).collection("msgs").doc(), { f: "a", x, k: "", t: ts() });
        b.update(db.doc("threads/" + tid), { t: ts(), nu: inc(1), na: 0 });
        await b.commit(); toast("Yuborildi"); chatBox(el, tid, o);
      } catch (e) { $("send").disabled = false; toast(errT(e)); }
    };
    if ($("tblk")) $("tblk").onclick = async e => {
      if (!th.blocked && !armed("tb" + tid, e.target)) return;
      try { await db.doc("threads/" + tid).update({ blocked: !th.blocked }); chatBox(el, tid, o); } catch (x) { toast(errT(x)); }
    };
    if ($("tdel")) $("tdel").onclick = async e => {
      if (!armed("td" + tid, e.target)) return;
      try {
        const q = await db.collection("threads").doc(tid).collection("msgs").get(); const b = db.batch(); q.docs.forEach(d => b.delete(d.ref)); b.delete(db.doc("threads/" + tid)); await b.commit();
        V.sel = null; C.counts = null; toast("O'chirildi"); questions();
      } catch (x) { toast(errT(x)); }
    };
  }

  // ---------- Savollar ----------
  async function questions() {
    M(`<div class="th"><h1>Mutaxassisga savollar</h1><div class="r"><button class="bt g" id="rf">↻ Yangilash</button></div></div><div class="cd empty">Yuklanmoqda…</div>`);
    try {
      const s = await db.collection("threads").where("kind", "==", "contact").limit(300).get();
      const list = s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.na > 0) - (a.na > 0) || ms(b.t) - ms(a.t));
      // Oxirgi xatning boshi (faqat ro'yxatdagi birinchi 30 ta uchun)
      const prev = {};
      await Promise.all(list.slice(0, 30).map(async t => { const m = await db.collection("threads").doc(t.id).collection("msgs").orderBy("t", "desc").limit(1).get(); prev[t.id] = m.empty ? "" : m.docs[0].data().x; }));
      const sel = list.find(t => t.id === V.sel);
      M(`<div class="th"><h1>Mutaxassisga savollar</h1><div class="r"><button class="bt g" id="rf">↻ Yangilash</button></div></div>
        <div class="g2" style="grid-template-columns:1fr 1.3fr">
        <div class="cd" style="padding:8px">${list.length ? list.map(t => `<button class="li" data-t="${t.id}" style="${t.id === V.sel ? "background:rgba(232,194,122,.07)" : ""}">
          <span class="tg ${t.na ? "n" : t.blocked ? "m" : "ok"}">${t.na ? t.na + " yangi" : t.blocked ? "Bloklangan" : "Javob berilgan"}</span>
          <div class="t"><b>${esc((prev[t.id] || "(xat yo'q)").slice(0, 80))}</b><small>${ago(t.t)}</small></div></button>`).join("") : `<p class="empty">Hali savol yo'q</p>`}</div>
        <div class="cd" id="tv">${sel ? "" : `<p class="empty">Chapdan savolni tanlang</p>`}</div></div>`);
      $("mn").querySelectorAll("[data-t]").forEach(b => b.onclick = () => { V.sel = b.dataset.t; questions(); });
      if (sel) await chatBox($("tv"), sel.id, { title: "Savol" });
    } catch (e) { fail(e); }
    if ($("rf")) $("rf").onclick = () => questions();
  }

  // ---------- Hikoyalar ----------
  const SF = [["pend", "Kutmoqda"], ["pub", "Chiqqan"], ["rej", "Rad etilgan"], ["rep", "Shikoyatlar"], ["del", "O'chirish so'rovi"]];
  const WHO = ["—", "Xotin", "Er", "Ikkalamiz"];
  async function stories() {
    const head = `<div class="th"><h1>Hikoyalar</h1></div><div class="seg">${SF.map(([k, t]) => `<button data-sf="${k}" class="${V.sf === k ? "on" : ""}">${t}</button>`).join("")}</div>`;
    M(head + `<div class="cd empty">Yuklanmoqda…</div>`);
    try {
      const S = db.collection("stories");
      let list = [], reps = {};
      if (V.sf === "any" && V.sel) { const d = await S.doc(V.sel).get(); if (d.exists) list = [{ id: d.id, ...d.data() }]; V.sf = d.exists ? d.data().st : "pend"; }
      else if (V.sf === "rep") {
        const r = await db.collection("reports").limit(300).get();
        r.docs.forEach(d => { const x = d.data(); (reps[x.sid] = reps[x.sid] || []).push(d.id); });
        list = (await Promise.all(Object.keys(reps).map(id => S.doc(id).get()))).filter(d => d.exists).map(d => ({ id: d.id, ...d.data() }));
      } else if (V.sf === "del") list = (await S.where("del", "==", true).limit(100).get()).docs.map(d => ({ id: d.id, ...d.data() })).filter(s => s.st !== "gone");
      else list = (await S.where("st", "==", V.sf).limit(200).get()).docs.map(d => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => ms(b.t) - ms(a.t));
      const sel = list.find(s => s.id === V.sel);
      M(`<div class="th"><h1>Hikoyalar</h1></div><div class="seg">${SF.map(([k, t]) => `<button data-sf="${k}" class="${V.sf === k ? "on" : ""}">${t}</button>`).join("")}</div>
        <div class="g2" style="grid-template-columns:1fr 1.4fr">
        <div class="cd" style="padding:8px">${list.length ? list.map(s => `<button class="li" data-s="${s.id}" style="${s.id === V.sel ? "background:rgba(232,194,122,.07)" : ""}">
          <span class="tg ${reps[s.id] ? "n" : s.del ? "n" : ""}">${reps[s.id] ? reps[s.id].length + " shikoyat" : s.del ? "O'chirish so'rovi" : WHO[s.who] || "—"}</span>
          <div class="t"><b>«${esc(s.title || "Nomsiz")}»</b><small>${esc(s.nick || "")} · ${ago(s.t)}${s.st === "pub" ? " · ♥ " + (s.likes || 0) : ""}</small></div></button>`).join("") : `<p class="empty">Bu bo'limda hikoya yo'q</p>`}</div>
        <div id="sv">${sel ? "" : `<div class="cd"><p class="empty">Chapdan hikoyani tanlang</p></div>`}</div></div>`);
      $("mn").querySelectorAll("[data-s]").forEach(b => b.onclick = () => { V.sel = b.dataset.s; stories(); });
      if (sel) storyView(sel, reps[sel.id] || []);
    } catch (e) { fail(e); }
    $("mn").querySelectorAll("[data-sf]").forEach(b => b.onclick = () => { V.sf = b.dataset.sf; V.sel = null; stories(); });
  }
  function storyView(s, repIds) {
    const el = $("sv");
    el.innerHTML = `<div class="cd ${repIds.length ? "flag" : ""}" style="display:grid;gap:12px">
      <h3>${{ pend: "⏳ Tekshiruv kutmoqda", pub: "✅ Chiqqan", rej: "↩️ Rad etilgan", gone: "🗑 O'chirilgan" }[s.st] || s.st}${s.del ? ` <span class="tg n">Muallif o'chirishni so'radi</span>` : ""}</h3>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><div class="fl" style="flex:1;min-width:160px"><label>TAXALLUS</label><input class="in" id="snick" maxlength="40" value="${esc(s.nick)}"></div>
      <div class="fl"><label>KIM YOZGAN</label><select class="in" id="swho">${WHO.map((w, i) => `<option value="${i}" ${+s.who === i ? "selected" : ""}>${w}</option>`).join("")}</select></div></div>
      <div class="fl"><label>SARLAVHA</label><input class="in" id="stitle" maxlength="120" value="${esc(s.title)}"></div>
      <div class="fl"><label>MATN</label><textarea class="in" id="stext" maxlength="8000" style="min-height:220px">${esc(s.text)}</textarea></div>
      <p class="note">Yuborilgan: ${dt(s.t)}${s.pubT ? " · Chiqqan: " + dt(s.pubT) : ""}${s.reason ? " · Rad sababi: " + esc(s.reason) : ""}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        ${s.st !== "pub" ? `<button class="bt ok" id="sok">✓ Chiqarish</button>` : `<button class="bt g" id="ssave">Tuzatishni saqlash</button>`}
        ${s.st === "pend" ? `<button class="bt g" id="srej">↩️ Rad etish</button>` : ""}
        ${repIds.length ? `<button class="bt g" id="sdis">Shikoyatni yopish</button>` : ""}
        ${s.st !== "gone" ? `<button class="bt d" id="sgone" style="margin-left:auto">🗑 O'chirish</button>` : ""}
      </div>
      <div id="rejbox" hidden class="fl"><label>RAD ETISH SABABI (muallifga boradi)</label><textarea class="in" id="sreason" maxlength="500" placeholder="Masalan: Iltimos, ism va shahar nomlarini olib tashlang — keyin qayta yuboring."></textarea><button class="bt d" id="srejgo" style="justify-self:start">Rad etish va yuborish</button></div>
    </div>
    <div class="cd" id="sch" style="margin-top:14px"><p class="empty">Yuklanmoqda…</p></div>`;
    const f = () => ({ nick: $("snick").value.trim().slice(0, 40), who: +$("swho").value, title: $("stitle").value.trim().slice(0, 120), text: $("stext").value.trim().slice(0, 8000) });
    const note = async (x, k) => { const b = db.batch(); b.set(db.collection("threads").doc(s.tid).collection("msgs").doc(), { f: "a", x, k, t: ts() }); b.update(db.doc("threads/" + s.tid), { t: ts(), nu: inc(1) }); await b.commit(); };
    const done = t => { toast(t); C.counts = null; stories(); };
    const run = fn => async e => { e.target.disabled = true; try { await fn(e); } catch (x) { e.target.disabled = false; toast(errT(x)); } };
    if ($("sok")) $("sok").onclick = run(async () => { await db.doc("stories/" + s.id).update(Object.assign(f(), { st: "pub", pubT: ts(), reason: "" })); await note("✅ Hikoyangiz chiqdi. Rahmat!", "ok"); V.sf = "pub"; done("Chiqarildi"); });
    if ($("ssave")) $("ssave").onclick = run(async () => { await db.doc("stories/" + s.id).update(f()); done("Saqlandi"); });
    if ($("srej")) $("srej").onclick = () => { $("rejbox").hidden = false; $("sreason").focus(); };
    if ($("srejgo")) $("srejgo").onclick = run(async () => { const r = $("sreason").value.trim(); if (!r) { $("sreason").focus(); throw { code: "Sababni yozing" }; } await db.doc("stories/" + s.id).update({ st: "rej", reason: r.slice(0, 500) }); await note(r, "rej"); done("Rad etildi"); });
    if ($("sdis")) $("sdis").onclick = run(async () => { const b = db.batch(); repIds.forEach(id => b.delete(db.doc("reports/" + id))); await b.commit(); done("Shikoyat yopildi"); });
    if ($("sgone")) $("sgone").onclick = run(async e => {
      if (!armed("sg" + s.id, e.target)) { e.target.disabled = false; return; }
      await db.doc("stories/" + s.id).update({ st: "gone" }); await note("🗑 Hikoyangiz o'chirildi.", "gone");
      if (repIds.length) { const b = db.batch(); repIds.forEach(id => b.delete(db.doc("reports/" + id))); await b.commit(); }
      done("O'chirildi");
    });
    chatBox($("sch"), s.tid, { title: "Muallif bilan yozishma" }).catch(e => { $("sch").innerHTML = `<p class="err">${esc(errT(e))}</p>`; });
  }

  // ================= KONTENT: kartalar va e'lonlar =================
  // Firestore: cards/{id} — qoralama yoki chiqqan karta (kind: new | edit | hide); ann/{id} — e'lonlar.
  // «Chiqarish» bosilganda pub/app hujjati qayta yig'iladi: ilova faqat shu bitta hujjatni o'qiydi.
  const BUILT = (window.CARDS || []).map(c => Object.assign({}, c));
  const GAME = [["main", "Sevgi kartalari"], ["blind", "Ko'z bog'lash"], ["qa", "Savol-javob"], ["bath", "Dush va vanna"]];
  const THEME = [["rom", "Romantika"], ["mas", "Massaj"], ["talk", "So'zlar"], ["ice", "Muz va issiqlik"], ["boss", "Buyruqlar"], ["strip", "Yechinish"], ["wall", "Devor yonida"], ["pose", "Pozalar"], ["oral", "Lablar bilan"]];
  const gameOf = c => c.s === "blind" || c.s === "qa" || c.s === "bath" ? c.s : "main";
  const gameT = c => (GAME.find(g => g[0] === gameOf(c)) || [, ""])[1];
  const lvlT = c => c.s === "qa" ? ["", "Yengil", "O'rtacha", "Chuqur"][c.l] || c.l : c.l >= 4 ? "Qizg'in" : "Yumshoq";
  const nid = () => "a" + Array.from(crypto.getRandomValues(new Uint8Array(7)), x => "abcdefghijkmnpqrstuvwxyz23456789"[x & 31]).join("");
  // Telefondagi ko'rinish: {a} — Er (bajaruvchi), {b} — Xotin (sherik)
  const prevT = (t, ru) => esc(t || "").replace(/\{([ab])(?::([^|}]+)\|([^}]+))?\}/g, (m, w, ms_, fm) => ms_ ? (w === "a" ? ms_ : fm) : (w === "a" ? (ru ? "Муж" : "Er") : (ru ? "Жена" : "Xotin")));

  async function rebuild() {
    const [cs, as, ss] = await Promise.all([db.collection("cards").get(), db.collection("ann").get(), db.collection("scenes").get()]);
    const add = [], edit = [], hide = [], ann = [], sc = [], schide = [], today = day();
    ss.docs.forEach(d => { const x = d.data(); if (x.st !== "pub") return; if (x.kind === "hide") schide.push(d.id); else sc.push({ list: x.list, s: JSON.parse(x.j) }); });
    cs.docs.forEach(d => {
      const c = d.data(); if (c.st !== "pub") return;
      if (c.kind === "hide") return hide.push(d.id);
      const o = { id: d.id, s: c.s, l: c.l, uz: c.uz, ru: c.ru }; if (c.g) o.g = c.g;
      (c.kind === "edit" ? edit : add).push(o);
    });
    as.docs.map(d => ({ id: d.id, ...d.data() })).filter(a => a.st === "pub" && (!a.until || a.until >= today))
      .sort((a, b) => ms(b.t) - ms(a.t)).slice(0, 5).forEach(a => ann.push({ id: a.id, uz: a.uz, ru: a.ru, until: a.until || "" }));
    const j = JSON.stringify({ v: Date.now(), add, edit, hide, ann, sc, schide });
    if (j.length > 950000) throw new Error("Kontent hajmi juda katta (" + Math.round(j.length / 1024) + " KB). Ba'zi tahrirlangan senariylarni asl holiga qaytaring.");
    const v = JSON.parse(j).v;
    await db.doc("pub/app").set({ j, at: ts() });
    await db.doc("pub/ver").set({ v });
    return { add: add.length, edit: edit.length, hide: hide.length, ann: ann.length };
  }

  // ---------- Kartalar ----------
  const K = { tab: "new", game: "all", q: "", sel: null, form: null, docs: null };
  async function cards() {
    M(`<div class="th"><h1>Kartalar</h1></div><div class="cd empty">Yuklanmoqda…</div>`);
    try {
      if (!K.docs) { const s = await db.collection("cards").get(); K.docs = new Map(s.docs.map(d => [d.id, d.data()])); }
    } catch (e) { return fail(e); }
    const q = K.q.trim().toLowerCase(), gf = c => K.game === "all" || gameOf(c) === K.game, qf = c => !q || (c.uz + " " + c.ru + " " + (c.id || "")).toLowerCase().includes(q);
    let rows;
    if (K.tab === "new") rows = [...K.docs].filter(([, c]) => c.kind === "new").map(([id, c]) => ({ id, ...c })).filter(c => gf(c) && qf(c)).sort((a, b) => ms(b.t) - ms(a.t));
    else rows = BUILT.map(b => { const o = K.docs.get(b.id); return o && o.kind === "edit" ? { ...b, ...o, id: b.id, base: b } : { ...b, base: b, hidden: !!(o && o.kind === "hide" && o.st === "pub"), ovr: o }; }).filter(c => gf(c) && qf(c));
    const tag = c => c.kind === "new" ? (c.st === "pub" ? `<span class="tg ok">Chiqqan</span>` : `<span class="tg m">Qoralama</span>`)
      : c.hidden ? `<span class="tg n">Yashirilgan</span>` : c.kind === "edit" ? (c.st === "pub" ? `<span class="tg">Tahrirlangan</span>` : `<span class="tg m">Tahrir qoralamasi</span>`) : `<span class="tg m">${esc(c.id)}</span>`;
    const nNew = [...K.docs.values()].filter(c => c.kind === "new").length;
    M(`<div class="th"><h1>Kartalar</h1><div class="r"><button class="bt" id="knew">+ Yangi karta</button></div></div>
      <div class="seg">${[["new", `Yangi kartalar (${nNew})`], ["built", `Ilovadagi kartalar (${BUILT.length})`]].map(([k, t]) => `<button data-kt="${k}" class="${K.tab === k ? "on" : ""}">${t}</button>`).join("")}</div>
      <form class="srch" id="kf"><input class="in" id="kq" placeholder="🔍  Matn bo'yicha qidirish…" value="${esc(K.q)}" autocomplete="off">
      <div class="seg">${[["all", "Hammasi"]].concat(GAME).map(([k, t]) => `<button type="button" data-kg="${k}" class="${K.game === k ? "on" : ""}">${t}</button>`).join("")}</div></form>
      <div class="g2 ked${K.form ? " two" : ""}">
        <div class="cd" style="padding:8px;max-height:70vh;overflow:auto">${rows.length ? rows.slice(0, 400).map(c => `<button class="li" data-k="${esc(c.id)}" style="${c.id === K.sel ? "background:rgba(232,194,122,.07)" : ""}">
          ${tag(c)}<div class="t"><b style="white-space:normal;${c.hidden ? "text-decoration:line-through;opacity:.6" : ""}">${esc(c.uz.slice(0, 120))}</b><small>${gameT(c)} · ${lvlT(c)}${c.g ? " · " + (c.g === "w" ? "xotin bajaradi" : "er bajaradi") : ""}</small></div></button>`).join("")
          : `<p class="empty">${K.tab === "new" ? "Hali yangi karta yo'q. «+ Yangi karta» tugmasini bosing." : "Topilmadi"}</p>`}</div>
        ${K.form ? `<div id="ked"></div>` : ""}</div>`);
    $("knew").onclick = () => { K.sel = null; K.form = { id: null, kind: "new", s: "rom", l: 3, g: "", uz: "", ru: "", st: "draft" }; cards(); };
    $("kf").onsubmit = e => { e.preventDefault(); K.q = $("kq").value; cards(); };
    $("mn").querySelectorAll("[data-kt]").forEach(b => b.onclick = () => { K.tab = b.dataset.kt; K.sel = null; K.form = null; cards(); });
    $("mn").querySelectorAll("[data-kg]").forEach(b => b.onclick = () => { K.game = b.dataset.kg; cards(); });
    $("mn").querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
      const c = rows.find(x => x.id === b.dataset.k); K.sel = c.id;
      K.form = { id: c.id, kind: c.kind === "new" ? "new" : "edit", base: c.base || null, hidden: !!c.hidden, s: c.s, l: c.l, g: c.g || "", uz: c.uz, ru: c.ru, st: c.st || "", ovr: c.kind === "edit" || !!c.hidden };
      cards();
    });
    if (K.form) editor();
  }
  function editor() {
    const F = K.form, el = $("ked"), g = gameOf(F), isB = F.kind === "edit";
    const lv = g === "qa" ? [[1, "Yengil"], [2, "O'rtacha"], [3, "Chuqur"]] : [[3, "Yumshoq"], [4, "Qizg'in"]];
    if (!lv.some(x => x[0] === F.l)) F.l = lv[0][0];
    const segB = (k, list, cur) => `<div class="seg">${list.map(([v, t]) => `<button type="button" data-${k}="${v}" class="${String(cur) === String(v) ? "on" : ""}">${t}</button>`).join("")}</div>`;
    el.innerHTML = `<div class="cd" style="display:grid;gap:14px">
      <h3>${isB ? `Ilovadagi karta <span class="tg m">${esc(F.id)}</span>${F.hidden ? ` <span class="tg n">Yashirilgan</span>` : ""}` : F.id ? `Yangi karta ${F.st === "pub" ? `<span class="tg ok">Chiqqan</span>` : `<span class="tg m">Qoralama</span>`}` : "Yangi karta"}</h3>
      <div class="fl"><label>O'YIN</label>${isB ? `<b>${gameT(F)}</b>` : segB("fg", GAME, g)}</div>
      ${g === "main" ? `<div class="fl"><label>MAVZU (fon rasmi va chegaralar uchun)</label>${segB("fs", THEME, F.s)}</div>` : ""}
      <div style="display:flex;gap:18px;flex-wrap:wrap"><div class="fl"><label>DARAJA</label>${segB("fl", lv, F.l)}</div>
      ${g === "blind" ? `<div class="fl"><label>KIM BAJARADI</label>${segB("fw", [["", "Har kim"], ["w", "Xotin"], ["m", "Er"]], F.g)}</div>` : ""}</div>
      <div class="fl"><label>O'ZBEKCHA (lotin; kirillcha o'zi yasaladi)</label><textarea class="in" id="fuz" maxlength="700">${esc(F.uz)}</textarea></div>
      <div class="fl"><label>РУССКИЙ</label><textarea class="in" id="fru" maxlength="700">${esc(F.ru)}</textarea></div>
      <p class="note"><code>{a}</code> — kartani bajaruvchining ismi, <code>{b}</code> — sherigining ismi. Ruscha: <code>{b:его|её}</code> — sherik erkak bo'lsa birinchisi, ayol bo'lsa ikkinchisi. Matn ochiq-oydin (explicit) bo'lmasin.</p>
      <div class="cd" style="background:linear-gradient(160deg,#2c1f3a,#1a1024);border-color:rgba(232,194,122,.3)">
        <small style="color:var(--gold);font-weight:800;letter-spacing:.08em">TELEFONDA · ${esc(gameT(F).toUpperCase())}</small>
        <p class="serif" id="pv" style="font-size:22px;line-height:1.35;margin:10px 0 6px"></p><p class="note" id="pvr"></p></div>
      <p class="err" id="ferr"></p>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="bt g" id="fdraft">Qoralama saqlash</button><button class="bt" id="fpub">✓ Chiqarish</button>
        ${isB && F.ovr ? `<button class="bt g" id="freset">↺ Asl holiga qaytarish</button>` : ""}
        ${isB && !F.hidden ? `<button class="bt d" id="fhide" style="margin-left:auto">🙈 Ilovadan yashirish</button>` : ""}
        ${!isB && F.id ? `<button class="bt d" id="fdel" style="margin-left:auto">🗑 O'chirish</button>` : ""}
        <button class="bt g" id="fclose">Yopish</button>
      </div>
      <p class="note">«Chiqarish»dan keyin karta foydalanuvchilarda ilovani keyingi ochganda paydo bo'ladi (ko'pi bilan 3 soatda).</p></div>`;
    const pv = () => { F.uz = $("fuz").value; F.ru = $("fru").value; $("pv").innerHTML = prevT(F.uz) || "<span style='opacity:.4'>Matn shu yerda ko'rinadi</span>"; $("pvr").innerHTML = prevT(F.ru, 1); };
    pv(); $("fuz").oninput = pv; $("fru").oninput = pv;
    const pick = (k, fn) => el.querySelectorAll(`[data-${k}]`).forEach(b => b.onclick = () => { pv(); fn(b.dataset[k]); editor(); });
    pick("fg", v => { F.s = v === "main" ? "rom" : v; F.g = ""; });
    pick("fs", v => { F.s = v; }); pick("fl", v => { F.l = +v; }); pick("fw", v => { F.g = v; });
    const check = () => {
      pv(); const e = !F.uz.trim() ? "O'zbekcha matnni yozing" : !F.ru.trim() ? "Ruscha matnni yozing" : /\{(?![ab](?::[^|}]+\|[^}]+)?\})/.test(F.uz + F.ru) ? "Qavs { } noto'g'ri yozilgan: faqat {a}, {b} yoki {b:его|её}" : "";
      $("ferr").textContent = e; return !e;
    };
    const save = async st => {
      if (!check()) return;
      const id = F.id || nid(), o = { kind: F.kind, s: F.s, l: F.l, uz: F.uz.trim(), ru: F.ru.trim(), st, t: ts() };
      if (F.g && F.s === "blind") o.g = F.g; else o.g = "";
      await db.doc("cards/" + id).set(o);
      F.id = id; K.sel = id; K.docs = null;
      if (st === "pub" || F.st === "pub") await rebuild();
      F.st = st; F.ovr = F.kind === "edit"; F.hidden = false;
      toast(st === "pub" ? "Chiqarildi ✓" : "Qoralama saqlandi");
      if (!isB) K.tab = "new";
      cards();
    };
    const run = fn => async e => { const t = e.target; t.disabled = true; try { await fn(); } catch (x) { $("ferr").textContent = errT(x); } t.disabled = false; };
    $("fdraft").onclick = run(() => save("draft"));
    $("fpub").onclick = run(() => save("pub"));
    $("fclose").onclick = () => { K.form = null; K.sel = null; cards(); };
    if ($("fhide")) $("fhide").onclick = run(async () => { await db.doc("cards/" + F.id).set({ kind: "hide", st: "pub", t: ts() }); K.docs = null; await rebuild(); toast("Yashirildi"); K.form = null; cards(); });
    if ($("freset")) $("freset").onclick = run(async () => { await db.doc("cards/" + F.id).delete(); K.docs = null; await rebuild(); toast("Asl holiga qaytarildi"); K.form = null; cards(); });
    if ($("fdel")) $("fdel").onclick = async e => { if (!armed("fd" + F.id, e.target)) return; await run(async () => { await db.doc("cards/" + F.id).delete(); K.docs = null; await rebuild(); toast("O'chirildi"); K.form = null; cards(); })(e); };
  }

  // ---------- E'lonlar ----------
  const A = { sel: null, form: null };
  async function anns() {
    M(`<div class="th"><h1>E'lonlar</h1></div><div class="cd empty">Yuklanmoqda…</div>`);
    let list;
    try { list = (await db.collection("ann").get()).docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => ms(b.t) - ms(a.t)); } catch (e) { return fail(e); }
    const live = a => a.st === "pub" && (!a.until || a.until >= day());
    M(`<div class="th"><h1>E'lonlar</h1><div class="r"><button class="bt" id="anew">+ Yangi e'lon</button></div></div>
      <p class="note">E'lon ilovaning «Bugun» sahifasida tepada chiqadi. Foydalanuvchi ✕ bosib yopsa, unga qayta ko'rinmaydi. Bir vaqtda bitta e'lon ko'rsatiladi (eng yangisi).</p>
      <div class="g2 ked${A.form ? " two" : ""}">
      <div class="cd" style="padding:8px">${list.length ? list.map(a => `<button class="li" data-a="${a.id}" style="${a.id === A.sel ? "background:rgba(232,194,122,.07)" : ""}">
        <span class="tg ${live(a) ? "ok" : "m"}">${live(a) ? "Ko'rinmoqda" : a.st === "pub" ? "Muddati o'tgan" : "Qoralama"}</span>
        <div class="t"><b style="white-space:normal">${esc(a.uz.slice(0, 110))}</b><small>${a.until ? "↦ " + lastT(a.until) + " gacha" : "muddatsiz"} · ${dt(a.t)}</small></div></button>`).join("") : `<p class="empty">Hali e'lon yo'q</p>`}</div>
      ${A.form ? `<div id="aed"></div>` : ""}</div>`);
    $("anew").onclick = () => { A.sel = null; A.form = { id: null, uz: "", ru: "", until: day(-14), st: "draft" }; anns(); };
    $("mn").querySelectorAll("[data-a]").forEach(b => b.onclick = () => { const a = list.find(x => x.id === b.dataset.a); A.sel = a.id; A.form = { ...a }; anns(); });
    if (A.form) annEditor();
  }
  function annEditor() {
    const F = A.form, el = $("aed");
    el.innerHTML = `<div class="cd" style="display:grid;gap:14px"><h3>${F.id ? "E'lon" : "Yangi e'lon"}</h3>
      <div class="fl"><label>O'ZBEKCHA (lotin)</label><textarea class="in" id="auz" maxlength="600" placeholder="Masalan: Yangi rolli o'yin qo'shildi — «Tog'dagi dacha» 🏔️">${esc(F.uz)}</textarea></div>
      <div class="fl"><label>РУССКИЙ</label><textarea class="in" id="aru" maxlength="600">${esc(F.ru)}</textarea></div>
      <div class="fl"><label>QACHONGACHA KO'RINADI</label><input class="in" type="date" id="aun" value="${esc(F.until || "")}" style="max-width:220px"></div>
      <div class="ann-pv" style="display:flex;gap:10px;padding:12px 14px;border-radius:18px;background:rgba(232,194,122,.12);border:1px solid rgba(232,194,122,.4)"><span>📢</span><p id="apv" style="margin:0;flex:1;font-weight:600;white-space:pre-line"></p><span style="opacity:.6">✕</span></div>
      <p class="err" id="aerr"></p>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="bt g" id="adraft">Qoralama saqlash</button><button class="bt" id="apub">✓ Chiqarish</button>
      ${F.id && F.st === "pub" ? `<button class="bt g" id="astop">⏸ To'xtatish</button>` : ""}${F.id ? `<button class="bt d" id="adel" style="margin-left:auto">🗑 O'chirish</button>` : ""}<button class="bt g" id="aclose">Yopish</button></div></div>`;
    const pv = () => { F.uz = $("auz").value; F.ru = $("aru").value; F.until = $("aun").value; $("apv").textContent = F.uz || "E'lon matni shu yerda ko'rinadi"; };
    pv(); $("auz").oninput = pv;
    const save = async st => {
      pv(); if (!F.uz.trim() || !F.ru.trim()) { $("aerr").textContent = "Ikkala tilda ham matn yozing"; return; }
      const id = F.id || nid(); await db.doc("ann/" + id).set({ uz: F.uz.trim(), ru: F.ru.trim(), until: F.until || "", st, t: ts() });
      await rebuild(); A.sel = id; A.form = null; toast(st === "pub" ? "E'lon chiqdi ✓" : st === "stop" ? "To'xtatildi" : "Saqlandi"); anns();
    };
    const run = fn => async e => { const t = e.target; t.disabled = true; try { await fn(); } catch (x) { $("aerr").textContent = errT(x); } t.disabled = false; };
    $("adraft").onclick = run(() => save("draft")); $("apub").onclick = run(() => save("pub"));
    if ($("astop")) $("astop").onclick = run(() => save("draft"));
    $("aclose").onclick = () => { A.form = null; A.sel = null; anns(); };
    if ($("adel")) $("adel").onclick = async e => { if (!armed("ad" + F.id, e.target)) return; await run(async () => { await db.doc("ann/" + F.id).delete(); await rebuild(); A.form = null; toast("O'chirildi"); anns(); })(e); };
  }

  // ================= KONTENT: rolli o'yinlar =================
  // Firestore: scenes/{id} — kind: new | edit | hide; j — chiqqan nusxa (JSON), dj — qoralama (JSON); list: main | hidden.
  // Qoralama saqlansa, chiqqan nusxa foydalanuvchilarda o'zgarishsiz qoladi — «Chiqarish» bosilgunicha.
  const clone = o => JSON.parse(JSON.stringify(o));
  const BSC = clone(window.SCENES || []), BLIST = {};
  if (window.SCENE_LIST) ["main", "hidden"].forEach(k => window.SCENE_LIST[k].forEach(r => { BLIST[r[0]] = k; }));
  const ARTN = { act: "Harakat", cmd: "Buyruq", pose: "Poza", back: "Orqa", lips: "Lablar" };
  const RL = { docs: null, ed: null, q: "" };
  const gp = (o, p) => p.split(".").reduce((a, k) => a == null ? a : a[k], o);
  const spth = (o, p, v) => { const k = p.split("."), l = k.pop(), t = k.reduce((a, x) => a[x], o); t[l] = v; };
  const BRACE = /\{(?!(?:[AB12]|to|v:[^|}]*\|[^}]*)\})/;
  const scPrev = t => esc(t || "").replace(/\{v:([^|}]*)\|([^}]*)\}/g, "$1").replace(/\{A\}|\{1\}/g, "<b>Er</b>").replace(/\{B\}|\{2\}/g, "<b>Xotin</b>").replace(/\{to\}/g, "<b>[joy]</b>");
  const draftK = id => "ikkimiz:scd:" + id;

  async function roles() {
    if (RL.ed) return scEditor();
    M(`<div class="th"><h1>Rolli o'yinlar</h1></div><div class="cd empty">Yuklanmoqda…</div>`);
    try { if (!RL.docs) { const s = await db.collection("scenes").get(); RL.docs = new Map(s.docs.map(d => [d.id, d.data()])); } } catch (e) { return fail(e); }
    const tagOf = (o, built) => !o ? `<span class="tg m">Asl holida</span>` : o.kind === "hide" && o.st === "pub" ? `<span class="tg n">Yashirilgan</span>`
      : o.st === "pub" ? (o.dj && o.dj !== o.j ? `<span class="tg">Chiqqan · qoralama bor</span>` : `<span class="tg ok">${built ? "Tahrirlangan" : "Chiqqan"}</span>`) : `<span class="tg m">Qoralama</span>`;
    const row = (id, e, t, list, o, built) => `<button class="li" data-sc="${esc(id)}"><span style="font-size:22px">${esc(e)}</span><div class="t"><b>${esc(t)}</b><small>${list === "hidden" ? "🔒 Yashirin sahnalar" : "Asosiy ro'yxat"}${built ? "" : " · yangi"}</small></div>${tagOf(o, built)}</button>`;
    const news = [...RL.docs].filter(([, o]) => o.kind === "new").map(([id, o]) => { const x = JSON.parse(o.dj || o.j); return row(id, x.e, x.uz.t, o.list, o, false); });
    const blt = BSC.map(x => { const o = RL.docs.get(x.id); const y = o && (o.dj || o.j) ? JSON.parse(o.dj || o.j) : x; return row(x.id, y.e, y.uz.t, BLIST[x.id] || "main", o, true); });
    M(`<div class="th"><h1>Rolli o'yinlar</h1><div class="r"><button class="bt" id="snew">+ Yangi senariy</button></div></div>
      <p class="note">Senariyni bosib tahrirlang. Yangi senariyni noldan yozgandan ko'ra, tayyoridan <b>«⧉ Nusxa olish»</b> qilib o'zgartirish ancha oson.</p>
      ${news.length ? `<div class="cd" style="padding:8px"><h3 style="padding:6px 8px">Yangi senariylar (${news.length})</h3>${news.join("")}</div>` : ""}
      <div class="cd" style="padding:8px"><h3 style="padding:6px 8px">Ilovadagi senariylar (${BSC.length})</h3>${blt.join("")}</div>`);
    $("snew").onclick = () => scOpen(null);
    $("mn").querySelectorAll("[data-sc]").forEach(b => b.onclick = () => scOpen(b.dataset.sc));
  }
  const blank = () => {
    const L = () => ({ t: "", d: "", ra: "", rb: "", set: "", rule: "", cards: { a: [cardT()], b: [cardT()] }, st: [stT(), stT(), stT()], tw: [], end: { soft: "", hot: "", fail: "" } });
    return { id: nid(), e: "🎭", art: "pose", uz: L(), ru: L() };
  };
  const cardT = () => ({ c: "", g: "", gs: "", l: "" }), stT = () => ({ t: "", x: "", s: ["a", ""], m: 3 });
  function scOpen(id, copyOf) {
    const o = id && RL.docs.get(id), b = id && BSC.find(x => x.id === id);
    let ed;
    if (copyOf) ed = { id: copyOf.id, kind: "new", list: copyOf.list, x: copyOf.x, st: "", o: null, fresh: 1 };
    else if (!id) ed = { id: null, kind: "new", list: "main", x: blank(), st: "", o: null, fresh: 1 };
    else {
      const src = o && o.kind !== "hide" && (o.dj || o.j) ? JSON.parse(o.dj || o.j) : clone(b);
      ed = { id, kind: b ? "edit" : "new", list: b ? (BLIST[id] || "main") : o.list, x: src, st: o ? o.st : "", o, hidden: !!(o && o.kind === "hide" && o.st === "pub") };
    }
    ed.x.uz.tw = ed.x.uz.tw || []; ed.x.ru.tw = ed.x.ru.tw || [];
    ["uz", "ru"].forEach(l => ed.x[l].cards.a.concat(ed.x[l].cards.b).forEach(c => { if (c.gs == null) c.gs = ""; }));
    const d = localStorage.getItem(draftK(ed.id || "new"));
    if (d) { try { const D = JSON.parse(d); if (JSON.stringify(D.x) !== JSON.stringify(ed.x)) { ed.restored = 1; ed.orig = clone(ed.x); ed.x = D.x; ed.list = D.list || ed.list; } } catch (e) {} }
    RL.ed = ed; scEditor(); window.scrollTo(0, 0);
  }
  let scT = null;
  const scAuto = () => { clearTimeout(scT); scT = setTimeout(() => { const E = RL.ed; if (E) localStorage.setItem(draftK(E.id || "new"), JSON.stringify({ at: Date.now(), x: E.x, list: E.list })); }, 500); };

  function scEditor() {
    const E = RL.ed, X = E.x, U = X.uz, isB = E.kind === "edit";
    // Ikki tilli maydon: chapda o'zbekcha, o'ngda ruscha. root: L — til obyekti, P — 2-qism (p2)
    const pair = (p, label, o = {}) => {
      const root = o.p2 ? "P" : "L", g = l => gp(o.p2 ? X.p2[l] : X[l], p);
      return `<div class="pr${o.opt ? " opt" : ""}"><label>${label}${o.opt ? " <i>(ixtiyoriy)</i>" : ""}</label><div class="pr2">
        ${["uz", "ru"].map(l => `<textarea class="in" rows="${o.rows || 2}" data-p="${root}:${l}:${p}" ${o.opt ? "" : "data-req"} placeholder="${l === "uz" ? "O'zbekcha" : "Русский"}">${esc(g(l) || "")}</textarea>`).join("")}</div></div>`;
    };
    const seg = (p, list, cur) => `<div class="seg">${list.map(([v, t]) => `<button type="button" data-sp="${p}" data-v="${v}" class="${String(cur) === String(v) ? "on" : ""}">${t}</button>`).join("")}</div>`;
    const del = (p, n, min) => n > min ? `<button type="button" class="bt g sm" data-del="${p}">✕ O'chirish</button>` : "";
    // Qo'shimcha matnlar (shubha voqealari, joylar, 2-qism): faqat matn tahrirlanadi, tuzilma o'zgarmaydi
    const extra = (u, path, p2) => {
      const out = [];
      const walk = (v, pth, key) => {
        if (typeof v === "string") { if (key !== "k" && key !== "to" && !/\.s\.0$/.test(pth) && !/^plr/.test(pth) && v.length > 1) out.push(pth); return; }
        if (Array.isArray(v)) return v.forEach((x, i) => walk(x, pth + "." + i, String(i)));
        if (v && typeof v === "object") Object.keys(v).forEach(k => walk(v[k], pth ? pth + "." + k : k, k));
      };
      walk(u, path, "");
      const LBL = { x: "Matn", b: "Tugma", n: "Joy nomi", d: "Tavsif", esc: "Qochish matni", go: "Tugma", q: "Savol" };
      return out.map(p => { const k = p.split(".").pop(), lb = /\.o\.\d+\.0$/.test(p) ? "Javob varianti" : LBL[k] || ({ t: "Nom", g: "Maqsad", gs: "Yumshoq maqsad", c: "Vaziyat", l: "Maxfiy ibora", soft: "Yumshoq yakun", hot: "Ehtirosli yakun", fail: "«Qoida yutdi» yakuni" })[k] || k;
        return pair(p.replace(/^\./, ""), lb, { p2 }); }).join("");
    };
    const known = new Set(["t", "x", "s", "m", "ch"]);
    const stHtml = U.st.map((s, i) => {
      const rest = {}; Object.keys(s).forEach(k => { if (!known.has(k)) rest[k] = s[k]; });
      const ex = Object.keys(rest).length ? extra(rest, "st." + i) : "";
      return `<div class="blk"><div class="bh"><b>${i + 1}-sahna</b>${E.list === "hidden" && i === 3 ? `<span class="tg">❤️ sevgi sahnasi</span>` : ""}<span class="sp"></span>${del("st." + i, U.st.length, E.list === "hidden" ? 4 : 3)}</div>
        ${pair("st." + i + ".t", "Sahna nomi", { rows: 1 })}${pair("st." + i + ".x", "Nima bo'ladi (ikkalasi o'qiydi)", { rows: 3 })}
        <div class="row2"><div class="fl"><label>KIM GAPIRADI</label>${seg("st." + i + ".s.0", [["a", "1-rol"], ["b", "2-rol"]], s.s[0])}</div>
        <div class="fl"><label>DAQIQA</label><input class="in" type="number" min="1" max="30" data-num="st.${i}.m" value="${esc(s.m)}" style="width:90px"></div></div>
        ${pair("st." + i + ".s.1", "Birinchi gap", { rows: 1 })}
        ${s.ch ? `<div class="sub"><div class="bh"><b>Tanlov</b><span class="sp"></span><button type="button" class="bt g sm" data-chx="${i}">✕ Tanlovni olib tashlash</button></div>${pair("st." + i + ".ch.q", "Savol")}
          ${s.ch.o.map((o, k) => `<div class="sub2"><div class="bh"><b>${k + 1}-javob</b><span class="sp"></span>${del("st." + i + ".ch.o." + k, s.ch.o.length, 2)}</div>${pair("st." + i + ".ch.o." + k + ".0", "Javob", { rows: 1 })}${typeof o[1] === "string" ? pair("st." + i + ".ch.o." + k + ".1", "Natija (javobdan keyin chiqadi)") : ""}</div>`).join("")}
          ${s.ch.o.length < 4 && typeof s.ch.o[0][1] === "string" ? `<button type="button" class="bt g sm" data-add="st.${i}.ch.o">+ Javob qo'shish</button>` : ""}</div>`
          : `<button type="button" class="bt g sm" data-chadd="${i}">+ Tanlov qo'shish (savol va javoblar)</button>`}
        ${ex ? `<details class="sub"><summary>Qo'shimcha matnlar (voqealar va boshqalar)</summary>${ex}</details>` : ""}</div>`;
    }).join("");
    const cardsHtml = r => U.cards[r].map((c, i) => `<div class="blk"><div class="bh"><b>${i + 1}-karta</b><span class="sp"></span>${del("cards." + r + "." + i, U.cards[r].length, 1)}</div>
      ${pair(`cards.${r}.${i}.c`, "Siz kimsiz (vaziyat)", { rows: 2 })}${pair(`cards.${r}.${i}.g`, "Maxfiy maqsad")}${pair(`cards.${r}.${i}.gs`, "Yumshoq maqsad («yumshoq» kayfiyat uchun)", { opt: 1 })}${pair(`cards.${r}.${i}.l`, "Maxfiy ibora (o'yinda albatta aytilishi kerak)", { rows: 1 })}</div>`).join("") + (U.cards[r].length < 8 ? `<button type="button" class="bt g sm" data-add="cards.${r}">+ Karta qo'shish</button>` : "");
    const twHtml = U.tw.map((t, i) => `<div class="blk"><div class="bh"><b>${i + 1}-burilish</b><span class="sp"></span>${del("tw." + i, U.tw.length, 0)}</div>
      <div class="fl"><label>KIMGA</label>${seg("tw." + i + ".to", [["", "Ikkalasiga"], ["a", "Faqat 1-rolga (maxfiy)"], ["b", "Faqat 2-rolga (maxfiy)"]], t.to || "")}</div>${pair("tw." + i + ".x", "Matn")}</div>`).join("") + (U.tw.length < 12 ? `<button type="button" class="bt g sm" data-add="tw">+ Burilish qo'shish</button>` : "");
    const restTop = {}; Object.keys(U).forEach(k => { if (!["t", "d", "ra", "rb", "set", "rule", "cards", "st", "tw", "end", "va", "vb"].includes(k)) restTop[k] = U[k]; });
    const exTop = Object.keys(restTop).length ? extra(restTop, "") : "", exP2 = X.p2 ? extra(X.p2.uz, "", 1) : "";
    const st = E.hidden ? `<span class="tg n">Yashirilgan</span>` : E.st === "pub" ? `<span class="tg ok">Chiqqan</span>` : E.id && E.st ? `<span class="tg m">Qoralama</span>` : isB ? `<span class="tg m">Asl holida</span>` : `<span class="tg m">Saqlanmagan</span>`;
    M(`<div class="th"><h1><button class="bt g sm" id="sback">‹ Ro'yxat</button> ${esc(X.e)} ${esc(U.t || "Yangi senariy")} ${st}</h1></div>
      ${E.restored ? `<div class="cd" style="border-color:var(--gold)">Saqlanmagan o'zgarishlaringiz tiklandi. <button class="bt g sm" id="sdrop">Tashlab yuborish</button></div>` : ""}
      ${X.sus ? `<p class="note">🕵️ Bu «shubha» o'yini: sahnalardagi voqealar va shubha shkalasi saqlanadi. Matnlarini «Qo'shimcha matnlar» ichida tahrirlash mumkin.</p>` : ""}
      <div class="sced">
      <div class="cd"><h3>1. Asosiy</h3>
        <div class="row2">${!isB ? `<div class="fl"><label>QAYSI RO'YXATDA</label>${seg("@list", [["main", "Asosiy ro'yxat"], ["hidden", "🔒 Yashirin sahnalar"]], E.list)}${E.list === "hidden" ? `<p class="note" style="margin:6px 0 0">Faqat ilovada «Yashirin sahnalar» ochilgandan keyin ko'rinadi.</p>` : ""}</div>` : ""}
        <div class="fl"><label>BELGI (emoji)</label><input class="in" id="semo" maxlength="4" value="${esc(X.e)}" style="width:80px;font-size:22px;text-align:center"></div>
        <div class="fl"><label>FON</label>${seg("@art", Object.keys(window.ART || {}).map(k => [k, ARTN[k] || k]), X.art)}</div></div>
        ${pair("t", "Senariy nomi", { rows: 1 })}${pair("d", "Qisqa tavsif (ro'yxatda va boshida)", { rows: 3 })}${pair("ra", "1-rol (masalan: «charchagan mijoz»)", { rows: 1 })}${pair("rb", "2-rol", { rows: 1 })}
        ${U.va != null ? pair("va", "1-variant (kim qaysi rolda)", { rows: 1 }) + pair("vb", "2-variant", { rows: 1 }) : ""}</div>
      <div class="cd"><h3>2. Tayyorgarlik</h3>${pair("set", "Xonani qanday tayyorlash", { rows: 3 })}${pair("rule", "O'yin qoidasi", { rows: 2 })}</div>
      <div class="cd"><h3>3. Maxfiy kartalar — 1-rol</h3><p class="note">Har o'yinda shulardan biri tasodifan tushadi. Sherigi ko'rmaydi.</p>${cardsHtml("a")}</div>
      <div class="cd"><h3>3. Maxfiy kartalar — 2-rol</h3>${cardsHtml("b")}</div>
      <div class="cd"><h3>4. Sahnalar (${U.st.length})</h3>${E.list === "hidden" ? `<p class="note">Yashirin sahnalarda kamida 4 ta sahna bo'ladi: 4-sahna — «sevgi sahnasi», undan oldin ikkalasi ovoz beradi.</p>` : ""}${stHtml}
        ${U.st.length < 10 ? `<button type="button" class="bt g sm" data-add="st">+ Sahna qo'shish</button>` : ""}</div>
      <div class="cd"><h3>5. Burilishlar (${U.tw.length})</h3><p class="note">3-sahnada bittasi tasodifan chiqadi. «Faqat 1-rolga» — boshqasi ko'rmaydi.</p>${twHtml}</div>
      <div class="cd"><h3>6. Yakun</h3>${pair("end.soft", "Yumshoq yakun", { rows: 3 })}${pair("end.hot", "Ehtirosli yakun", { rows: 3 })}${pair("end.fail", "«Qoida yutdi» yakuni (maxfiy ibora aytilmasa)", { rows: 3 })}</div>
      ${exTop ? `<div class="cd"><h3>Qo'shimcha matnlar</h3>${exTop}</div>` : ""}
      ${exP2 ? `<div class="cd"><h3>2-qism</h3><p class="note">Bu senariyning davomi (ikkinchi kecha).</p>${exP2}</div>` : ""}
      </div>
      <div class="scbar"><div class="pvw"><small>KO'RINISH · <span id="pvl">maydonni bosing</span></small><p id="pvt"></p></div>
        <p class="err" id="serr"></p>
        <div class="acts"><button class="bt g" id="sdraft">Qoralama saqlash</button><button class="bt" id="spub">✓ Chiqarish</button>
        ${E.id && !E.fresh ? `<button class="bt g" id="scopy">⧉ Nusxa olish</button>` : ""}
        ${isB && E.o ? `<button class="bt g" id="sreset">↺ Asl holiga</button>` : ""}${isB && !E.hidden ? `<button class="bt d" id="shide">🙈 Yashirish</button>` : ""}
        ${!isB && E.id && !E.fresh ? `<button class="bt d" id="sdel">🗑 O'chirish</button>` : ""}</div></div>`);
    const mn = $("mn");
    const rer = () => { const y = window.scrollY; scEditor(); window.scrollTo(0, y); scAuto(); };
    const both = fn => ["uz", "ru"].forEach(l => fn(X[l], l));
    mn.querySelectorAll("textarea[data-p]").forEach(t => {
      const [root, l, p] = t.dataset.p.split(":");
      const obj = () => root === "P" ? X.p2[l] : X[l];
      const show = () => { $("pvl").textContent = (t.closest(".pr").querySelector("label").textContent || "") + (l === "ru" ? " · RU" : ""); $("pvt").innerHTML = scPrev(t.value); };
      t.oninput = () => { spth(obj(), p, t.value); t.classList.remove("bad"); show(); scAuto(); if (p === "t" && l === "uz") {} };
      t.onfocus = show;
    });
    mn.querySelectorAll("[data-sp]").forEach(b => b.onclick = () => {
      const p = b.dataset.sp, v = b.dataset.v;
      if (p === "@list") E.list = v; else if (p === "@art") X.art = v;
      else both(L => { if (/\.to$/.test(p)) { const o = gp(L, p.replace(/\.to$/, "")); if (v) o.to = v; else delete o.to; } else spth(L, p, v); });
      rer();
    });
    mn.querySelectorAll("[data-num]").forEach(n => n.oninput = () => { const v = Math.max(1, Math.min(30, +n.value || 1)); both(L => spth(L, n.dataset.num, v)); scAuto(); });
    $("semo").oninput = () => { X.e = $("semo").value.trim() || "🎭"; scAuto(); };
    mn.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { const p = b.dataset.del.split("."), i = +p.pop(); both(L => gp(L, p.join(".")).splice(i, 1)); rer(); });
    mn.querySelectorAll("[data-add]").forEach(b => b.onclick = () => {
      const p = b.dataset.add, mk = p === "st" ? stT : p === "tw" ? () => ({ x: "" }) : /\.ch\.o$/.test(p) ? () => ["", ""] : cardT;
      both(L => gp(L, p).push(mk())); rer();
    });
    mn.querySelectorAll("[data-chadd]").forEach(b => b.onclick = () => { both(L => { L.st[+b.dataset.chadd].ch = { q: "", o: [["", ""], ["", ""]] }; }); rer(); });
    mn.querySelectorAll("[data-chx]").forEach(b => b.onclick = () => { both(L => { delete L.st[+b.dataset.chx].ch; }); rer(); });
    $("sback").onclick = () => { RL.ed = null; roles(); };
    if ($("sdrop")) $("sdrop").onclick = () => { localStorage.removeItem(draftK(E.id || "new")); E.x = E.orig; E.restored = 0; scEditor(); };

    // Tekshiruv: bo'sh majburiy maydonlar, qavslar, sahnalar soni
    const check = () => {
      let bad = null, n = 0;
      mn.querySelectorAll("textarea[data-p]").forEach(t => {
        const v = t.value.trim(), wrong = (t.hasAttribute("data-req") && !v) || BRACE.test(v);
        t.classList.toggle("bad", wrong); if (wrong) { n++; bad = bad || t; }
      });
      if (/[{}]/.test(X.uz.t + X.ru.t)) return "Senariy nomida { } qavs ishlatilmaydi";
      const need = E.list === "hidden" ? 4 : 3;
      if (U.st.length < need) return `Kamida ${need} ta sahna kerak`;
      if (bad) { const dt = bad.closest("details"); if (dt) dt.open = true; bad.scrollIntoView({ block: "center", behavior: "smooth" }); bad.focus(); return `${n} ta maydon bo'sh yoki noto'g'ri yozilgan (qizil bilan belgilangan). Qavslar: faqat {A}, {B}, {1}, {2} yoki {v:…|…}`; }
      return "";
    };
    const clean = () => { const x = clone(X); ["uz", "ru"].forEach(l => { const L = x[l]; Object.keys(L).forEach(k => { if (typeof L[k] === "string") L[k] = L[k].trim(); }); L.cards.a.concat(L.cards.b).forEach(c => { if (!c.gs || !c.gs.trim()) delete c.gs; }); }); if (E.list === "hidden") x.hidden = 1; else delete x.hidden; return x; };
    const run = fn => async e => { const t = e.target; t.disabled = true; $("serr").textContent = ""; try { await fn(); } catch (x) { $("serr").textContent = errT(x); } t.disabled = false; };
    const save = async pub => {
      if (pub) { const e = check(); if (e) { $("serr").textContent = e; return; } }
      else if (!X.uz.t.trim()) { $("serr").textContent = "Hech bo'lmasa senariy nomini yozing"; return; }
      const id = E.id || X.id, x = clean(), j = JSON.stringify(x), o = E.o || {};
      const doc = { kind: E.kind, list: E.list, dj: j, t: ts(), st: pub ? "pub" : (o.kind === "hide" ? "draft" : o.st || "draft") };
      if (pub) doc.j = j; else if (o.j && o.kind !== "hide") doc.j = o.j;
      await db.doc("scenes/" + id).set(doc);
      if (pub) await rebuild();
      localStorage.removeItem(draftK(E.id || "new"));
      RL.docs = null; toast(pub ? "Chiqarildi ✓ — ilovada keyingi ochilishda ko'rinadi" : "Qoralama saqlandi");
      Object.assign(E, { id, o: doc, st: doc.st, fresh: 0, restored: 0, hidden: false }); X.id = id; scEditor();
    };
    $("sdraft").onclick = run(() => save(false));
    $("spub").onclick = run(() => save(true));
    if ($("scopy")) $("scopy").onclick = () => { const x = clone(X); x.id = nid(); delete x.p2; delete x.hidden; x.uz.t += " (nusxa)"; x.ru.t += " (копия)"; scOpen(null, { id: null, list: E.list, x }); toast("Nusxa ochildi — o'zgartirib, saqlang"); };
    if ($("shide")) $("shide").onclick = e => { if (!armed("sh" + E.id, e.target, "Yana bosing — yashiriladi")) return; run(async () => { await db.doc("scenes/" + E.id).set({ kind: "hide", st: "pub", t: ts() }); await rebuild(); RL.docs = null; RL.ed = null; toast("Yashirildi"); roles(); })(e); };
    if ($("sreset")) $("sreset").onclick = e => { if (!armed("sr" + E.id, e.target, "Yana bosing — barcha o'zgarishlar o'chadi")) return; run(async () => { await db.doc("scenes/" + E.id).delete(); await rebuild(); localStorage.removeItem(draftK(E.id)); RL.docs = null; RL.ed = null; toast("Asl holiga qaytarildi"); roles(); })(e); };
    if ($("sdel")) $("sdel").onclick = e => { if (!armed("sd" + E.id, e.target)) return; run(async () => { await db.doc("scenes/" + E.id).delete(); await rebuild(); localStorage.removeItem(draftK(E.id)); RL.docs = null; RL.ed = null; toast("O'chirildi"); roles(); })(e); };
  }
})();
