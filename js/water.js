// Ikkimiz — suv mavzusi: dush, vanna, sauna.
// Kartalar (bo'lim "bath"), g'ildirak, «Ikki yurak», mavzuli kecha, massaj qo'llanmasi, rolli sahna.
// {a} — bajaruvchi, {b} — sherik; ruscha {b:его|её} — sherik jinsiga qarab.
(function () {
  const add = (pre, start, list) => list.forEach(([s, l, uz, ru], i) => window.CARDS.push({ id: pre + String(start + i).padStart(3, "0"), s, l, uz, ru }));
  add("w", 1, [
    // ---- Yumshoq (3) ----
    ["bath", 3, "{b} uchun iliq vanna tayyorlang: sham yoqing, chiroqni xiralashtiring, suvga yoqimli hid qo'shing. Keyin uni qo'lidan yetaklab olib keling.", "Приготовьте {b:ему|ей} тёплую ванну: зажгите свечи, приглушите свет, добавьте в воду приятный аромат. Потом приведите {b:его|её} за руку."],
    ["bath", 3, "Iliq dush ostida {b}ni orqadan quchoqlang va bir daqiqa jim turing — faqat suv va ikkingizning nafasingiz.", "Обнимите {b:его|её} сзади под тёплым душем и минуту постойте молча — только вода и ваше дыхание."],
    ["bath", 3, "{b}ning sochlarini shampun bilan sekin yuving: barmoq uchlari bilan bosh terisini aylana harakatlarda uqalang.", "Медленно вымойте {b:ему|ей} волосы шампунем: кончиками пальцев массируйте кожу головы круговыми движениями."],
    ["bath", 3, "Sovunni kaftlaringizda ko'pirtiring va {b}ning yelkalari hamda kuraklarini sekin silang.", "Вспеньте мыло в ладонях и медленно погладьте {b:его|её} плечи и лопатки."],
    ["bath", 3, "Vannada {b}ning oyog'ini qo'lingizga oling va oyoq kaftini iliq suv ostida uqalang.", "В ванне возьмите ногу {b:его|её} в руки и помассируйте стопу под тёплой водой."],
    ["bath", 3, "Bug'langan oynaga barmog'ingiz bilan {b}ga bitta so'z yoki yurakcha chizing. {b} o'pich bilan javob beradi.", "На запотевшем зеркале нарисуйте пальцем для {b:него|неё} слово или сердечко. {b} отвечает поцелуем."],
    ["bath", 3, "Dushdan keyin {b}ni katta iliq sochiqqa o'rang va sochiq ustidan sekin quchoqlab, artib qo'ying.", "После душа закутайте {b:его|её} в большое тёплое полотенце и, обнимая, медленно вытрите."],
    ["bath", 3, "Vannada bir-biringizga qarama-qarshi o'tiring. Navbat bilan bittadan sir ayting — har sirdan keyin o'pich.", "Сядьте в ванне лицом друг к другу. По очереди расскажите по одному секрету — после каждого поцелуй."],
    ["bath", 3, "{b}ning bo'yniga iliq suvni kaft bilan sekin quying va suv oqqan yo'ldan o'pib tushing.", "Медленно полейте ладонью тёплую воду на шею {b:его|её} и поцелуями пройдите по дорожке воды."],
    ["bath", 3, "Vannaga birga yoting: {b} sizning ko'ksingizga suyansin. Ko'zlarni yumib, 2 daqiqa birga nafas oling.", "Лягте в ванну вместе: пусть {b} откинется вам на грудь. Закройте глаза и 2 минуты дышите вместе."],
    ["bath", 3, "Dushdan chiqqach, {b}ning terisiga yoqimli losonni sekin, shoshilmasdan surting.", "После душа медленно, без спешки нанесите {b:ему|ей} на кожу приятный лосьон."],
    ["bath", 3, "Iliq suv ostida {b}ning yuzini kaftlaringiz orasiga oling va eng uzun o'pichni bering.", "Под тёплой водой возьмите лицо {b:его|её} в ладони и подарите самый долгий поцелуй."],
    // ---- Qizg'in (4) ----
    ["bath", 4, "Sovunli qo'llaringiz bilan {b}ning butun tanasini yuving — sekin, hech bir joyni qoldirmasdan. {b} qimirlamaydi.", "Вымойте всё тело {b:его|её} намыленными руками — медленно, не пропуская ни одного места. {b} не двигается."],
    ["bath", 4, "Dush ostida {b}ni devorga suyab, uzoq va ehtiros bilan o'ping. Suv issiq — o'pich undan ham issiqroq.", "Прижмите {b:его|её} к стене под душем и целуйте долго и страстно. Вода горячая — пусть поцелуй будет горячее."],
    ["bath", 4, "Taymer tugaguncha {a} dush boshini qo'lida ushlab, iliq suv oqimini {b}ning tanasi bo'ylab sekin yurgizadi.", "Пока идёт таймер, {a} держит лейку душа и медленно ведёт тёплую струю по телу {b:его|её}."],
    ["bath", 4, "Vannada {b}ning ustiga o'tiring va ko'piklarni uning ko'ksidan sekin olib tashlang — barmoqlar bilan, keyin lablar bilan.", "Сядьте в ванне на {b:него|неё} и медленно уберите пену с {b:его|её} груди — сначала пальцами, потом губами."],
    ["bath", 4, "{b}ning ko'zlarini sochiq bilan yengil bog'lang va sovunli qo'llaringiz bilan tanasini «toping».", "Слегка завяжите {b:ему|ей} глаза полотенцем и «найдите» {b:его|её} тело намыленными руками."],
    ["bath", 4, "Dush ostida {b}ning orqasiga turing va qo'llaringizni tanasi bo'ylab sekin pastga yurgizing. Qayerda to'xtashni {b} aytadi.", "Встаньте под душем за спиной {b:его|её} и медленно ведите руки по телу сверху вниз. Где остановиться — говорит {b}."],
    ["bath", 4, "Iliq va salqin suvni navbat bilan almashtiring: har almashtirishda {b}ning yangi joyini o'ping.", "Чередуйте тёплую и прохладную воду: при каждой смене целуйте новое место {b:его|её}."],
    ["bath", 4, "Vanna chetiga o'tiring. {b} suvda, sizning oldingizda — uning nigohidan ko'z uzmay, sekin erkalanishiga ruxsat bering.", "Сядьте на край ванны. {b} в воде, перед вами — не отводя взгляда, позвольте {b:ему|ей} медленно вас ласкать."],
    ["bath", 4, "Dushdan keyin {b}ni sochiqqa o'ramasdan to'g'ri to'shakka olib boring. Tomchilar quriguncha uni o'pib chiqing.", "После душа, не вытирая, отнесите {b:его|её} прямо в постель. Целуйте, пока не высохнут капли."],
    ["bath", 4, "Bug'langan oynaga qarab turgan {b}ni orqadan quchoqlang. Oynadan ko'z uzmasdan uni erkalang.", "Обнимите сзади {b:его|её}, стоящ{b:его|ую} у запотевшего зеркала. Ласкайте, не отрывая взгляда от отражения."],
    ["bath", 4, "Vannadagi ko'pik ichida {b}ning qo'lini qayerga qo'yishni o'zingiz yo'naltiring. Bir daqiqa — faqat siz boshqarasiz.", "В пене ванны сами направляйте руку {b:его|её} туда, куда хотите. Одну минуту — управляете только вы."],
    ["bath", 4, "{a} {b}ga yog' bilan massaj qiladi, lekin iliq dush ostida: yog' va suv birga — sekin, butun tana bo'ylab.", "{a} делает {b:ему|ей} массаж с маслом прямо под тёплым душем: масло и вода вместе — медленно, по всему телу."]
  ]);

  // G'ildirak
  window.WHEEL.push(["Dush", "Душ", "{a} va {b} birga iliq dush ostiga kiradi: {a} {b}ni sovunli qo'llar bilan sekin yuvadi.", "{a} и {b} вместе встают под тёплый душ: {a} медленно моет {b:его|её} намыленными руками."]);
  window.WHEEL_SOFT.push(["Vanna", "Ванна", "{a} {b} uchun sham va yoqimli hid bilan iliq vanna tayyorlaydi.", "{a} готовит {b:ему|ей} тёплую ванну со свечами и приятным ароматом."]);

  // Ikki yurak — bir javob
  const M = window.MATCH, n = M.length;
  [["Birga dush qabul qilish", "Принимать душ вдвоём"], ["Iliq vanna birga", "Тёплая ванна вдвоём"], ["Dushda yaqinlik", "Близость в душе"], ["Sauna yoki hammom birga", "Сауна или баня вдвоём"]]
    .forEach(([uz, ru], i) => M.push({ k: "m" + (n + i), uz, ru, t: "water" }));

  // Mavzuli kecha: «Iliq vanna kechasi»
  window.SETS.push({ id: "bath", e: "🛁", uz: ["Iliq vanna kechasi", "Sham, bug', ko'pik va sekin teginishlar"], ru: ["Вечер тёплой ванны", "Свечи, пар, пена и медленные прикосновения"],
    ph: [[["Vannaga iliq (issiq emas) suv to'ldiring, sham yoqing, sochiq va musiqani tayyorlang. Telefon — suvdan uzoqroqda.", "Наберите тёплую (не горячую) ванну, зажгите свечи, приготовьте полотенца и музыку. Телефон — подальше от воды.", 3, 1], "talk3*"],
      [["Bir-biringizni sekin echintiring va qo'ldan ushlab suvga birga kiring. Birinchi daqiqani jim o'tkazing — faqat iliqlikni his qiling.", "Медленно разденьте друг друга и, держась за руки, войдите в воду. Первую минуту проведите молча — просто почувствуйте тепло.", 2, 1], "bath3*", "bath3", "bath3*"],
      ["bath4*", "bath4", "rom4", "bath4*"],
      [["Bir-biringizni iliq sochiqqa o'rab, to'shakka o'ting. Kechaning eng yoqimli lahzasini ayting.", "Закутайте друг друга в тёплые полотенца и перейдите в постель. Расскажите, какой момент вечера был самым приятным.", 3, 1]]] });

  // Massaj qo'llanmasi: vanna yoki dushdan keyin
  window.GUIDES.bathm = {
    intro: ["Vanna yoki dushdan keyin mushaklar yumshoq, teri esa sezgir bo'ladi — massaj uchun eng yaxshi payt. Xona iliq bo'lsin, sochiq va yog' tayyor tursin. Og'riq bo'lsa — darhol to'xtang, umurtqa suyagi ustiga bosmang.",
      "После ванны или душа мышцы мягкие, а кожа чувствительная — лучшее время для массажа. Пусть в комнате будет тепло, полотенце и масло наготове. При боли сразу остановитесь, на позвоночник не давите."],
    done: ["Massaj tugadi. Ustini iliq yoping va bir necha daqiqa yonida jim yoting.", "Массаж окончен. Укройте тёплым и несколько минут полежите рядом молча."],
    steps: [
      { m: 2, z: "", t: ["Sochiq bilan", "Полотенцем"], x: ["{b}ni iliq sochiqqa o'rang va sochiq ustidan butun tanasini sekin, bosib-bosib arting. Shoshilmang — bu massajning boshlanishi.", "Закутайте {b:его|её} в тёплое полотенце и медленно, с нажимом промокните всё тело через ткань. Не спешите — это начало массажа."] },
      { m: 1, z: "back", t: ["Yog'ni isiting", "Согрейте масло"], x: ["{b} qorni bilan yotsin. Yog'ni kaftlaringizda isiting va orqasiga uzun, sekin harakatlar bilan surting — beldan yelkagacha.", "Пусть {b} ляжет на живот. Согрейте масло в ладонях и нанесите на спину длинными медленными движениями — от поясницы к плечам."] },
      { m: 3, z: "neck", t: ["Bo'yin va yelka", "Шея и плечи"], x: ["Iliq mushaklar oson bo'shaydi. Yelkalarni xamir qorgandek uqalang, bo'yinni esa barmoq uchlari bilan pastdan yuqoriga siypalang.", "Тёплые мышцы легко расслабляются. Разминайте плечи, как тесто, а шею поглаживайте кончиками пальцев снизу вверх."] },
      { m: 3, z: "upper", t: ["Kuraklar atrofi", "Вокруг лопаток"], x: ["Kuraklar chetini bosh barmoqlar bilan kichik aylanalar chizib uqalang. Bosim — o'rtacha, so'rab turing: «Shundaymi?»", "Массируйте края лопаток большими пальцами маленькими кругами. Нажим средний — спрашивайте: «Так?»"] },
      { m: 3, z: "lower", t: ["Bel", "Поясница"], x: ["Kaftlarni belga qo'yib, iliqligingizni bir necha soniya bering. Keyin umurtqaning ikki tomonidan pastdan yuqoriga uzun silash.", "Положите ладони на поясницу и несколько секунд просто согревайте. Затем длинные поглаживания снизу вверх по обе стороны позвоночника."] },
      { m: 3, z: "legs", t: ["Oyoqlar", "Ноги"], x: ["Boldirdan songacha ikki qo'l bilan yuqoriga qarab siypalang — yurak tomonga. Tizza ortiga bosmang.", "Поглаживайте ноги обеими руками от икр к бёдрам — в сторону сердца. На подколенную ямку не давите."] },
      { m: 2, z: "feet", t: ["Oyoq kaftlari", "Стопы"], x: ["Bug'dan keyin oyoq kaftlari ayniqsa yumshoq. Har bir barmoqni alohida uqalang, keyin tovondan barmoqlargacha bosh barmoq bilan bosing.", "После пара стопы особенно мягкие. Помассируйте каждый палец отдельно, затем надавливайте большим пальцем от пятки к пальцам."] },
      { m: 2, z: "all", t: ["Yakun", "Завершение"], x: ["Butun tanani boshidan oyog'igacha uzun, yengil harakatlar bilan siypalab chiqing. Oxirida kaftlaringizni bir necha soniya orqasida tuting.", "Погладьте всё тело от головы до стоп длинными лёгкими движениями. В конце задержите ладони на спине на несколько секунд."] }
    ]
  };
})();

