// Ikkimiz — hikoyalar va mutaxassisga savollar (Firebase Firestore).
//
// Anonimlik tamoyili (Firebase'da ham shunday bo'ladi):
//  - hikoya va suhbatlarda akkaunt/email saqlanmaydi;
//  - qaysi hikoya/suhbat kimniki ekanini faqat foydalanuvchining o'z qurilmasi biladi ("mine").
(function () {
  "use strict";
  const MK = "ikkimiz:mine";
  const rd = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const mine = () => Object.assign({ stories: [], contact: null, liked: [] }, rd(MK, {}));
  const rid = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), x => "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789"[x % 56]).join("");
  const now = () => Date.now();
  const clone = o => JSON.parse(JSON.stringify(o));

  // Sozlamalar: bot va mutaxassis havolalari keyin qo'yiladi
  window.CONF = { demo: false, bot: "", direct: "" };

  // NAMUNA hikoyalar — faqat ko'rinishni sinash uchun. Ishga tushirishdan oldin o'chiriladi.
  const DAY = 864e5, T0 = Date.UTC(2026, 10, 20);
  const SAMPLE = [
    { id: "S1", sample: 1, nick: "Oshiq yurak", who: 1, likes: 41, t: T0 + 6 * DAY, title: "Ikkinchi asal oyi",
      text: "Turmushimizga o'n ikki yil bo'ldi. Bir kuni sezib qoldim: biz faqat bolalar, uy va qarzlar haqida gaplashadigan bo'lib qolibmiz. Yonma-yon o'tirib, bir-birimizni ko'rmay qo'yibmiz.\n\nShunda erim bir kuni bolalarni onamnikiga olib borib qo'ydi-da, «Bugun ikkinchi asal oyimiz» dedi. Hech qayoqqa bormadik — uyda shamlar yoqdik, to'yimizdagi qo'shiqni qo'ydik va tun bo'yi xuddi yangi tanishgandek gaplashdik.\n\nO'sha kechadan keyin har oyning birinchi juma kuni biz uchun muqaddas. Telefonlar o'chiq, bolalar buvisida. O'n ikki yildan keyin uni qaytadan sevib qolish mumkin ekan." },
    { id: "S2", sample: 1, nick: "Sabrli er", who: 2, likes: 27, t: T0 + 4 * DAY, title: "Sukutdan keyin",
      text: "Bir yil davomida xotinim bilan deyarli gaplashmay yashadik. Janjal ham yo'q edi — shunchaki sovuqlik. Har kim o'z telefonida.\n\nBirinchi qadamni men qo'ydim: bir kuni kechasi unga «Senga nima yetishmayapti?» deb so'radim. U uzoq jim turdi, keyin yig'lab yubordi. «Meni eshitishing yetishmayapti», dedi.\n\nO'sha kechasi tongacha gaplashdik. Keyin mutaxassisga ham bordik — uyalmasdan aytaman, bu eng to'g'ri qarorimiz bo'ldi. Hozir har kuni kechqurun yigirma daqiqa «telefonsiz vaqt»imiz bor. Kichik narsa, lekin bizni qutqardi." },
    { id: "S3", sample: 1, nick: "Baxtli juft", who: 3, likes: 19, t: T0 + 2 * DAY, title: "Uch ming kilometr",
      text: "Turmushimizning birinchi ikki yilida erim chet elda ishladi. Har kecha video qo'ng'iroq, har kecha bir xil savollar: «Ovqatlandingmi? Charchadingmi?»\n\nKeyin bir o'yin o'ylab topdik: har kuni bir-birimizga bitta savol beramiz, lekin oddiy emas — «Bolaligingdagi eng qo'rqinchli kuning qaysi?», «Mendan nimani hali bilmaysan deb o'ylaysan?». Ikki yil ichida bir-birimizni yaqindan turib bilmaganchalik yaxshi bilib oldik.\n\nU qaytgan kuni aeroportda bir-birimizga birinchi bo'lib nima dedik, bilasizmi? «Bugungi savolim tayyor.»" },
    { id: "S4", sample: 1, nick: "Shirin xotin", who: 1, likes: 33, t: T0 + DAY, title: "Yigirma yildan keyin raqs",
      text: "To'yimizda erim raqs tushishdan bosh tortgan edi — uyalgan. Yigirma yil davomida hazillashib eslatib yurdim.\n\nKumush to'yimiz kuni uyga kirsam, chiroqlar o'chiq, faqat bitta sham va o'sha to'yimizdagi qo'shiq. Erim qo'lini cho'zib: «Yigirma yil mashq qildim», dedi. Aslida bir oy davomida yashirincha video darslardan o'rgangan ekan.\n\nQadamlari baribir chalkash edi. Lekin men umrimda bunday chiroyli raqsni ko'rmaganman." },
    { id: "S5", sample: 1, nick: "Тёплые ладони", who: 1, likes: 12, t: T0, title: "Записка в кармане",
      text: "Мы женаты девять лет. Однажды утром муж нашёл в кармане куртки мою записку: «Сегодня вечером я твоя. Без телефонов». Весь день он писал мне, что не может думать ни о чём другом.\n\nТеперь это наша традиция: раз в неделю кто-то из нас прячет записку. Иногда смешную, иногда очень нежную. Оказалось, ожидание — это половина удовольствия." }
  ];
  const ms = v => (v && v.toMillis ? v.toMillis() : +v || 0);
  const pub = (s, m) => ({ id: s.id, sample: !!s.sample, nick: s.nick, who: s.who, title: s.title, text: s.text, t: ms(s.pubT || s.t), likes: (s.likes || 0) + (s.sample && m.liked.includes(s.id) ? 1 : 0), liked: m.liked.includes(s.id) });

  // Firebase ulanishi (pair.js bilan umumiy); internet bo'lmasa — xato, ekranlar buni ko'taradi
  let F = null;
  const X = () => F || (F = window.FBX.ready().then(o => { o.ts = () => o.fb.firestore.FieldValue.serverTimestamp(); o.inc = n => o.fb.firestore.FieldValue.increment(n); return o; }).catch(e => { F = null; throw e; }));
  const st = (o, id) => o.db.collection("stories").doc(id), th = (o, id) => o.db.collection("threads").doc(id);
  async function addMsg(o, tid, f, x, k) {
    const b = o.db.batch();
    b.set(th(o, tid).collection("msgs").doc(), { f, x: String(x).slice(0, 4000), k: k || "", t: o.ts() });
    b.update(th(o, tid), f === "u" ? { t: o.ts(), na: o.inc(1) } : { t: o.ts(), nu: o.inc(1) });
    await b.commit();
  }
  const msgs = async (o, tid) => (await th(o, tid).collection("msgs").orderBy("t").limit(300).get()).docs.map(d => { const m = d.data(); return { f: m.f, x: m.x, k: m.k || "", t: ms(m.t) }; });

  window.BE = {
    demo: false,
    // ---- O'qish ----
    async published() {
      const m = mine(); let list = [];
      try { const o = await X(); list = (await o.db.collection("stories").where("st", "==", "pub").limit(300).get()).docs.map(d => pub(Object.assign({ id: d.id }, d.data()), m)); } catch (e) {}
      return SAMPLE.map(s => pub(s, m)).concat(list).sort((a, b) => b.t - a.t);
    },
    async like(id) {
      const m = mine(), on = !m.liked.includes(id);
      if (!SAMPLE.some(s => s.id === id)) { const o = await X(); await st(o, id).update({ likes: o.inc(on ? 1 : -1) }); }
      m.liked = on ? m.liked.concat(id) : m.liked.filter(x => x !== id); wr(MK, m); return on;
    },
    async report(id) { if (SAMPLE.some(s => s.id === id)) return; const o = await X(); await o.db.collection("reports").add({ sid: id, t: o.ts() }); },
    // ---- Yozish ----
    async submit(f, id) {
      const o = await X(), m = mine(), data = { nick: String(f.nick || "").slice(0, 40), who: +f.who || 0, title: String(f.title || "").slice(0, 120), text: String(f.text || "").slice(0, 8000) };
      if (id) {
        await st(o, id).update(Object.assign(data, { st: "pend", reason: "", t: o.ts() }));
        const s = (await st(o, id).get()).data(); await addMsg(o, s.tid, "u", "✏️ Hikoya tuzatildi va qayta yuborildi.", "fix"); return id;
      }
      const sid = rid(20), tid = rid(20), b = o.db.batch();
      b.set(th(o, tid), { kind: "story", sid, t: o.ts(), nu: 0, na: 0 });
      b.set(st(o, sid), Object.assign(data, { st: "pend", likes: 0, t: o.ts(), tid }));
      await b.commit();
      m.stories.push(sid); wr(MK, m); return sid;
    },
    async mine() {
      const m = mine(); if (!m.stories.length) return [];
      const o = await X(), out = [];
      for (const id of m.stories) {
        const d = await st(o, id).get(); if (!d.exists) continue;
        const s = Object.assign({ id }, d.data()), t = await th(o, s.tid).get();
        out.push({ id, nick: s.nick, who: s.who, title: s.title, text: s.text, st: s.st, reason: s.reason || "", del: !!s.del, tid: s.tid, t: ms(s.t), likes: s.likes || 0, unread: t.exists ? t.data().nu || 0 : 0 });
      }
      return out.sort((a, b) => b.t - a.t);
    },
    async delReq(id) {
      const o = await X(), d = await st(o, id).get(); if (!d.exists || d.data().del) return;
      await st(o, id).update({ del: true }); await addMsg(o, d.data().tid, "u", "🗑 Iltimos, hikoyamni o'chiring.", "del");
    },
    // ---- Suhbatlar ----
    async contact() {
      const m = mine(); if (m.contact && m.contact.length === 20) return m.contact;
      const o = await X(), tid = rid(20);
      await th(o, tid).set({ kind: "contact", t: o.ts(), nu: 0, na: 0 });
      m.contact = tid; wr(MK, m); return tid;
    },
    async thread(tid) {
      const o = await X(), r = await msgs(o, tid);
      try { await th(o, tid).update({ nu: 0 }); } catch (e) {}
      return r;
    },
    async send(tid, x) {
      const o = await X(), t = await th(o, tid).get(); if (!t.exists || t.data().blocked) return false;
      await addMsg(o, tid, "u", x); return true;
    },
    // O'qilmagan javoblar: hikoya yoki savol yubormagan odam uchun serverga umuman ulanmaydi
    async unread() {
      const m = mine(), tids = [];
      if (!m.stories.length && !m.contact) return 0;
      try {
        const o = await X();
        for (const id of m.stories) { const d = await st(o, id).get(); if (d.exists) tids.push(d.data().tid); }
        if (m.contact) tids.push(m.contact);
        let n = 0; for (const t of tids) { const d = await th(o, t).get(); if (d.exists) n += d.data().nu || 0; }
        return n;
      } catch (e) { return 0; }
    },
    samples: () => clone(SAMPLE)
  };
})();
