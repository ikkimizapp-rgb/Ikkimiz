// Ikkimiz — B guruhi o'yinlari uchun matnlar: savol-javob, zar, g'ildirak
// {a} — navbatdagi odam, {b} — sherigi; ruscha {b:его|её} — sherik jinsiga qarab
(function () {
  const Q = [
    [1, "{b}ni birinchi ko'rganingizda nimani o'ylagansiz?", "Что вы подумали, когда впервые увидели {b:его|её}?"],
    [1, "Birga o'tgan eng baxtli kuningiz qaysi?", "Какой ваш самый счастливый день вместе?"],
    [1, "{b}ning qaysi odati sizga eng yoqadi?", "Какая {b:его|её} привычка нравится вам больше всего?"],
    [1, "{b} bilan bo'lgan eng kulgili lahzangiz qaysi?", "Какой момент с {b:ним|ней} был самым смешным?"],
    [1, "Qaysi qo'shiq sizga {b}ni eslatadi?", "Какая песня напоминает вам о {b:нём|ней}?"],
    [1, "{b} bilan qayerga sayohat qilishni orzu qilasiz?", "Куда вы мечтаете поехать вместе с {b:ним|ней}?"],
    [1, "{b}ning qaysi gapi hali ham yodingizda?", "Какие {b:его|её} слова вы до сих пор помните?"],
    [1, "{b}ga hali aytmagan bitta minnatdorchiligingizni ayting.", "Скажите {b:ему|ей} одно «спасибо», которое ещё не говорили."],
    [1, "Bir so'z bilan: {b} siz uchun kim?", "Одним словом: кто {b:он|она} для вас?"],
    [1, "Birinchi o'pichingizni eslang — u qanday bo'lgan?", "Вспомните ваш первый поцелуй — каким он был?"],
    [2, "{b}ning qaysi kiyimi sizni eng ko'p hayajonlantiradi?", "Какая {b:его|её} одежда волнует вас больше всего?"],
    [2, "{b} sizga qanday qarasa, yuragingiz tez ura boshlaydi?", "Какой {b:его|её} взгляд заставляет ваше сердце биться чаще?"],
    [2, "{b}ning tanasida eng yoqtirgan joyingiz qaysi?", "Какое место на {b:его|её} теле нравится вам больше всего?"],
    [2, "Qaysi teginish sizni darhol eritadi?", "Какое прикосновение мгновенно вас растапливает?"],
    [2, "Orzuyingizdagi romantik kechani tasvirlab bering.", "Опишите ваш идеальный романтический вечер."],
    [2, "{b}ning qaysi hidi sizga eng yoqadi?", "Какой {b:его|её} запах нравится вам больше всего?"],
    [2, "{b}ni qachon eng kuchli sog'ingansiz?", "Когда вы скучали по {b:нему|ней} сильнее всего?"],
    [2, "{b}dan qanday erkalash so'zlarini eshitishni xohlaysiz?", "Какие ласковые слова вы хотите слышать от {b:него|неё}?"],
    [2, "Qaysi kechamizni yana takrorlashni xohlardingiz?", "Какой наш вечер вы хотели бы повторить?"],
    [2, "{b} qaysi lahzada sizga eng jozibali ko'ringan?", "В какой момент {b:он|она} казал{b:ся|ась} вам самым привлекательным?"],
    [3, "Hozir {b}dan nimani xohlaysiz?", "Чего вы сейчас хотите от {b:него|неё}?"],
    [3, "Hali birga sinab ko'rmagan, lekin qiziqtiradigan bitta narsani ayting.", "Назовите одну вещь, которую вы ещё не пробовали вместе, но хотели бы."],
    [3, "{b}ning qaysi harakati sizni eng ko'p yondiradi?", "Какое {b:его|её} движение заводит вас больше всего?"],
    [3, "Eng ehtirosli tushingizni {b}ga aytib bering.", "Расскажите {b:ему|ей} свой самый страстный сон."],
    [3, "Qaysi pozani eng ko'p yoqtirasiz va nega?", "Какую позу вы любите больше всего и почему?"],
    [3, "Kunning qaysi vaqtida {b}ni eng ko'p xohlaysiz?", "В какое время дня вы желаете {b:его|её} сильнее всего?"],
    [3, "Bugun kechqurun {b}ni qanday kiyimda ko'rishni xohlardingiz?", "В чём вы хотели бы увидеть {b:его|её} сегодня вечером?"],
    [3, "Sizni eng ko'p hayajonlantiradigan so'zni {b}ning qulog'iga pichirlang.", "Прошепчите {b:ему|ей} на ушко слово, которое заводит вас больше всего."],
    [3, "Eng unutilmas yaqinlik lahzamiz qaysi?", "Какой наш самый незабываемый момент близости?"],
    [3, "{b}ga bu kecha uchun bitta istagingizni ayting.", "Скажите {b:ему|ей} одно своё желание на эту ночь."]
  ];
  Q.forEach(([l, uz, ru], i) => window.CARDS.push({ id: "q" + String(i + 1).padStart(2, "0"), s: "qa", l, uz, ru }));

  // Zar: harakat × joy × vaqt
  // [to'liq uz, to'liq ru, kubikdagi qisqa uz, qisqa ru]
  window.DICE = {
    act: [["o'ping", "Поцелуйте", "O'pish", "Поцелуй"], ["erkalang", "Ласкайте", "Erkalash", "Ласка"], ["yengil tishlang", "Слегка покусайте", "Tishlash", "Укус"], ["barmoq uchlari bilan silang", "Погладьте кончиками пальцев", "Silash", "Пальцы"], ["lablaringiz bilan erkalang", "Ласкайте губами", "Lablar", "Губы"], ["nafasingiz bilan isiting", "Согрейте дыханием", "Nafas", "Дыхание"]],
    part: [["bo'ynini", "шею", "Bo'yin", "Шея"], ["qulog'ini", "ушко", "Quloq", "Ушко"], ["lablarini", "губы", "Lab", "Губы"], ["yelkalarini", "плечи", "Yelka", "Плечи"], ["ko'ksini", "грудь", "Ko'ks", "Грудь"], ["qornini", "живот", "Qorin", "Живот"], ["belini", "поясницу", "Bel", "Поясница"], ["sonlarini", "бёдра", "Son", "Бёдра"], ["kaftlarini", "ладони", "Kaft", "Ладони"], ["orqasini", "спину", "Orqa", "Спина"]],
    time: [["20 soniya", "20 секунд", "20 son.", "20 сек"], ["1 daqiqa", "1 минуту", "1 daq.", "1 мин"], ["2 daqiqa", "2 минуты", "2 daq.", "2 мин"]]
  };

  // G'ildirak: [qisqa nom uz, ru, to'liq vazifa uz, ru]
  window.WHEEL = [
    ["O'pich", "Поцелуй", "{a}, {b}ni bir daqiqa ehtiros bilan o'ping.", "{a}, страстно целуйте {b:его|её} целую минуту."],
    ["Massaj", "Массаж", "{a} {b}ga 3 daqiqa massaj qiladi.", "{a} делает {b:ему|ей} массаж 3 минуты."],
    ["Kiyim", "Одежда", "{a} bitta kiyimini yechadi.", "{a} снимает одну вещь."],
    ["Pichirlash", "Шёпот", "{a}, {b}ning qulog'iga eng ehtirosli istagingizni pichirlang.", "{a}, прошепчите {b:ему|ей} на ушко самое страстное желание."],
    ["Raqs", "Танец", "{a} {b} uchun bitta qo'shiqda raqs qiladi.", "{a} танцует для {b:него|неё} одну песню."],
    ["Erkalash", "Ласка", "{b} qayerni erkalashni aytadi — {a} bajaradi.", "{b} говорит, где ласкать, — {a} выполняет."],
    ["Poza", "Поза", "{a} keyingi pozani tanlaydi.", "{a} выбирает следующую позу."],
    ["Istak", "Желание", "{b} bitta istak aytadi — {a} bajaradi.", "{b} загадывает желание — {a} исполняет."]
  ];
})();