// ===== Rolli o'yin: «Spa-salon» =====
window.SCENES.push({
  id: "spa", e: "🧖", art: "cmd",
  uz: {
    t: "Spa-salon", d: "Kechki spa-salon. Oxirgi mijoz — juda charchagan, bu yerga birinchi marta kelgan. Usta salon yopilishiga bir soat qolganda uni qabul qildi. Bug', iliq suv, yog'… va bitta qat'iy qoida.",
    ra: "charchagan mijoz — spa-salonga birinchi marta kelgan", rb: "spa ustasi — bug' va massajning mohir bilimdoni",
    set: "Hammomni «bug' xonasi»ga aylantiring: issiq dushni bir necha daqiqa oching, bug' to'plansin. Sham, katta sochiqlar, xalat, massaj yog'i, bir piyola choy. {A} xalatda keladi, {B} esa uni eshik oldida kutib oladi.",
    rule: "Salon qoidasi: usta mijozga faqat «xizmat» qiladi — shaxsiy gap yo'q, ortiqcha teginish yo'q. Kim qoidani birinchi buzadi?",
    cards: {
      a: [
        { c: "Siz bir oydan beri uxlamay ishlayapsiz. Do'stingiz sizga bu salonni sovg'a qildi va: «Ustaga e'tibor ber», dedi.", g: "Ustani shunday maftun qilingki, qoidani o'zi buzsin — va kecha siz bilan davom etsin.", gs: "Ustani shunday maftun qilingki, u sizga ismini va telefon raqamini aytsin.", l: "Bilasizmi, men bu yerga faqat dam olgani kelmaganman." },
        { c: "Siz birinchi marta spa-salondasiz va juda tortinasiz. Lekin bug' xonasida bu tortinchoqlik qayoqqadir yo'qoldi.", g: "Massaj oxirida ustani o'zingizga tortib, o'ping.", gs: "Massaj oxirida ustaning qo'lini ushlab, rahmat sifatida kaftidan o'ping.", l: "Sizning qo'llaringiz… bunday his qilishni unutib yuborgan ekanman." },
        { c: "Siz yaqinda bir shahardan ko'chib keldingiz va bu yerda hech kimni tanimaysiz. Ustani ko'rib, birinchi marta yolg'iz emasligingizni his qildingiz.", g: "Ustani iliq suvga birga kirishga ko'ndiring — va undan chiqmang.", gs: "Ustani siz bilan bir piyola choy ichishga ko'ndiring.", l: "Bu shaharda birinchi marta o'zimni uydagidek his qildim." }
      ],
      b: [
        { c: "Salon egasi sizni ogohlantirgan: «Mijoz bilan yaqinlashsang — ishdan ketasan.» Bugun esa bu ogohlantirish juda og'ir.", g: "Qoidani mijoz buzsin: uni shunday holga keltiringki, o'zi sizni o'psin.", gs: "Mijozni shunday bo'shatingki, massaj oxirida uxlab qolsin.", l: "Bizda qoida bor… lekin bugun salon yopiq." },
        { c: "Siz o'n yildan beri massaj qilasiz va har qanday tanani «o'qiy» olasiz. Bu mijozning tanasi esa sizga sir aytmoqda.", g: "Massaj paytida mijozni shunchalik hayajonlantiringki, u sizni iliq suvga taklif qilsin.", gs: "Mijozdan uning eng katta charchog'i nima ekanini bilib oling.", l: "Tanangiz menga siz aytmagan narsani aytyapti." },
        { c: "Bu salon — sizniki. Siz uni yolg'iz qurdingiz. Bugun birinchi marta ish vaqtidan keyin kimnidir qoldirdingiz.", g: "Mijozni yopilish vaqtidan keyin ham qoldiring — va bu kecha salon faqat ikkingizniki bo'lsin.", gs: "Mijozni ertaga yana kelishga va'da berishga ko'ndiring.", l: "Bugun sizdan pul olmayman. Bitta shartim bor." }
      ]
    },
    st: [
      { t: "Kutib olish", x: "{B} eshik oldida {A}ni kutib oladi, xalatini to'g'rilab, sochiq beradi. Hammasi rasmiy va odobli — hozircha.", s: ["b", "Xush kelibsiz. Bugun sizni nima charchatdi?"], m: 2 },
      { t: "Bug' xonasi", x: "Bug'li hammomda sochiqqa o'ralib, yonma-yon o'tiring. {B} «qoida bo'yicha» nafas haqida gapiradi, {A} uning ovozini tinglaydi.", s: ["b", "Chuqur nafas oling. Issiqlik avval tanaga kiradi."], m: 4,
        ch: { q: "{B}: «Bug' kuchliroq bo'lsinmi?» {A} nima deydi?", o: [["«Kuchliroq. Hali sovuq»", "Bug' quyuqlashdi — endi faqat yaqindan ko'rinasiz."], ["«Yetarli. Faqat siz ketmang»", "{B} bir lahza jim qoldi… va o'rnidan turmadi."], ["«Siz yonimda bo'lsangiz, bug' ham kerak emas»", "{B}ning yonoqlari qizardi — bug'dan emas."]] } },
      { t: "Massaj stoli", x: "{A} qorni bilan yotadi. {B} yelkadan boshlab yog' bilan uqalaydi — kasbiy, lekin tobora iliqroq. {A} jim yotadi.", s: ["a", "Qo'llaringiz… sehrli ekan."], m: 5 },
      { t: "Iliq suv", x: "Massajdan keyin — iliq dush yoki vanna. Qoidaga ko'ra {B} suvni tayyorlab, chiqib ketishi kerak. Lekin u eshikda to'xtadi…", s: ["b", "Suv tayyor. Men… tashqarida kutaman. Yoki kutmaymanmi?"], m: 4 },
      { t: "Choy xonasi", x: "Sochiqqa o'ralib, bir piyola choy. Salon yopilgan. Endi «usta» va «mijoz» yo'q — faqat ikki kishi va bitta savol: xayrlashamizmi?", s: ["a", "Salon yopildi. Endi qoidalar ham yopildimi?"], m: 3 }
    ],
    tw: [
      { x: "Chiroq o'chdi! Faqat sham qoldi — bir-biringizni teginib toping." },
      { x: "Bug' juda quyuq — bir-biringizni faqat ovozdan toping." },
      { x: "Salon egasi qo'ng'iroq qildi! Pichirlab bitta yolg'on o'ylab toping." },
      { to: "a", x: "Ustaga ayting: «Endi navbat menda — siz ham charchagansiz.»" },
      { to: "b", x: "Unga pichirlang: «Bugun salon faqat siz uchun ochiq.»" }
    ],
    end: {
      soft: "Choy sovidi, sham erib tugadi. Xayrlashuvda u sizning kaftingizga kichik qog'oz qo'ydi — telefon raqami va bitta so'z: «Yana keling.»",
      hot: "Salon qoidalari eshik ortida qoldi. Bug', iliq suv va yog' hidi — bu kecha spa-salon faqat ikkingizniki. Qolganini o'zingiz davom ettirasiz.",
      fail: "Qoida yutdi: hammasi odobli va rasmiy tugadi. Mijoz ketdi, usta chiroqni o'chirdi. Lekin uyda sizni haqiqiy iliq vanna kutyapti 💞"
    }
  },
  ru: {
    t: "Спа-салон", d: "Вечерний спа-салон. Последний клиент — очень уставший, пришёл сюда впервые. Мастер приняла его за час до закрытия. Пар, тёплая вода, масло… и одно строгое правило.",
    ra: "уставший клиент — впервые в спа-салоне", rb: "мастер спа — знаток пара и массажа",
    set: "Превратите ванную в «парную»: включите на несколько минут горячий душ, пусть соберётся пар. Свечи, большие полотенца, халат, массажное масло, чашка чая. {A} приходит в халате, {B} встречает у двери.",
    rule: "Правило салона: мастер только «обслуживает» клиента — никаких личных разговоров, никаких лишних прикосновений. Кто первым нарушит правило?",
    cards: {
      a: [
        { c: "Вы месяц работаете без сна. Друг подарил вам этот салон и сказал: «Обрати внимание на мастера».", g: "Очаруйте мастера так, чтобы она сама нарушила правило салона — и продолжила вечер с вами.", gs: "Очаруйте мастера так, чтобы она назвала вам своё имя и номер телефона.", l: "Знаете, я пришёл сюда не только отдохнуть." },
        { c: "Вы впервые в спа-салоне и очень стесняетесь. Но в парной эта застенчивость куда-то исчезла.", g: "Расслабьтесь на массажном столе, а в конце притяните мастера к себе и поцелуйте.", gs: "В конце массажа возьмите мастера за руку и в благодарность поцелуйте ладонь.", l: "Ваши руки… я, оказывается, забыл, каково это — так чувствовать." },
        { c: "Вы недавно переехали в этот город и никого здесь не знаете. Увидев мастера, вы впервые почувствовали, что не одиноки.", g: "Уговорите мастера войти в тёплую воду вместе с вами — и не выходите.", gs: "Уговорите мастера выпить с вами чашку чая.", l: "В этом городе я впервые почувствовал себя как дома." }
      ],
      b: [
        { c: "Хозяин салона предупредил: «Сблизишься с клиентом — уволю». А сегодня это предупреждение даётся очень тяжело.", g: "Пусть правило первым нарушит клиент: доведите его до того, что он сам вас поцелует.", gs: "Расслабьте клиента так, чтобы он уснул в конце массажа — а вы останетесь рядом.", l: "У нас есть правило… но сегодня салон закрыт." },
        { c: "Вы десять лет делаете массаж и умеете «читать» любое тело. А тело этого клиента рассказывает вам тайну.", g: "Во время массажа взволнуйте клиента так, чтобы он пригласил вас в тёплую воду.", gs: "Узнайте у клиента, что его утомляет больше всего.", l: "Ваше тело говорит мне то, чего вы не сказали." },
        { c: "Этот салон — ваш. Вы построили его сами. Сегодня вы впервые оставили кого-то после закрытия.", g: "Оставьте клиента и после закрытия — и пусть этой ночью салон будет только вашим.", gs: "Уговорите клиента пообещать прийти завтра снова.", l: "Сегодня я не возьму с вас денег. У меня одно условие." }
      ]
    },
    st: [
      { t: "Встреча", x: "{B} встречает {A} у двери, поправляет халат, подаёт полотенце. Всё официально и вежливо — пока.", s: ["b", "Добро пожаловать. Что вас сегодня утомило?"], m: 2 },
      { t: "Парная", x: "Войдите в ванную, полную пара. Завернувшись в полотенца, сядьте рядом. Горячий воздух, медленное дыхание, капли. {B} «по правилам» рассказывает о паре и дыхании, а {A} слушает её голос.", s: ["b", "Дышите глубже. Тепло входит сначала в тело, потом в сердце."], m: 4,
        ch: { q: "{B} спросила: «Сделать пар сильнее или достаточно?» Что ответит {A}?", o: [["«Сильнее. Мне ещё холодно»", "Пар сгустился — теперь вы видите друг друга только вблизи."], ["«Достаточно. Только не уходите»", "{B} на миг замолчала… и не встала с места."], ["«Когда вы рядом, и пар не нужен»", "Щёки {B} покраснели — и не от пара."]] } },
      { t: "Массажный стол", x: "{A} ложится на живот. {B} согревает масло в ладонях и начинает с плеч — медленно, профессионально, но с каждым движением чуть теплее. {A} должен лежать молча — по правилу.", s: ["a", "Ваши руки… я, оказывается, забыл, каково это — так чувствовать."], m: 5 },
      { t: "Тёплая вода", x: "После массажа — тёплый душ или ванна. По правилу салона {B} должна только приготовить воду и выйти. Но она остановилась у двери…", s: ["b", "Вода готова. Я… подожду снаружи. Или не подожду?"], m: 4 },
      { t: "Чайная комната", x: "Завернувшись в тёплые полотенца — чашка чая. Салон закрыт, на улице ночь. Больше нет «мастера» и «клиента» — только двое и один вопрос: прощаемся здесь?", s: ["a", "Салон закрыт. А правила тоже закрылись?"], m: 3 }
    ],
    tw: [
      { x: "Погас свет! Остались только свечи — найдите друг друга на ощупь." },
      { x: "Пар такой густой — найдите друг друга только по голосу." },
      { x: "Звонит хозяин салона! Шёпотом придумайте одну ложь." },
      { to: "a", x: "Предложите мастеру массаж: «Теперь моя очередь. Вы тоже устали»." },
      { to: "b", x: "Шепните клиенту на ухо: «Сегодня салон открыт только для вас»." }
    ],
    end: {
      soft: "Чай остыл, свеча догорела. На прощание она вложила вам в ладонь записку — номер телефона и одно слово: «Приходите ещё».",
      hot: "Правила салона остались за дверью. Пар, тёплая вода и запах масла — этой ночью спа-салон только ваш. Дальше продолжайте сами.",
      fail: "Правило победило: всё закончилось вежливо и официально. Клиент ушёл, мастер выключила свет. Но дома вас ждёт настоящая тёплая ванна 💞"
    }
  }
});
window.SCENE_LIST.main.push(["spa", "🧖", "Spa-salon", "Спа-салон"]);
