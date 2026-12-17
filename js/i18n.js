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
    offline: "Internetsiz ham ishlaydi",
    pickGame: "O'yinni tanlang",
    g_main: "Sevgi kartalari", gd_main: "Harakatlar, buyruqlar va pozalar",
    g_blind: "Ko'z bog'lash", gd_blind: "Biringizning ko'zi bog'liq",
    limitsBtn: "Chegaralar va o'z kartalarim",
    limitsSub: "Faqat ikkalangizga ma'qul narsalarni yoqiq qoldiring. O'chirilgan mavzudagi kartalar chiqmaydi.",
    limits: "Chegaralar",
    lim_oral: "Og'iz bilan erkalash", lim_tongue: "Til bilan erkalash", lim_tie: "Qo'llarni bog'lash",
    lim_ice: "Muz", lim_strip: "Echinish va raqs", lim_dom: "Hukmronlik o'yinlari",
    lim_stand: "Tik turgan pozalar", lim_self: "O'zini erkalash",
    myCards: "O'z kartalarim",
    cardPh: "Kartangiz matni… Masalan: Birinchi uchrashuvingizni eslab, o'sha kunni bir-biringizga aytib bering.",
    addCard: "Qo'shish",
    noMine: "Hali o'z kartangiz yo'q.",
    favNote: "Sevimlilar: <b>{n}</b> ta",
    banNote: "“Bizga emas”: <b>{n}</b> ta",
    reset: "Tiklash",
    favA: "Sevimlilarga qo'shish",
    banA: "Bizga emas",
    favOn: "Sevimlilarga qo'shildi — ko'proq chiqadi",
    favOff: "Sevimlilardan olindi",
    banSure: "Yana bosing — bu karta boshqa chiqmaydi",
    banDone: "Bu karta boshqa chiqmaydi",
    emptyPool: "Bu sozlamalarda karta qolmadi. Chegaralarni tekshiring.",
    del: "O'chirish",
    mine: "O'z kartam",
    g_qa: "Savol-javob", gd_qa: "Bir-biringizni yanada yaqinroq bilish",
    g_dice: "Zar", gd_dice: "Harakat, joy va vaqt — tasodifan",
    g_wheel: "Sevgi g'ildiragi", gd_wheel: "Aylantiring — nima chiqsa, shuni bajaring",
    startQa: "Savol kartasini torting", startDice: "Zarlarni tashlang", startWheel: "G'ildirakni aylantiring",
    drawDice: "Zarni<br>tashlash", drawWheel: "Aylan\u00ADtirish",
    music: "Fon musiqasi", m_off: "O'chiq", m_rain: "Yomg'ir", m_sea: "Dengiz", m_fire: "Gulxan", m_pad: "Mayin kuy",
    g_massage: "Massaj", gd_massage: "Qadam-baqadam, taymer bilan · 20 daqiqa",
    g_guide: "Yaqinlik qo'llanmasi", gd_guide: "Er-xotin uchun 6 bosqich, shoshilmasdan",
    gStart: "Boshlash", gNext: "Keyingi", gFinish: "Yakunlash", gAgain: "Qaytadan",
    gPause: "Pauza", gResume: "Davom ettirish", gNoTimer: "Taymersiz — o'z vaqtingizda",
    gImportant: "Muhim", gThanks: "Tamom",
    massTurn: "Massaj: <b>{a}</b> → <b>{b}</b>", guideTurn: "<b>{a}</b> va <b>{b}</b>",
    home: "Bosh sahifa", cont: "Davom etish", step: "qadam", today: "Bugun siz uchun",
    tdGame: "Bugungi o'yin", tdGuide: "Bugungi qo'llanma", tdQ: "Kun savoli",
    gGames: "O'yinlar", gGuides: "Qo'llanmalar", gUs: "Biz uchun",
    gd_limits: "Chegaralar, sevimlilar va o'z kartalaringiz",
    hello: "Xush kelibsiz, <b>{a}</b> va <b>{b}</b>", moodSoft: "🌸 Romantik", moodHot: "🔥 Olovli",
    nights: "<b>{n}</b> kecha birga", litToday: "Bugungi sham yondi", litNot: "Bugun o'ynasangiz, yangi sham yonadi",
    whoAmI: "Bu telefon kimniki?", meHusband: "Men — erman", meWife: "Men — xotinman",
    meNote: "Ikki telefonni ulaganda kerak bo'ladi. Keyin sozlamalardan o'zgartirish mumkin.",
    startApp: "Boshlash", thisPhone: "Bu telefon egasi",
    volume: "Ovoz balandligi", dA: "Harakat", dP: "Joy", dT: "Vaqt",
    musicNote: "Telefoningizdagi o'z musiqangizni ham yoqishingiz mumkin — Ikkimiz uni to'xtatmaydi."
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
    offline: "Работает без интернета",
    pickGame: "Выберите игру",
    g_main: "Карты любви", gd_main: "Действия, задания и позы",
    g_blind: "Повязка", gd_blind: "У одного завязаны глаза",
    limitsBtn: "Границы и мои карты",
    limitsSub: "Оставьте включённым только то, что нравится вам обоим. Карты с выключенными темами не выпадут.",
    limits: "Границы",
    lim_oral: "Оральные ласки", lim_tongue: "Ласки языком", lim_tie: "Связывание рук",
    lim_ice: "Лёд", lim_strip: "Раздевание и танец", lim_dom: "Игры во власть",
    lim_stand: "Позы стоя", lim_self: "Ласки себя",
    myCards: "Мои карты",
    cardPh: "Текст вашей карты… Например: Вспомните ваше первое свидание и расскажите друг другу о том дне.",
    addCard: "Добавить",
    noMine: "Своих карт пока нет.",
    favNote: "Избранное: <b>{n}</b>",
    banNote: "«Не для нас»: <b>{n}</b>",
    reset: "Сбросить",
    favA: "В избранное",
    banA: "Не для нас",
    favOn: "В избранном — будет выпадать чаще",
    favOff: "Убрано из избранного",
    banSure: "Нажмите ещё раз — эта карта больше не выпадет",
    banDone: "Эта карта больше не выпадет",
    emptyPool: "При этих настройках карт не осталось. Проверьте границы.",
    del: "Удалить",
    mine: "Моя карта",
    g_qa: "Вопрос-ответ", gd_qa: "Узнать друг друга ещё ближе",
    g_dice: "Кубики", gd_dice: "Действие, место и время — случайно",
    g_wheel: "Колесо любви", gd_wheel: "Крутите — что выпадет, то и делайте",
    startQa: "Вытяните карту с вопросом", startDice: "Бросьте кубики", startWheel: "Крутите колесо",
    drawDice: "Бросить<br>кубики", drawWheel: "Крутить",
    music: "Фоновая музыка", m_off: "Выкл", m_rain: "Дождь", m_sea: "Море", m_fire: "Камин", m_pad: "Мелодия",
    g_massage: "Массаж", gd_massage: "Шаг за шагом, с таймером · 20 минут",
    g_guide: "Путеводитель близости", gd_guide: "6 этапов для супругов, без спешки",
    gStart: "Начать", gNext: "Далее", gFinish: "Завершить", gAgain: "Заново",
    gPause: "Пауза", gResume: "Продолжить", gNoTimer: "Без таймера — в своём темпе",
    gImportant: "Важно", gThanks: "Готово",
    massTurn: "Массаж: <b>{a}</b> → <b>{b}</b>", guideTurn: "<b>{a}</b> и <b>{b}</b>",
    home: "Главная", cont: "Продолжить", step: "шаг", today: "Сегодня для вас",
    tdGame: "Игра дня", tdGuide: "Путеводитель дня", tdQ: "Вопрос дня",
    gGames: "Игры", gGuides: "Путеводители", gUs: "Для нас",
    gd_limits: "Границы, избранное и свои карты",
    hello: "Добро пожаловать, <b>{a}</b> и <b>{b}</b>", moodSoft: "🌸 Романтика", moodHot: "🔥 Страсть",
    nights: "Вечеров вместе: <b>{n}</b>", litToday: "Сегодняшняя свеча зажжена", litNot: "Сыграйте сегодня — зажжётся новая свеча",
    whoAmI: "Чей это телефон?", meHusband: "Я — муж", meWife: "Я — жена",
    meNote: "Понадобится при соединении двух телефонов. Можно изменить в настройках.",
    startApp: "Начать", thisPhone: "Владелец телефона",
    volume: "Громкость", dA: "Действие", dP: "Место", dT: "Время",
    musicNote: "Можно включить и свою музыку на телефоне — Ikkimiz её не остановит."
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
