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

// ---- D3: Rolli o'yin ----
// {1} — er (birinchi rol), {2} — xotin (ikkinchi rol). soft: Romantik kayfiyatda ham chiqadi.
window.ROLES = [
  { soft: 1,
    uz: { t: "Notanishlar", r1: "kafeda yolg'iz o'tirgan notanish erkak", r2: "uning stoliga yaqinlashgan sirli ayol", sc: "Siz bir-biringizni birinchi marta ko'ryapsiz. {2} birinchi bo'lib gap boshlaydi. Haqiqiy ismlaringizni aytmang — bugun boshqa odamsiz.", tw: ["Notanish ayol birdan juda shaxsiy savol beradi. {1} rostini aytishi kerak.", "Hisobni kim to'lashi haqida bahslashing. Yutqazgan o'pich bilan to'laydi.", "Xayrlashish vaqti. Telefon raqami o'rniga nima qoldirasiz?"] },
    ru: { t: "Незнакомцы", r1: "незнакомец, который сидит один в кафе", r2: "загадочная женщина, подошедшая к его столику", sc: "Вы видите друг друга впервые. {2} заговаривает первой. Не называйте настоящих имён — сегодня вы другие люди.", tw: ["Незнакомка вдруг задаёт очень личный вопрос. {1} должен ответить честно.", "Поспорьте, кто платит по счёту. Проигравший платит поцелуем.", "Время прощаться. Что вы оставите вместо номера телефона?"] } },
  { soft: 1,
    uz: { t: "Yangi qo'shnilar", r1: "yaqinda ko'chib kelgan qo'shni", r2: "eshikni taqillatib, bir piyola shakar so'ragan qo'shni", sc: "{2} shakar bahonasida kirdi, lekin ketishga shoshilmayapti. {1} uni choyga taklif qiladi.", tw: ["Qo'shni uyni ko'rsatishni so'raydi. Qaysi xonadan boshlaysiz?", "Ma'lum bo'ladiki, shakar umuman kerak emas edi. Asl sabab nima?", "Qo'shnilar odatiga ko'ra, xayrlashishda uzoq quchoqlashish kerak."] },
    ru: { t: "Новые соседи", r1: "сосед, который только что переехал", r2: "соседка, постучавшая попросить чашку сахара", sc: "{2} зашла под предлогом сахара, но не торопится уходить. {1} приглашает её на чай.", tw: ["Соседка просит показать квартиру. С какой комнаты начнёте?", "Оказывается, сахар был совсем не нужен. Какова настоящая причина?", "По соседскому обычаю прощаться нужно долгими объятиями."] } },
  { soft: 1,
    uz: { t: "Raqs darsi", r1: "qadamlarni chalkashtirib yuboradigan yangi o'quvchi", r2: "sabrli, lekin talabchan raqs o'qituvchisi", sc: "Sekin musiqa qo'ying. {2} {1}ga juftlikda raqsga tushishni o'rgatadi: qo'llar qayerda turadi, qancha yaqin turish kerak.", tw: ["O'qituvchi: «Yaqinroq. Yana yaqinroq.»", "Har bir xato qadam uchun o'quvchi bir o'pich jarima to'laydi.", "Oxirgi mashq: ko'zlarni yumib, faqat bir-biringizni his qilib raqs tushing."] },
    ru: { t: "Урок танцев", r1: "новичок, который путает шаги", r2: "терпеливая, но строгая учительница танцев", sc: "Включите медленную музыку. {2} учит танцевать в паре, а {1} старается повторять: где лежат руки, насколько близко стоять.", tw: ["Учительница: «Ближе. Ещё ближе.»", "За каждый неверный шаг ученик платит штраф — один поцелуй.", "Последнее упражнение: танцуйте с закрытыми глазами, только чувствуя друг друга."] } },
  { soft: 1,
    uz: { t: "Birinchi uchrashuv — qaytadan", r1: "o'sha kuni hayajonlangan yigit", r2: "o'sha kuni uyalgan qiz", sc: "Haqiqiy birinchi uchrashuvingizni qaytadan o'ynang — xuddi hech narsa bilmaganday. Faqat bu safar o'shanda aytolmagan gaplaringizni ayting.", tw: ["{1}: o'sha kuni {2}da sizga birinchi yoqqan narsa nima edi?", "{2}: o'shanda nimadan qo'rqqan edingiz?", "Xayrlashish: o'sha kuni qilmagan narsangizni hozir qiling."] },
    ru: { t: "Первое свидание — заново", r1: "тот самый взволнованный парень", r2: "та самая смущённая девушка", sc: "Сыграйте ваше настоящее первое свидание заново — будто ничего ещё не знаете. Только в этот раз скажите то, что тогда не решились.", tw: ["{1}: что вам первым понравилось в ней в тот день?", "{2}: чего вы тогда боялись?", "Прощание: сделайте сейчас то, чего не сделали в тот день."] } },
  { soft: 1,
    uz: { t: "Uzoq safardan qaytish", r1: "olti oy safarda bo'lib, kutilmaganda qaytgan er", r2: "uni sog'inib kutgan xotin", sc: "{1} eshikdan kirdi — hech kim kutmagan edi. Olti oylik sog'inchni so'z bilan emas, ko'proq harakat bilan ko'rsating.", tw: ["{2} so'raydi: «U yoqlarda meni qanchalik o'ylading?» Batafsil javob bering.", "{1} sovg'a olib kelmagan. Uning o'rniga nima taklif qiladi?", "Bugun kecha sizniki. Telefonlar o'chiriladi."] },
    ru: { t: "Возвращение из долгой поездки", r1: "муж, неожиданно вернувшийся после полугода в отъезде", r2: "жена, которая скучала и ждала", sc: "{1} вошёл в дверь — его никто не ждал. Покажите полгода тоски не словами, а больше действиями.", tw: ["{2} спрашивает: «Как часто ты обо мне думал там?» Ответьте подробно.", "{1} не привёз подарка. Что он предложит взамен?", "Эта ночь ваша. Телефоны выключены."] } },
  { soft: 1,
    uz: { t: "Yulduz va muxlis", r1: "konsertdan keyin yashirincha sahna ortiga kirgan muxlis", r2: "mashhur qo'shiqchi", sc: "{1} yulduzini nihoyat yaqindan ko'rdi va hayajondan gapi chalkashyapti. {2} unga besh daqiqa vaqt beradi.", tw: ["Muxlis yulduzdan dastxat so'raydi — lekin qog'oz yo'q.", "Yulduz muxlisga faqat unga atab bir qo'shiq aytadi (bir-ikki satr yetadi).", "Qo'riqchilar kelyapti! Muxlis ketishdan oldin nima so'raydi?"] },
    ru: { t: "Звезда и поклонник", r1: "поклонник, тайком пробравшийся за кулисы после концерта", r2: "знаменитая певица", sc: "{1} наконец видит свою звезду вблизи и от волнения путает слова. {2} даёт ему пять минут.", tw: ["Поклонник просит автограф — но бумаги нет.", "Звезда поёт поклоннику песню только для него (пары строк хватит).", "Идёт охрана! О чём поклонник попросит, прежде чем уйти?"] } },
  { soft: 0,
    uz: { t: "Mehmonxona", r1: "tungi navbatdagi mehmonxona xodimi", r2: "kechasi yolg'iz kelgan mehmon", sc: "{2} kech kelgan, xonasi tayyor emas. {1} uni kutishga ko'ndirishi va vaqtini qiziqarli o'tkazishi kerak.", tw: ["Mehmon xonani ko'rsatishni so'raydi — xodim ham birga kirishi kerak.", "Ma'lum bo'ladiki, xonada faqat bitta yostiq bor.", "Mehmon ertalab ketadi. Kechani qanday eslab qolishi kerak?"] },
    ru: { t: "Отель", r1: "ночной администратор отеля", r2: "гостья, приехавшая поздно и одна", sc: "{2} приехала поздно, её номер ещё не готов. {1} должен уговорить её подождать и интересно скоротать время.", tw: ["Гостья просит проводить её в номер — администратор должен войти вместе с ней.", "Оказывается, в номере только одна подушка.", "Утром гостья уезжает. Какой должна запомниться ночь?"] } },
  { soft: 0,
    uz: { t: "Massaj saloni", r1: "charchagan mijoz", r2: "salonning eng yaxshi massajchisi", sc: "{1} kun bo'yi ishlab charchagan. {2} unga «maxsus dastur» taklif qiladi — qoidalarni u belgilaydi.", tw: ["Massajchi: «Endi gapirmang. Faqat nafas oling.»", "Mijoz qo'shimcha xizmat so'raydi. Massajchi narxini aytadi.", "Rollar almashadi: endi massajni {1} qiladi."] },
    ru: { t: "Массажный салон", r1: "уставший клиент", r2: "лучшая массажистка салона", sc: "{1} весь день работал и устал. {2} предлагает ему «особую программу» — правила устанавливает она.", tw: ["Массажистка: «Теперь не говорите. Только дышите.»", "Клиент просит дополнительную услугу. Массажистка называет цену.", "Роли меняются: теперь массаж делает {1}."] } },
  { soft: 0,
    uz: { t: "Malika va soqchi", r1: "malikaga sodiq soqchi", r2: "qasrdagi qudratli malika", sc: "Bu kecha malika soqchidan faqat qasrni emas, uning o'zini qo'riqlashni buyuradi. {2}ning har bir so'zi — buyruq.", tw: ["Malika soqchini sinaydi: u qimirlamasdan turishi kerak, nima bo'lsa ham.", "Soqchi sadoqat qasamini ichadi — malikaning qo'lini o'pib.", "Malika soqchiga bitta o'z istagini aytishga ruxsat beradi."] },
    ru: { t: "Королева и страж", r1: "верный страж королевы", r2: "могущественная королева замка", sc: "Этой ночью королева велит стражу охранять не замок, а её саму. Каждое слово {2} — приказ.", tw: ["Королева испытывает стража: он должен стоять неподвижно, что бы ни случилось.", "Страж приносит клятву верности — целуя руку королевы.", "Королева разрешает стражу высказать одно своё желание."] } },
  { soft: 0,
    uz: { t: "Fotograf va model", r1: "talabchan fotograf (kamera yo'q — faqat nigoh)", r2: "birinchi suratga tushayotgan model", sc: "Hech qanday rasm olinmaydi — {1} faqat ko'zlari bilan «suratga oladi». U pozalarni aytadi, {2} bajaradi.", tw: ["Fotograf: «Yelkani ochroq. Nigoh — menga.»", "Fotograf pozani to'g'rilash uchun yaqin keladi — qo'llari bilan.", "So'nggi kadr: model fotografni o'zi tanlagan pozaga qo'yadi."] },
    ru: { t: "Фотограф и модель", r1: "требовательный фотограф (без камеры — только взгляд)", r2: "модель на первой съёмке", sc: "Никаких снимков — {1} «снимает» только глазами. Он называет позы, {2} их принимает.", tw: ["Фотограф: «Плечо пооткрытее. Взгляд — на меня.»", "Фотограф подходит поправить позу — руками.", "Последний кадр: модель сама ставит фотографа в выбранную ей позу."] } },
  { soft: 0,
    uz: { t: "Kutubxona", r1: "kech qolib, shovqin qilgan o'quvchi", r2: "qattiqqo'l kutubxonachi", sc: "Kutubxona yopilgan, faqat siz ikkovingiz qoldingiz. Qoida bitta: faqat shivirlab gaplashish mumkin. {2} tartibni buzganni jazolaydi.", tw: ["O'quvchi yana ovoz chiqardi. Kutubxonachi jazoni tanlaydi.", "Kutubxonachi kitobdan bir jumlani shivirlab o'qiydi — o'quvchining qulog'iga.", "Kim birinchi baland ovozda kulsa yoki gapirsa — yutqazdi."] },
    ru: { t: "Библиотека", r1: "задержавшийся и шумящий студент", r2: "строгая библиотекарша", sc: "Библиотека закрыта, остались только вы двое. Правило одно: говорить только шёпотом. {2} наказывает нарушителя.", tw: ["Студент снова шумит. Библиотекарша выбирает наказание.", "Библиотекарша шёпотом читает фразу из книги — студенту на ухо.", "Кто первым громко засмеётся или заговорит — проиграл."] } },
  { soft: 0,
    uz: { t: "Ikki ayg'oqchi", r1: "qo'lga tushgan ayg'oqchi", r2: "uni so'roq qilayotgan raqib ayg'oqchi", sc: "{1}da muhim sir bor. {2} uni bilib olishi kerak — lekin kuch bilan emas, ayyorlik va jozibasi bilan.", tw: ["Har bir to'g'ri javob uchun ayg'oqchi bitta o'pich oladi.", "Ma'lum bo'ladiki, ikkovingiz ham bir-biringizga ko'proq sir aytmoqchisiz.", "Rollar almashadi: endi so'roqni {1} qiladi."] },
    ru: { t: "Два шпиона", r1: "пойманный шпион", r2: "допрашивающая его шпионка-соперница", sc: "{1} хранит важную тайну. {2} должна её выведать — не силой, а хитростью и обаянием.", tw: ["За каждый честный ответ шпион получает поцелуй.", "Оказывается, вам обоим хочется выдать друг другу больше тайн.", "Роли меняются: теперь допрос ведёт {1}."] } }
];

