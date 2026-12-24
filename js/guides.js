// Ikkimiz — C guruhi: qadam-baqadam qo'llanmalar (ovozsiz: matn, taymer, kuy)
// t — sarlavha [uz, ru], x — matn [uz, ru], m — daqiqa (0 = taymersiz), z — massaj zonasi
// DIQQAT: "guide" (yaqinlik qo'llanmasi) matnlari mutaxassis (shifokor yoki oila psixologi)
// tekshiruvidan o'tishi kerak — pullik versiyaga qo'shishdan oldin albatta ko'rsating.
window.GUIDES = {
  massage: {
    intro: ["Massajni yengil boshlang va {b}dan bosim qanday ekanini so'rab turing. Og'riq bo'lsa — darhol to'xtang. Umurtqa suyagi ustiga bosmang. Yog'ni avval terining kichik joyida sinab ko'ring. Teri kasalligi, jarohat yoki tibbiy holat bo'lsa — massaj qilmang.",
      "Начинайте мягко и спрашивайте {b:его|её}, приятен ли нажим. При боли — сразу остановитесь. Не давите на позвоночник. Сначала проверьте масло на небольшом участке кожи. При кожных заболеваниях, травмах или медицинских состояниях массаж не делайте."],
    done: ["Massaj tugadi. Endi rollarni almashtirsangiz ham bo'ladi.", "Массаж окончен. Теперь можно поменяться ролями."],
    progs: [
      { id: "relax", e: "🌿", t: ["Bo'shashtiruvchi: orqa va tana", "Расслабляющий: спина и тело"], d: ["Charchoqni oladi, uyquni yaxshilaydi", "Снимает усталость, помогает уснуть"],
        steps: [
      { m: 1, z: "", t: ["Tayyorgarlik", "Подготовка"], x: ["Xonani iliq qiling, sochiq to'shang, yog'ni kaftlaringizda isiting. {b} qorni bilan qulay yotsin.", "Согрейте комнату, постелите полотенце, разогрейте масло в ладонях. Пусть {b} удобно ляжет на живот."] },
      { m: 1, z: "back", t: ["Tanishish", "Контакт"], x: ["Ikki kaftingizni {b}ning orqasiga qo'ying va bir daqiqa shunchaki tinch turing. Birga sekin, chuqur nafas oling.", "Положите обе ладони {b:ему|ей} на спину и минуту просто побудьте так. Дышите вместе — медленно и глубоко."] },
      { m: 2, z: "back", t: ["Yog' surtish", "Масло"], x: ["Uzun, sekin harakatlar bilan beldan yelkagacha yog' surting. Qo'llaringiz tanadan uzilmasin.", "Длинными медленными движениями распределите масло от поясницы к плечам. Не отрывайте рук от тела."] },
      { m: 3, z: "neck", t: ["Yelka va bo'yin", "Плечи и шея"], x: ["Yelka mushaklarini xamir qorgandek yumshoq uqalang. Bo'yinni barmoq uchlari bilan yengil, pastdan yuqoriga siypalang.", "Мягко разминайте мышцы плеч, как тесто. Шею поглаживайте кончиками пальцев снизу вверх, совсем легко."] },
      { m: 2, z: "upper", t: ["Kuraklar", "Лопатки"], x: ["Kurak suyaklari atrofida bosh barmoqlar bilan kichik aylanalar chizing. Umurtqa ustiga emas — faqat uning ikki yonida.", "Рисуйте большими пальцами маленькие круги вокруг лопаток. Не по позвоночнику — только по бокам от него."] },
      { m: 3, z: "lower", t: ["Bel", "Поясница"], x: ["Kaftlaringizni belning ikki tomoniga qo'yib, yengil bosim bilan sekin yon tomonlarga suring. Bel nozik joy — kuchli bosmang.", "Положите ладони по обе стороны поясницы и с лёгким нажимом медленно разводите их в стороны. Поясница чувствительна — не давите сильно."] },
      { m: 2, z: "arms", t: ["Qo'llar va kaftlar", "Руки и ладони"], x: ["Yelkadan barmoqlargacha qo'lni ikki kaft bilan yumshoq siqib yuring. Kaftni bosh barmoq bilan aylantirib uqalang, har bir barmoqni sekin torting.", "Мягко сжимайте руку двумя ладонями от плеча к пальцам. Разомните ладонь большим пальцем по кругу, аккуратно потяните каждый палец."] },
      { m: 3, z: "legs", t: ["Oyoqlar", "Ноги"], x: ["Boldirdan songa qarab uzun harakatlar bilan yuqoriga — yurak tomonga uqalang. Tizza ortiga bosmang.", "Длинными движениями массируйте от икр к бёдрам — вверх, к сердцу. Не давите под коленями."] },
      { m: 2, z: "feet", t: ["Oyoq kaftlari", "Стопы"], x: ["Oyoq kaftini bosh barmoqlar bilan tovondan barmoqlargacha bosib chiqing. Qitiq bo'lsa — kuchliroq, sekinroq bosing.", "Пройдитесь большими пальцами по стопе от пятки к пальцам. Если щекотно — нажимайте сильнее и медленнее."] },
      { m: 1, z: "all", t: ["Yakun", "Завершение"], x: ["Butun tana bo'ylab patdek yengil, barmoq uchlari bilan siypalang. Oxirida kaftlaringizni yana bir lahza tinch qo'yib turing.", "Проведите кончиками пальцев по всему телу — легко, как пёрышком. В конце снова на мгновение положите ладони и замрите."] }
    ] },
      { id: "feet", e: "🦶", t: ["Oyoq massaji", "Массаж ног"], d: ["Uzoq kundan keyin — oyoqlar yengil tortadi", "После долгого дня — лёгкость в ногах"],
        steps: [
          { m: 1, z: "", t: ["Tayyorgarlik", "Подготовка"], x: ["{b} chalqancha qulay yotsin, tizzalari ostiga yostiq qo'ying. Kaftlaringizda yog' yoki kremni isiting.", "Пусть {b} удобно ляжет на спину, под колени — подушку. Разогрейте в ладонях масло или крем."] },
          { m: 2, z: "feet", t: ["Oyoq kafti", "Стопа"], x: ["Oyoq kaftini ikki qo'lingiz orasiga olib, sekin isiting. Keyin bosh barmoqlar bilan tovondan barmoqlarga qarab chiziqlar torting.", "Возьмите стопу между ладонями и согрейте её. Затем большими пальцами проводите линии от пятки к пальцам."] },
          { m: 2, z: "feet", t: ["Barmoqlar va tovon", "Пальцы и пятка"], x: ["Har bir barmoqni asta aylantirib, yengil torting. Tovonni kaft bilan aylantirib uqalang — bu yerda bosimni biroz kuchaytirsa bo'ladi.", "Каждый палец мягко покрутите и слегка потяните. Пятку разминайте ладонью по кругу — здесь нажим можно сделать чуть сильнее."] },
          { m: 2, z: "legs", t: ["Boldir", "Икры"], x: ["Boldirni ikki kaft bilan pastdan yuqoriga, tizzagacha uzun harakatlar bilan siypalang. Tizza ostiga bosmang.", "Длинными движениями ведите ладонями по икре снизу вверх, до колена. Под коленом не давите."] },
          { m: 2, z: "legs", t: ["Ikkinchi oyoq", "Вторая нога"], x: ["Xuddi shu harakatlarni ikkinchi oyoqda takrorlang: kaft, barmoqlar, tovon, boldir. Shoshilmang.", "Повторите то же на второй ноге: стопа, пальцы, пятка, икра. Не спешите."] },
          { m: 1, z: "feet", t: ["Yakun", "Завершение"], x: ["Ikkala oyoq kaftini kaftlaringiz orasida bir daqiqa tinch ushlab turing. Keyin issiq paypoq kiydiring yoki ustini yoping.", "Подержите обе стопы в ладонях минуту неподвижно. Потом наденьте тёплые носки или укройте ноги."] }
        ] },
      { id: "head", e: "💆", t: ["Bosh va yuz", "Голова и лицо"], d: ["Bosh og'rig'i va taranglikni yumshatadi", "Снимает напряжение и тяжесть в голове"],
        steps: [
          { m: 1, z: "", t: ["Tayyorgarlik", "Подготовка"], x: ["{b} chalqancha yotsin, siz uning boshi tomonida o'tiring. Yuz uchun yog' emas, yengil krem yoki quruq qo'l yaxshi.", "Пусть {b} ляжет на спину, а вы сядьте у изголовья. Для лица лучше лёгкий крем или сухие руки, не масло."] },
          { m: 2, z: "head", t: ["Soch ildizi", "Кожа головы"], x: ["Barmoq uchlari bilan bosh terisini mayda aylanalar bilan uqalang — peshonadan ensaga qarab. Soch yuvayotgandek, lekin juda sekin.", "Кончиками пальцев разминайте кожу головы маленькими кругами — ото лба к затылку. Как при мытье волос, только очень медленно."] },
          { m: 2, z: "head", t: ["Peshona va chakka", "Лоб и виски"], x: ["Ikki bosh barmoqni peshona o'rtasidan chakkalarga qarab sekin suring. Chakkalarda kichik aylanalar chizing, bosim — juda yengil.", "Большими пальцами медленно ведите от середины лба к вискам. На висках — маленькие круги, нажим совсем лёгкий."] },
          { m: 2, z: "head", t: ["Yuz", "Лицо"], x: ["Qosh ustidan, ko'z atrofidan (ko'zga tegmasdan), yonoqdan jag'ga qarab barmoq uchlari bilan siypalang. Jag' burchagini aylantirib uqalang.", "Проведите кончиками пальцев над бровями, вокруг глаз (не касаясь их), по скулам к челюсти. Углы челюсти помассируйте по кругу."] },
          { m: 2, z: "neck", t: ["Bo'yin va ensa", "Шея и затылок"], x: ["Kaftlaringizni ensa ostiga qo'yib, barmoqlar bilan bosh suyagi chetini sekin bosing. Bo'yinni yon tomonlardan pastga siypalang.", "Подложите ладони под затылок и пальцами мягко надавите вдоль края черепа. Шею поглаживайте по бокам сверху вниз."] },
          { m: 1, z: "head", t: ["Yakun", "Завершение"], x: ["Kaftlaringizni {b}ning peshonasi va ko'zlari ustiga yengil qo'yib, bir daqiqa birga nafas oling.", "Положите ладони {b:ему|ей} на лоб и глаза, совсем легко, и минуту подышите вместе."] }
        ] },
      { id: "hot", e: "🔥", t: ["Ehtirosli massaj", "Чувственный массаж"], d: ["Sekin, nozik — yaqinlikka muqaddima", "Медленно и нежно — прелюдия к близости"],
        steps: [
          { m: 2, z: "", t: ["Muhit", "Атмосфера"], x: ["Chiroqni xiralashtiring, sham va mayin kuy yoqing (🎵). Yog'ni isiting. Bugun maqsad — bo'shashish emas, his qilish.", "Приглушите свет, зажгите свечи и включите мягкую музыку (🎵). Разогрейте масло. Сегодня цель — не расслабить, а разбудить чувства."] },
          { m: 3, z: "back", t: ["Iliq kaftlar", "Тёплые ладони"], x: ["Butun orqa bo'ylab uzun, sekin harakatlar bilan yog' surting. Qo'llaringiz tanadan uzilmasin — har bir harakat avvalgisidan sekinroq.", "Длинными медленными движениями распределите масло по всей спине. Не отрывайте рук — каждое движение медленнее предыдущего."] },
          { m: 3, z: "neck", t: ["Bo'yin va yelka", "Шея и плечи"], x: ["Bo'yin va yelkani barmoq uchlari bilan patdek yengil siypalang. Orasida bo'yniga sekin o'pich qo'ying va qulog'iga yoqimli so'z shivirlang.", "Едва касаясь, гладьте кончиками пальцев шею и плечи. Иногда целуйте шею и шепчите на ухо что-то приятное."] },
          { m: 4, z: "all", t: ["Butun tana", "Всё тело"], x: ["Orqadan yon tomonlarga, belga, sonlarga — uzun, to'lqinsimon harakatlar. Eng nozik joylarni hozircha chetlab o'ting: kutish — ehtirosning bir qismi.", "От спины к бокам, пояснице, бёдрам — длинные волнообразные движения. Самые чувствительные места пока обходите: ожидание — часть страсти."] },
          { m: 3, z: "legs", t: ["Oyoqlar", "Ноги"], x: ["Oyoq kaftidan songa qarab sekin ko'tariling. Ichki tomonda harakat yanada yengil va sekin bo'lsin. {b}ning nafasiga quloq soling.", "Медленно поднимайтесь от стоп к бёдрам. С внутренней стороны движения ещё легче и медленнее. Прислушивайтесь к дыханию {b:его|её}."] },
          { m: 4, z: "all", t: ["Old tomon", "Лицом к вам"], x: ["{b} chalqancha o'girilsin. Qorin, qovurg'a, bo'yin, qo'llar — kaft va lablar bilan navbatma-navbat. {b} nima yoqayotganini aytsin yoki ko'rsatsin.", "Пусть {b} повернётся на спину. Живот, рёбра, шея, руки — поочерёдно ладонями и губами. Пусть {b} говорит или показывает, что нравится."] },
          { m: 0, z: "", t: ["Davomi", "Дальше"], x: ["Shu yerdan qayerga borishni ikkingiz hal qilasiz. Shoshilmang. Rollarni almashtirish ham mumkin.", "Куда двигаться дальше — решаете вдвоём. Не спешите. Можно и поменяться ролями."] }
        ] }
    ]
  },
  guide: {
    intro: ["Bu qo'llanma — er-xotin yaqinligini shoshilmasdan, bir-biringizga e'tibor bilan o'tkazish uchun. Istalgan bosqichda to'xtashingiz mumkin. Og'riq, noqulaylik yoki tibbiy savol bo'lsa — to'xtang va shifokorga murojaat qiling. Homiladorlik, tug'ruqdan yoki operatsiyadan keyin avval shifokor bilan maslahatlashing. Bu tibbiy maslahat emas.",
      "Этот путеводитель — для неспешной близости супругов, с вниманием друг к другу. Остановиться можно на любом этапе. При боли, дискомфорте или медицинских вопросах — остановитесь и обратитесь к врачу. При беременности, после родов или операции сначала посоветуйтесь с врачом. Это не медицинская консультация."],
    done: ["Ajoyib kecha bo'lsin. Bir-biringizga yaxshi so'z aytishni unutmang.", "Чудесной ночи. Не забудьте сказать друг другу доброе слово."],
    progs: [
      { id: "slow", e: "🕯", t: ["Sekin kecha", "Медленный вечер"], d: ["Maqsadsiz teginish — faqat his qilish", "Прикосновения без цели — только ощущения"],
        intro: ["Bu kechaning qoidasi oddiy: hech qayerga shoshilmaysiz va hech narsa «bo'lishi shart» emas. Psixologlar bu usulni juftlarga yaqinlikni tiklash uchun tavsiya qiladi.", "Правило этого вечера простое: никуда не спешить, и ничего «не обязательно». Психологи советуют этот подход парам, чтобы вернуть близость."],
        steps: [
          { m: 3, t: ["Muhit", "Атмосфера"], x: ["Telefonlarni ovozsiz qiling, chiroqni xiralashtiring, xona iliq bo'lsin. Kelishib oling: bugun maqsad — faqat bir-biringizni his qilish.", "Выключите звук на телефонах, приглушите свет, пусть в комнате будет тепло. Договоритесь: сегодня цель — только чувствовать друг друга."] },
          { m: 8, t: ["Birinchi navbat", "Первая очередь"], x: ["{a} teginadi, {b} faqat his qiladi. Qo'l, yelka, orqa, sochlar — eng nozik joylardan tashqari. {b} yoqqanini «ha» yoki nafasi bilan bildiradi.", "{a} прикасается, {b} только чувствует. Руки, плечи, спина, волосы — кроме самых интимных мест. {b} показывает, что нравится, словом «да» или дыханием."] },
          { m: 8, t: ["Almashing", "Смена"], x: ["Endi {b} teginadi, {a} his qiladi. Shoshilmang. Teginish — sovg'a, undan hech narsa kutilmaydi.", "Теперь прикасается {b}, а {a} чувствует. Без спешки. Прикосновение — это подарок, ничего взамен не ждут."] },
          { m: 5, t: ["Qo'l ustida qo'l", "Рука на руке"], x: ["His qilayotgan kishi o'z kaftini sherigining qo'li ustiga qo'yib, uni o'zi yoqtirgan joyga, o'zi yoqtirgan tezlikda yo'naltiradi. Gapirish shart emas.", "Тот, кто чувствует, кладёт ладонь поверх руки партнёра и сам ведёт её — куда и как приятно. Говорить не обязательно."] },
          { m: 0, t: ["Erkin davom", "Свободно"], x: ["Agar ikkingiz ham xohlasangiz — davom eting. Xohlamasangiz, quchoqlashib yotish ham ajoyib yakun. Ikkalasi ham to'g'ri.", "Если оба хотите — продолжайте. Если нет — просто полежать в обнимку тоже прекрасный финал. Оба варианта правильные."] },
          { m: 3, t: ["Gaplashish", "Разговор"], x: ["Bir-biringizga ayting: qaysi teginish eng yoqimli bo'ldi? Nimani yana xohlardingiz? Faqat yaxshi so'zlar.", "Скажите друг другу: какое прикосновение было самым приятным? Чего хотелось бы ещё? Только добрые слова."] }
        ] },
      { id: "long", e: "🌙", t: ["Uzoq erkalash", "Долгие ласки"], d: ["20–30 daqiqa — shoshilmasdan", "20–30 минут без спешки"],
        intro: ["Ko'p juftlar erkalashga juda kam vaqt ajratadi. Bu dastur sizga shoshilmaslikni o'rgatadi: vaqtni taymer kuzatadi, siz — bir-biringizni.", "Многие пары уделяют ласкам слишком мало времени. Эта программа учит не спешить: за временем следит таймер, а вы — друг за другом."],
        steps: [
          { m: 3, t: ["Quchoq", "Объятия"], x: ["Kiyimda, tik turgan holda uzoq quchoqlashing. Nafasingiz bir ritmga kelguncha ajralmang.", "Обнимитесь стоя, в одежде, надолго. Не размыкайте объятий, пока дыхание не станет общим."] },
          { m: 5, t: ["O'pichlar", "Поцелуи"], x: ["Faqat o'pishing — qo'llar yuz va sochlarda. Peshona, ko'z, yonoq, lab, bo'yin. Har birini sekin, ma'no bilan.", "Только поцелуи — руки на лице и в волосах. Лоб, глаза, щёки, губы, шея. Каждый медленно и со смыслом."] },
          { m: 5, t: ["Sekin yechinish", "Медленно раздеться"], x: ["Bir-biringizni navbat bilan, juda sekin yechintiring. Har bir yangi ochilgan joyga o'pich yoki teginish.", "По очереди и очень медленно раздевайте друг друга. Каждое открывшееся место — поцелуй или прикосновение."] },
          { m: 7, t: ["{b} uchun", "Для {b:него|неё}"], x: ["{a} faqat {b}ni erkalaydi: lablar, barmoq uchlari, nafas. {b} yo'naltiradi: «sekinroq», «shu yerda», «yana».", "{a} ласкает только {b:его|её}: губы, кончики пальцев, дыхание. {b} направляет: «медленнее», «здесь», «ещё»."] },
          { m: 7, t: ["{a} uchun", "Для {a:него|неё}"], x: ["Endi aksincha: {b} erkalaydi, {a} his qiladi va yo'naltiradi. Hech qayerga shoshilmang.", "Теперь наоборот: {b} ласкает, {a} чувствует и направляет. Никуда не спешите."] },
          { m: 0, t: ["Yaqinlik", "Близость"], x: ["Ikkingiz ham tayyor bo'lganda yaqinlikka o'ting. Sur'atni birga tanlang. Biror narsa noqulay bo'lsa — to'xtab, gaplashing.", "Когда оба будете готовы, переходите к близости. Темп выбирайте вместе. Если что-то неудобно — остановитесь и поговорите."] },
          { m: 5, t: ["Keyin", "После"], x: ["Darhol tarqalmang. Quchoqlashib yoting, suv iching, bir-biringizga minnatdorchilik bildiring.", "Не расходитесь сразу. Полежите в обнимку, выпейте воды, поблагодарите друг друга."] }
        ] },
      { id: "new", e: "✨", t: ["Yangi narsani sinash", "Попробовать новое"], d: ["Kelishib, xavfsiz va kulib", "По согласию, безопасно и с улыбкой"],
        intro: ["Yangi narsa — faqat ikkingiz ham «ha» desangiz. Har biringiz istalgan payt «stop» deyishi mumkin va bu xafa bo'lish sababi emas. Og'riq bo'lsa — darhol to'xtang.", "Новое — только если оба говорят «да». Каждый может в любой момент сказать «стоп», и это не повод обижаться. При боли — сразу остановитесь."],
        steps: [
          { m: 5, t: ["Tanlov", "Выбор"], x: ["Har biringiz bitta yangi narsani taklif qiling: yangi joy, kiyim, o'yin, holat yoki rol. Ikkingiz ham «ha» degan bittasini tanlang.", "Каждый предлагает одно новое: место, наряд, игру, позу или роль. Выберите то, на что оба сказали «да»."] },
          { m: 2, t: ["Chegaralar", "Границы"], x: ["Aniq kelishing: nima mumkin, nima mumkin emas, stop so'zi qaysi. Stop so'zi aytilsa — hech savolsiz to'xtaysiz.", "Договоритесь точно: что можно, что нельзя, какое стоп-слово. Прозвучало стоп-слово — останавливаетесь без вопросов."] },
          { m: 5, t: ["Isinish", "Разогрев"], x: ["Yangi narsaga darhol o'tmang. Avval tanish, yoqimli erkalashlar bilan bir-biringizni bo'shashtiring.", "Не переходите к новому сразу. Сначала расслабьте друг друга привычными приятными ласками."] },
          { m: 0, t: ["Sinab ko'ring", "Пробуйте"], x: ["Sekin boshlang va tez-tez so'rang: «Yoqyaptimi?». Kulgili chiqsa — kuling, bu ham yaqinlik. Yoqmasa — tanish narsaga qayting.", "Начните медленно и почаще спрашивайте: «Нравится?». Получилось смешно — смейтесь, это тоже близость. Не нравится — вернитесь к привычному."] },
          { m: 3, t: ["Fikr almashish", "Обсуждение"], x: ["Keyin halol ayting: nima yoqdi, nima yo'q, yana takrorlaymizmi? Javob «yo'q» bo'lsa ham — sinaganingiz uchun bir-biringizga rahmat ayting.", "Потом честно скажите: что понравилось, что нет, повторим? Даже если ответ «нет» — поблагодарите друг друга за смелость."] }
        ] },
      { id: "tired", e: "😴", t: ["Charchagan kun — 15 daqiqa", "Усталый день — 15 минут"], d: ["Kuch kam bo'lsa ham — yaqin bo'lish", "Близость, даже когда сил мало"],
        intro: ["Charchagan kunlarda ham yaqinlikni saqlash mumkin — qisqa, yumshoq va bosimsiz. Hech narsa majburiy emas.", "Даже в усталый день можно сохранить близость — коротко, мягко и без давления. Ничего не обязательно."],
        steps: [
          { m: 2, t: ["Yoting", "Лягте"], x: ["Chiroqni o'chirib, yonma-yon yoting. Bugun nima og'ir bo'lganini bir-ikki gap bilan ayting.", "Выключите свет и лягте рядом. В двух словах скажите, что сегодня было тяжёлым."] },
          { m: 3, t: ["Quchoq", "Объятия"], x: ["Orqadan quchoqlab yoting. Birga sekin nafas oling — har nafas olish to'rtgacha, chiqarish oltigacha.", "Обнимите сзади. Дышите вместе медленно — вдох на четыре счёта, выдох на шесть."] },
          { m: 4, t: ["Yengil massaj", "Лёгкий массаж"], x: ["Kim kamroq charchagan bo'lsa, ikkinchisining yelkasi, bo'yni yoki sochini sekin uqalaydi. Gapirish shart emas.", "Тот, кто устал меньше, мягко массирует другому плечи, шею или голову. Говорить не обязательно."] },
          { m: 4, t: ["O'pich va erkalash", "Поцелуи и ласки"], x: ["Sekin o'pishlar va erkalash. Xohish paydo bo'lsa — davom eting. Bo'lmasa — shu ham yetarli.", "Медленные поцелуи и ласки. Появится желание — продолжайте. Нет — этого достаточно."] },
          { m: 2, t: ["Yaxshi tun", "Спокойной ночи"], x: ["Bir-biringizga «sen bilan yaxshi» deng. Quchoqlashib uxlang.", "Скажите друг другу «мне с тобой хорошо». Засыпайте в обнимку."] }
        ] }
    ]
  }
};