// ---- Ikki yurak — bir javob: holatlar ro'yxati. t — chegaralardagi mavzu (rad etilsa, shu mavzu o'chiriladi) ----
window.MATCH = [
  ["Uzoq o'pishlar", "Долгие поцелуи"], ["Sham yorug'ida kecha", "Вечер при свечах"],
  ["Yog' bilan massaj", "Массаж с маслом", "oil"], ["Ko'z bog'lash", "Повязка на глаза"],
  ["Qo'llarni yengil bog'lash", "Лёгкое связывание рук", "tie"], ["Muz va iliqlik o'yinlari", "Игры со льдом и теплом", "ice"],
  ["Sekin echinish raqsi", "Медленный танец с раздеванием", "strip"], ["Bir-biringizni echintirish", "Раздевать друг друга", "strip"],
  ["Qulog'iga ehtirosli gaplar", "Страстные слова на ушко", "words"], ["Yengil tishlash", "Лёгкие укусы", "bite"],
  ["Og'iz bilan erkalanish", "Получать оральные ласки", "oral"], ["Og'iz bilan erkalash", "Дарить оральные ласки", "oral"],
  ["Til bilan erkalash", "Ласки языком", "tongue"], ["Biri boshqaradi, biri bo'ysunadi", "Один ведёт, другой подчиняется", "dom"],
  ["Tik turgan holatda", "Стоя", "stand"], ["Ko'tarib olish", "Поднять на руки", "lift"],
  ["Ko'zgu oldida", "Перед зеркалом"], ["Chiroq yoqiq holda", "При включённом свете"],
  ["Erta tongda yaqinlik", "Близость рано утром"], ["Kunduzi kutilmagan yaqinlik", "Неожиданная близость днём"],
  ["Yangi poza sinab ko'rish", "Попробовать новую позу"], ["Xotin yuqorida", "Жена сверху"],
  ["Rolli o'yin", "Ролевая игра"], ["Chiroyli ichki kiyim", "Красивое бельё"],
  ["Sherigim o'zini erkalashini tomosha qilish", "Смотреть, как партнёр ласкает себя", "self"], ["Uzoq kecha — bir soatdan ko'p", "Долгая ночь — больше часа"],
  ["Tez va shiddatli", "Быстро и страстно"], ["Kunduzi ehtirosli xabarlar", "Страстные сообщения днём"],
  ["Musiqa ostida yaqinlik", "Близость под музыку"], ["Uydan tashqarida, masalan mehmonxonada", "Не дома, например в гостинице"],
  ["Uzoq oldindan erkalash", "Долгая прелюдия"], ["Ovozni tutib turmaslik", "Не сдерживать голос"],
  ["Taymerli o'yinlar", "Игры с таймером"], ["Bir-biringizga massaj (yog'siz)", "Массаж друг другу (без масла)"],
  ["Yangi joylarni o'pish", "Целовать новые места"], ["Yaqinlikdan keyin uzoq quchoqlashish", "Долгие объятия после близости"]
].map(([uz, ru, t], i) => ({ k: "m" + i, uz, ru, t }));