// ---- D3: Mavzuli kechalar ----
// Bosqichlar: [isinish, yaqinlashish, qizg'in, yakun].
// Qadam: "rom3" — shu bo'lim va darajadan karta; "*" — qisqa kechaga ham kiradi.
// Maxsus: "dice", "wheel", "mass" (massaj bosqichi), "match" (tezkor savol), "role" (sahna), "tw" (sahna burilishi).
// Matn qadami: [uz, ru, daqiqa, qisqagaham]. blind: 1 — bitta sherik, 2 — ikkalasi; quick: faqat bitta uzunlik.
window.SETS = [
  { id: "romantic", e: "🌸", uz: ["Romantik kecha", "Shoshilmasdan, gaplashib, erkalab"], ru: ["Романтический вечер", "Без спешки: разговоры и нежность"],
    ph: [[["Telefonlarni chetga qo'ying, chiroqni xira qiling, yoqimli musiqa qo'ying.", "Отложите телефоны, приглушите свет, включите приятную музыку.", 1, 1], "qa1*", "match", "rom3*"],
      ["mass*", "qa2", "rom3*", "talk3", "dice"],
      ["rom3*", "wheel", "rom4", "rom4*"],
      [["2 daqiqa jim quchoqlashib yoting. Hech narsa demang — faqat yurak urishini tinglang.", "Полежите 2 минуты молча в объятиях. Ничего не говорите — просто слушайте сердцебиение.", 2, 1], ["Bir-biringizga bugun nimasi uchun minnatdor ekaningizni ayting.", "Скажите друг другу, за что вы сегодня благодарны.", 2, 1]]] },
  { id: "slow", e: "🕯️", uz: ["Sekin kecha", "Massaj, his-tuyg'u va sabr"], ru: ["Медленный вечер", "Массаж, ощущения и терпение"],
    ph: [[["Bugun hech qayoqqa shoshilmaymiz. Har bir qadamga vaqt bering — taymer yordam beradi.", "Сегодня никуда не спешим. Дайте каждому шагу время — поможет таймер.", 1, 1], "mass*", "mass"],
      ["rom3*", "ice3", ["Ko'zlarni yumib, 2 daqiqa bir xil maromda birga nafas oling. Qo'llaringiz bir-biringizning yuragida.", "Закройте глаза и 2 минуты дышите в одном ритме. Ладони — на сердце друг друга.", 2, 0], "mass", "talk3*"],
      ["rom4*", "ice4", "mas4*", "rom4"],
      [["Bir necha daqiqa jim yoting — faqat bir-biringizning nafasini tinglang.", "Полежите несколько минут молча — просто слушайте дыхание друг друга.", 3, 1]]] },
  { id: "hot", e: "🔥", uz: ["Olovli kecha", "Dadil va qizg'in, bosqichma-bosqich"], ru: ["Огненный вечер", "Смело и горячо, шаг за шагом"],
    ph: [[["Bugun hamma narsa mumkin — faqat chegaralaringiz doirasida. Xavfsiz so'zni eslang.", "Сегодня можно всё — в пределах ваших границ. Помните стоп-слово.", 1, 1], "strip3*", "talk4"],
      ["rom4*", "dice", "boss3", "strip4*"],
      ["boss4*", "oral4*", "wall4", "wheel", "pose4*", "pose4"],
      [["Bir-biringizga bugun eng yoqqan lahzani ayting.", "Расскажите друг другу, какой момент понравился больше всего.", 2, 1]]] },
  { id: "blind", e: "🙈", blind: 1, uz: ["Ko'zlar bog'liq kecha", "Biringiz ko'rmaydi — faqat his qiladi"], ru: ["Вечер с завязанными глазами", "Один не видит — только чувствует"],
    ph: [[["Ko'zi bog'lanadigan sherik qulay o'tirsin yoki yotsin. Ko'zini yumshoq mato bilan bog'lang. Xavfsiz so'zni kelishib oling.", "Пусть партнёр с повязкой удобно сядет или ляжет. Завяжите глаза мягкой тканью. Договоритесь о стоп-слове.", 1, 1], "blind3*", "blind3"],
      ["blind3*", "mass", "blind4", "blind3"],
      ["blind4*", "blind4", "blind4*", "blind4"],
      [["Ko'zni sekin oching. Birinchi bo'lib bir-biringizning ko'zlariga qarang va bir daqiqa jim turing.", "Медленно снимите повязку. Первым делом посмотрите друг другу в глаза и помолчите минуту.", 1, 1]]] },
  { id: "blind2", e: "🙈", blind: 2, uz: ["Ikkalamiz ham ko'r", "Ikkalangiz ko'zni bog'laysiz — faqat qo'l, lab va ovoz"], ru: ["Оба вслепую", "Глаза завязаны у обоих — только руки, губы и голос"],
    ph: [[["Qanday o'ynaladi: avval qadamni o'qing, taymerni yoqing, keyin ikkalangiz ko'zni bog'lang. Vaqt tugaganda telefon ohista ovoz beradi — shunda ko'zni ochib, keyingisini o'qiysiz.", "Как играть: прочитайте шаг, включите таймер, затем оба завяжите глаза. Когда время выйдет, телефон тихо подаст звук — снимите повязки и читайте следующий.", 1, 1],
        ["Ikkalangiz ko'zni bog'lang. Faqat barmoq uchlari bilan bir-biringizning yuzini «ko'ring»: qosh, burun, lablar.", "Завяжите глаза оба. Только кончиками пальцев «рассмотрите» лица друг друга: брови, нос, губы.", 3, 1],
        ["Bir-biringizdan bir qadam uzoqlashing. Biringiz pichirlab chaqiradi, ikkinchisi ovozga qarab topadi. Keyin almashing.", "Отойдите на шаг друг от друга. Один шёпотом зовёт, другой находит по голосу. Потом поменяйтесь.", 3, 0]],
      [["Ko'r raqs: sekin musiqa qo'ying va ko'zlar bog'liq holda quchoqlashib raqs tushing.", "Слепой танец: включите медленную музыку и танцуйте в обнимку с завязанными глазами.", 3, 1],
        ["Lablar bilan qidirish: faqat lablaringiz bilan sherigingizning lablarini toping — qo'llarni ishlatmang.", "Поиск губами: найдите губы партнёра только губами — без рук.", 2, 1],
        ["Navbatma-navbat sherigingizning bo'yni va yelkasiga sekin, nafas bilan teging. Har biringizga 2 daqiqa.", "По очереди медленно касайтесь дыханием шеи и плеч партнёра. По 2 минуты каждому.", 4, 0],
        ["Bir-biringizni faqat qo'llar bilan sekin echintiring — ko'rmasdan, shoshilmasdan.", "Медленно разденьте друг друга только на ощупь — не видя и не спеша.", 4, 1]],
      [["Ko'zlar bog'liq holda bir-biringizni butun badan bo'ylab erkalang. Kim qayerga tegishini oldindan bilmaydi.", "С завязанными глазами ласкайте друг друга по всему телу. Никто не знает заранее, где будет прикосновение.", 5, 1],
        ["Pichirlab bir-biringizga hozir nimani xohlayotganingizni ayting — va shuni qiling.", "Шёпотом скажите друг другу, чего хотите прямо сейчас, — и сделайте это.", 6, 1],
        ["Endi hech qanday ko'rsatma yo'q. Faqat his-tuyg'u. Taymer — faqat sizlar uchun eslatma.", "Больше никаких подсказок. Только ощущения. Таймер — просто напоминание для вас.", 10, 0]],
      [["Ko'zlarni bir vaqtda oching va bir-biringizga qarang. Nima his qildingiz — ayting.", "Снимите повязки одновременно и посмотрите друг на друга. Расскажите, что почувствовали.", 2, 1]]] },
  { id: "massage", e: "💆", uz: ["Massaj kechasi", "Yog', iliq qo'llar va to'liq dam"], ru: ["Вечер массажа", "Масло, тёплые руки и полный отдых"],
    ph: [[["Sochiq to'shang, xonani iliq qiling, yog'ni kaftlaringizda isiting.", "Постелите полотенце, согрейте комнату, разогрейте масло в ладонях.", 2, 1], "mass*", "mass*"],
      ["mass", "mass*", "mas3", "mas3*"],
      ["mas4*", "rom3", "mas4", "rom4*"],
      [["Endi almashing yoki shunchaki quchoqlashib dam oling.", "Теперь поменяйтесь местами или просто отдохните в объятиях.", 3, 1]]] },
  { id: "rolenight", e: "🎭", uz: ["Rolli kecha", "Sahnaga kiring — davomi kartalarda"], ru: ["Ролевой вечер", "Войдите в роль — продолжение на карточках"],
    ph: [["role*", "tw"],
      ["rom3*", "tw*", "talk4", "dice"],
      ["rom4*", "tw*", "boss4", "pose4*"],
      [["Rollardan chiqing va o'zingiz bo'lib quchoqlashing. Kecha qanday o'tdi?", "Выйдите из ролей и обнимитесь уже собой. Как прошёл вечер?", 2, 1]]] },
  { id: "quick", e: "⚡", quick: 1, uz: ["Tezkor 15 daqiqa", "Vaqt kam bo'lgan kunlar uchun"], ru: ["Быстрые 15 минут", "Для дней, когда мало времени"],
    ph: [[["15 daqiqa — faqat ikkovingiz uchun. Eshikni yoping.", "15 минут — только для вас двоих. Закройте дверь.", 1, 1]],
      ["rom3", "dice"], ["rom4", "pose4"],
      [["Tez, lekin mehr bilan: bir uzoq o'pich bilan yakunlang.", "Быстро, но с любовью: завершите долгим поцелуем.", 1, 1]]] }
];

// ---- D3: Xotiralar daftari uchun mavzular ----
window.MEMO_PROMPTS = [
  ["Ilk uchrashuvimiz", "Наше первое свидание"],
  ["Eng kulgili kunimiz", "Наш самый смешной день"],
  ["Bugun minnatdorman, chunki…", "Сегодня я благодарен(на), потому что…"],
  ["Seni ilk bor sevganimni anglagan lahza", "Момент, когда я понял(а), что люблю тебя"],
  ["Eng yaxshi safarimiz", "Наша лучшая поездка"],
  ["Bugungi kechamiz", "Наш сегодняшний вечер"]
];
