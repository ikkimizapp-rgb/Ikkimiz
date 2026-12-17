// Ikkimiz — server bilan ishlash qatlami.
// Hozir NAMUNA rejimi: "server" shu brauzerning xotirasida (localStorage).
// Firebase ulanganda faqat shu fayl almashtiriladi — ekranlar va admin panel o'zgarmaydi.
//
// Anonimlik tamoyili (Firebase'da ham shunday bo'ladi):
//  - hikoya va suhbatlarda akkaunt/email saqlanmaydi;
//  - qaysi hikoya/suhbat kimniki ekanini faqat foydalanuvchining o'z qurilmasi biladi ("mine").
(function () {
  "use strict";
  const K = "ikkimiz:be", MK = "ikkimiz:mine";
  const rd = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const db = () => Object.assign({ stories: [], threads: {}, reports: [], likes: {} }, rd(K, {}));
  const mine = () => Object.assign({ stories: [], contact: null, liked: [] }, rd(MK, {}));
  const rid = n => { let s = ""; while (s.length < n) s += Math.random().toString(36).slice(2).toUpperCase(); return s.slice(0, n); };
  const now = () => Date.now();
  const clone = o => JSON.parse(JSON.stringify(o));

  // Sozlamalar: bot va mutaxassis havolalari keyin qo'yiladi
  window.CONF = { demo: true, bot: "", direct: "" };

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
  const sampleLikes = (d, s) => s.likes + (d.likes[s.id] || 0);
  const pub = (d, s, m) => ({ id: s.id, sample: !!s.sample, nick: s.nick, who: s.who, title: s.title, text: s.text, t: s.pubT || s.t, likes: s.sample ? sampleLikes(d, s) : (s.likes || 0), liked: m.liked.includes(s.id) });

  function addMsg(d, tid, f, x, k) {
    const th = d.threads[tid]; if (!th) return;
    th.msgs.push({ f, x, k: k || "", t: now() }); th.t = now();
    if (f === "u") th.na = (th.na || 0) + 1; else th.nu = (th.nu || 0) + 1;
  }

  window.BE = {
    demo: true,
    // ---- O'qish ----
    async published() {
      const d = db(), m = mine();
      return SAMPLE.map(s => pub(d, s, m)).concat(d.stories.filter(s => s.st === "pub").map(s => pub(d, s, m))).sort((a, b) => b.t - a.t);
    },
    async like(id) {
      const d = db(), m = mine(), on = !m.liked.includes(id);
      m.liked = on ? m.liked.concat(id) : m.liked.filter(x => x !== id);
      const s = d.stories.find(x => x.id === id);
      if (s) s.likes = Math.max(0, (s.likes || 0) + (on ? 1 : -1)); else d.likes[id] = (d.likes[id] || 0) + (on ? 1 : -1);
      wr(K, d); wr(MK, m); return on;
    },
    async report(id) { const d = db(); d.reports.push({ id, t: now() }); wr(K, d); },
    // ---- Yozish ----
    async submit(f, id) {
      const d = db(), m = mine(), data = { nick: f.nick, who: f.who || 0, title: f.title || "", text: f.text };
      let s = id && d.stories.find(x => x.id === id);
      if (s) { Object.assign(s, data, { st: "pend", reason: "", t: now() }); addMsg(d, s.tid, "u", "✏️ Hikoya tuzatildi va qayta yuborildi.", "fix"); }
      else {
        s = Object.assign({ id: rid(6), tid: rid(4), st: "pend", likes: 0, t: now() }, data);
        d.stories.push(s); d.threads[s.tid] = { kind: "story", sid: s.id, msgs: [], nu: 0, na: 0, t: now() };
        m.stories.push(s.id); wr(MK, m);
      }
      wr(K, d); return s.id;
    },
    async mine() {
      const d = db(), m = mine();
      return m.stories.map(id => d.stories.find(s => s.id === id)).filter(Boolean)
        .map(s => Object.assign(clone(s), { unread: (d.threads[s.tid] || {}).nu || 0 })).sort((a, b) => b.t - a.t);
    },
    async delReq(id) {
      const d = db(), s = d.stories.find(x => x.id === id); if (!s || s.del) return;
      s.del = true; addMsg(d, s.tid, "u", "🗑 Iltimos, hikoyamni o'chiring.", "del"); wr(K, d);
    },
    // ---- Suhbatlar ----
    async contact() {
      const d = db(), m = mine();
      if (m.contact && d.threads[m.contact]) return m.contact;
      const tid = rid(4); d.threads[tid] = { kind: "contact", msgs: [], nu: 0, na: 0, t: now() };
      m.contact = tid; wr(K, d); wr(MK, m); return tid;
    },
    async thread(tid) {
      const d = db(), th = d.threads[tid]; if (!th) return [];
      th.nu = 0; wr(K, d); return clone(th.msgs);
    },
    async send(tid, x) {
      const d = db(), th = d.threads[tid]; if (!th || th.blocked) return false;
      addMsg(d, tid, "u", x); wr(K, d); return true;
    },
    async unread() {
      const d = db(), m = mine(); let n = 0;
      for (const id of m.stories) { const s = d.stories.find(x => x.id === id); if (s && d.threads[s.tid]) n += d.threads[s.tid].nu || 0; }
      if (m.contact && d.threads[m.contact]) n += d.threads[m.contact].nu || 0;
      return n;
    },
    // ---- Admin (Firebase'da faqat admin akkaunti uchun ruxsat beriladi) ----
    admin: {
      async all() { return clone(db()); },
      async save(id, f) { const d = db(), s = d.stories.find(x => x.id === id); if (s) Object.assign(s, f); wr(K, d); },
      async approve(id, f) {
        const d = db(), s = d.stories.find(x => x.id === id); if (!s) return;
        Object.assign(s, f || {}, { st: "pub", pubT: now(), reason: "" }); addMsg(d, s.tid, "a", "✅ Hikoyangiz chiqdi. Rahmat!", "ok"); wr(K, d);
      },
      async reject(id, reason) {
        const d = db(), s = d.stories.find(x => x.id === id); if (!s) return;
        s.st = "rej"; s.reason = reason; addMsg(d, s.tid, "a", reason, "rej"); wr(K, d);
      },
      async remove(id) {
        const d = db(), s = d.stories.find(x => x.id === id); if (!s) return;
        s.st = "gone"; addMsg(d, s.tid, "a", "🗑 Hikoyangiz o'chirildi.", "gone");
        d.reports = d.reports.filter(r => r.id !== id); wr(K, d);
      },
      async reply(tid, x) { const d = db(); if (!d.threads[tid]) return; addMsg(d, tid, "a", x); d.threads[tid].na = 0; wr(K, d); },
      async seen(tid) { const d = db(); if (d.threads[tid]) { d.threads[tid].na = 0; wr(K, d); } },
      async block(tid, v) { const d = db(); if (d.threads[tid]) { d.threads[tid].blocked = !!v; wr(K, d); } },
      async dismiss(id) { const d = db(); d.reports = d.reports.filter(r => r.id !== id); wr(K, d); },
      samples: () => clone(SAMPLE)
    }
  };
})();
