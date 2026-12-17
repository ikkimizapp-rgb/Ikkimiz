// Ikkimiz — interfeys matnlari va lotin → kirill o'girgich.
(function () {
  const uz = {
    tagline: "Faqat ikkimiz uchun",
    tabMain: "Sevgi kartalari",
    tabBlind: "Ko'z bog'lash",
    settings: "Sozlamalar",
    subMain: "Ismlar va o'yin sozlamalari.",
    subBlind: "Kimning ko'zi bog'liqligini tanlang. Kartalar ko'zi ochiq kishiga beriladi.",
    lang: "Til",
    husband: "Er ismi",
    wife: "Xotin ismi",
    defHusband: "Azizim",
    defWife: "Jonim",
    who: "Kartalarni kim bajaradi?",
    byTurn: "Navbat bilan",
    blindWho: "Kimning ko'zi bog'liq?",
    order: "Kartalar tartibi",
    random: "Tasodifiy",
    softToHot: "Yumshoqdan qizg'inga",
    timer: "Taymer",
    sound: "Ovoz",
    on: "Yoqilgan",
    off: "O'chirilgan",
    calNote: "Bugun: <b>{n}</b> ta karta · Hali ko'rilmagan: <b>{m}</b> ta",
    calClear: "Xotirani tozalash",
    calSure: "Aniqmi? Yana bosing",
    calDone: "Tozalandi",
    done: "Tayyor",
    privacy: "Maxfiylik",
    turn: "Navbat: <b>{a}</b>",
    fixed: "Kartalar: <b>{a}</b> uchun",
    blindTurn: "Buyruqlar: <b>{a}</b>ga · ko'zi bog'liq: <b>{b}</b>",
    draw: "Karta<br>tortish",
    skip: "O'tkazish",
    timerGo: "Taymer ▶",
    timerStop: "To'xtatish ■",
    timerMinus: "Vaqtni kamaytirish",
    timerPlus: "Vaqtni oshirish",
    startMain: "Karta tortish tugmasini bosing",
    startBlind: "Kimning ko'zi bog'liqligini sozlamalarda tanlang, ko'zini bog'lang va karta torting.",
    gateText: "Bu ilova faqat 18 yoshdan katta, turmush qurgan juftliklar uchun. Unda yaqinlikka oid matnlar bor.",
    gateYes: "Tasdiqlayman",
    gateNo: "Chiqish",
    gateBye: "Tushunarli. Sahifani yopishingiz mumkin.",
    gatePrivacy: "Ma'lumotlaringiz faqat shu telefonda qoladi.",
    offline: "Internetsiz ham ishlaydi"
  };

  const ru = {
    tagline: "Только для нас двоих",
    tabMain: "Карты любви",
    tabBlind: "Повязка",
    settings: "Настройки",
    subMain: "Имена и настройки игры.",
    subBlind: "Выберите, у кого завязаны глаза. Карты — для того, кто видит.",
    lang: "Язык",
    husband: "Имя мужа",
    wife: "Имя жены",
    defHusband: "Любимый",
    defWife: "Любимая",
    who: "Кто выполняет карты?",
    byTurn: "По очереди",
    blindWho: "У кого завязаны глаза?",
    order: "Порядок карт",
    random: "Случайно",
    softToHot: "От нежного к страстному",
    timer: "Таймер",
    sound: "Звук",
    on: "Вкл",
    off: "Выкл",
    calNote: "Сегодня: <b>{n}</b> · Ещё не видели: <b>{m}</b>",
    calClear: "Очистить память",
    calSure: "Точно? Нажмите ещё раз",
    calDone: "Очищено",
    done: "Готово",
    privacy: "Конфиденциальность",
    turn: "Очередь: <b>{a}</b>",
    fixed: "Карты для: <b>{a}</b>",
    blindTurn: "Задания: <b>{a}</b> · глаза завязаны: <b>{b}</b>",
    draw: "Тянуть<br>карту",
    skip: "Пропустить",
    timerGo: "Таймер ▶",
    timerStop: "Стоп ■",
    timerMinus: "Меньше времени",
    timerPlus: "Больше времени",
    startMain: "Нажмите «Тянуть карту»",
    startBlind: "Выберите в настройках, у кого завязаны глаза, завяжите их и тяните карту.",
    gateText: "Это приложение только для супружеских пар старше 18 лет. В нём есть интимные тексты.",
    gateYes: "Подтверждаю",
    gateNo: "Выйти",
    gateBye: "Понятно. Можете закрыть страницу.",
    gatePrivacy: "Ваши данные остаются только на этом телефоне.",
    offline: "Работает без интернета"
  };

  // O'zbek lotin → kirill. Tutuq belgisi va o', g' ning barcha yozilishlari hisobga olingan.
  const AP = "'\u2018\u2019\u02BB\u02BC`";
  const MAP = {
    a: "а", b: "б", d: "д", e: "е", f: "ф", g: "г", h: "ҳ", i: "и", j: "ж", k: "к", l: "л",
    m: "м", n: "н", o: "о", p: "п", q: "қ", r: "р", s: "с", t: "т", u: "у", v: "в", x: "х",
    y: "й", z: "з", c: "с"
  };
  function toCyr(text) {
    let out = "";
    const isL = ch => /[a-zA-Z]/.test(ch);
    const isAp = ch => ch !== "" && AP.includes(ch);
    for (let i = 0; i < text.length; i++) {
      const c = text[i], lc = c.toLowerCase(), up = c !== lc, n = text[i + 1] || "", ln = n.toLowerCase();
      const prev = text[i - 1] || "";
      const cap = s => (up ? s[0].toUpperCase() + s.slice(1) : s);
      const wordStart = !isL(prev) && !isAp(prev);
      if (!/[a-z]/.test(lc)) {
        if (isAp(c) && isL(prev) && isL(n)) { out += "ъ"; continue; }
        out += c; continue;
      }
      if ((lc === "o" || lc === "g") && isAp(n)) { out += cap(lc === "o" ? "ў" : "ғ"); i++; continue; }
      if (lc === "s" && ln === "h") { out += cap("ш"); i++; continue; }
      if (lc === "c" && ln === "h") { out += cap("ч"); i++; continue; }
      if (lc === "y" && ln === "o" && !isAp(text[i + 2] || "")) { out += cap("ё"); i++; continue; }
      if (lc === "y" && ln === "u") { out += cap("ю"); i++; continue; }
      if (lc === "y" && ln === "a") { out += cap("я"); i++; continue; }
      if (lc === "y" && ln === "e") { out += cap("е"); i++; continue; }
      if (lc === "e" && wordStart) { out += cap("э"); continue; }
      out += cap(MAP[lc] || lc);
    }
    return out;
  }

  // Kirill versiyasi lotindan avtomatik o'giriladi. <b> kabi teglar o'girilmaydi.
  const cyrHtml = s => s.split(/(<[^>]+>|\{[a-z]+\})/).map(p => (p.startsWith("<") || p.startsWith("{") ? p : toCyr(p))).join("");
  const uzc = Object.fromEntries(Object.entries(uz).map(([k, v]) => [k, cyrHtml(v)]));

  window.I18N = { uz, "uz-cyrl": uzc, ru };
  window.toCyr = toCyr;
})();