// ---- Sevgi kuponlari: tayyor shablonlar ----
window.COUPONS = [
  ["Massaj — 15 daqiqa", "Массаж — 15 минут"], ["Nonushta to'shakka", "Завтрак в постель"],
  ["Kechki ovqatni men tayyorlayman", "Ужин готовлю я"], ["Bir kun — sening istaging bo'yicha", "Целый день — по твоему желанию"],
  ["Uzoq quchoqlash — xohlagan paytda", "Долгие объятия — в любой момент"], ["Bir kecha — sen tanlagan o'yin", "Ночь — игра на твой выбор"],
  ["Romantik sayr", "Романтическая прогулка"], ["Kino kechasi, filmni sen tanlaysan", "Киновечер, фильм выбираешь ты"],
  ["Bitta uy ishi — mendan", "Одно домашнее дело — за мной"], ["Oyoq massaji", "Массаж стоп"],
  ["Ko'z bog'lash kechasi", "Вечер с повязкой"], ["Bitta «ha» — har qanday romantik istakka", "Одно «да» — на любое романтическое желание"],
  ["Sham yorug'ida kechki ovqat", "Ужин при свечах"], ["Mendan sevgi maktubi", "Любовное письмо от меня"],
  ["Tongda 10 ta o'pich", "10 поцелуев с утра"], ["Sening sevimli taoming", "Твоё любимое блюдо"],
  ["Bahsda bir marta g'alaba — seniki", "Одна победа в споре — твоя"], ["Telefonsiz butun kecha", "Целый вечер без телефонов"],
  ["Sen uchun raqs", "Танец для тебя"], ["Olovli kecha — sen boshqarasan", "Страстная ночь — ведёшь ты"]
];