// Massaj uchun tana chizmasi (orqa tomondan) va zonalar
window.BODY = {
  svg: '<path class="bd" d="M50 4a9 10 0 1 1 0 20a9 10 0 1 1 0-20zM45 24h10v5l15 4c4 1 6 4 7 8l6 34c1 3-3 4-4 1l-8-30-1 30 3 46-2 54c0 4-6 4-6 0l-4-52-1-20-1 20-4 52c0 4-6 4-6 0l-2-54 3-46-1-30-8 30c-1 3-5 2-4-1l6-34c1-4 3-7 7-8l15-4z"/>',
  zones: {
    head: '<ellipse cx="50" cy="14" rx="12" ry="12"/>',
    neck: '<ellipse cx="50" cy="32" rx="18" ry="7"/>',
    upper: '<ellipse cx="50" cy="48" rx="16" ry="11"/>',
    lower: '<ellipse cx="50" cy="72" rx="13" ry="10"/>',
    back: '<ellipse cx="50" cy="58" rx="17" ry="25"/>',
    arms: '<ellipse cx="25" cy="58" rx="6" ry="22"/><ellipse cx="75" cy="58" rx="6" ry="22"/>',
    legs: '<ellipse cx="41" cy="140" rx="7" ry="38"/><ellipse cx="59" cy="140" rx="7" ry="38"/>',
    feet: '<ellipse cx="40" cy="190" rx="5" ry="5"/><ellipse cx="60" cy="190" rx="5" ry="5"/>',
    all: '<ellipse cx="50" cy="100" rx="34" ry="96"/>'
  }
};