// ---- 30 kunlik sinov ----
window.CHALLENGE = [
  ["Ertalab xayrlashganda uzoq quchoqlashing", "Утром на прощание обнимитесь подольше"],
  ["Kunduzi bir-biringizga sevgi xabari yozing", "Напишите друг другу днём сообщение о любви"],
  ["Bir-biringizga 3 tadan maqtov ayting", "Скажите друг другу по 3 комплимента"],
  ["Telefonsiz kechki ovqat", "Ужин без телефонов"],
  ["Birinchi uchrashuvingizni eslab gaplashing", "Вспомните ваше первое свидание"],
  ["10 daqiqalik yelka massaji", "10-минутный массаж плеч"],
  ["Birga sayrga chiqing", "Прогуляйтесь вместе"],
  ["Sherigingiz uchun kichik syurpriz", "Маленький сюрприз для партнёра"],
  ["Bir-biringizga «rahmat» deyish uchun 3 sabab toping", "Найдите 3 причины сказать друг другу «спасибо»"],
  ["Sevimli qo'shig'ingizga raqs qiling", "Потанцуйте под любимую песню"],
  ["Birga nonushta tayyorlang", "Приготовьте завтрак вместе"],
  ["Eski suratlaringizni birga ko'ring", "Посмотрите вместе старые фотографии"],
  ["«Ko'z bog'lash» o'yinini o'ynang", "Сыграйте в «Повязку»"],
  ["Kelajak orzularingiz haqida gaplashing", "Поговорите о мечтах на будущее"],
  ["Sham yorug'ida kechki ovqat", "Ужин при свечах"],
  ["Bir-biringizga qisqa sevgi maktubi yozing", "Напишите друг другу короткое любовное письмо"],
  ["Uxlashdan oldin 15 daqiqa quchoqlashib gaplashing", "Перед сном 15 минут поговорите в обнимку"],
  ["Bir-biringizga sevgi kuponi bering", "Подарите друг другу любовный купон"],
  ["Birga yangi taom tayyorlang", "Приготовьте вместе новое блюдо"],
  ["«Savol-javob»dan 5 ta savol", "5 вопросов из «Вопрос-ответ»"],
  ["Bir-biringizga oyoq massaji qiling", "Сделайте друг другу массаж стоп"],
  ["Kunduzi sog'inganingizni yozing", "Напишите днём, что скучаете"],
  ["Qo'l ushlashib film ko'ring", "Посмотрите фильм, держась за руки"],
  ["«Sevgi g'ildiragi»ni 3 marta aylantiring", "Покрутите «Колесо любви» 3 раза"],
  ["Bir-biringizning bittadan istagini bajaring", "Исполните друг для друга по одному желанию"],
  ["Qadam-baqadam massaj", "Массаж по шагам"],
  ["«Ikki yurak — bir javob» o'ynang", "Сыграйте в «Два сердца — один ответ»"],
  ["Birga o'tgan eng baxtli kuningizni eslang", "Вспомните ваш самый счастливый день"],
  ["«Yaqinlik qo'llanmasi» bilan kecha", "Вечер с «Путеводителем близости»"],
  ["30 kun uchun bir-biringizga rahmat ayting va bayram qiling 🎉", "Поблагодарите друг друга за 30 дней и отпразднуйте 🎉"]
];
