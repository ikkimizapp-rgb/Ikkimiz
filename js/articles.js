// Ikkimiz — Maqolalar (Qo'llanmalar bo'limi). Har maqola qisqa sahifalarga bo'lingan: h — sarlavha, x — matn.
// c — bo'lim: rel (munosabat), int (yaqinlik), hlth (sog'liq). Oxirgi sahifa — manbalar.
// Matnlar ilmiy manbalar asosida o'z so'zlarimiz bilan yozilgan. Ishga tushirishdan oldin psixolog va shifokor ko'rib chiqishi kerak.
window.ARTICLES = [];

// ===== 💞 Munosabat =====
window.ARTICLES.push(
  {
    id: "limits", c: "rel", e: "🚦", art: "act", min: 5,
    uz: {
      t: "Chegaralar haqida qanday gaplashish", d: "«Ha», «balki» va «yo'q» — janjalsiz va uyalmasdan.",
      p: [
        { h: "Chegara — devor emas", x: "Chegara — «menga nima yoqadi va nima yoqmaydi» degan oddiy ma'lumot. U sherigingizni itarish uchun emas, aksincha, unga sizni qanday xursand qilishni ko'rsatadi. Tadqiqotlar shuni ko'rsatadi: yaqinlik haqida ochiq gaplasha oladigan juftliklar yotoqda ham, umuman turmushda ham o'zlarini baxtliroq his qiladi." },
        { h: "Qachon gaplashish kerak?", x: "Yotoqda emas va janjal paytida emas. Eng yaxshisi — tinch, iliq vaziyatda: sayrda, choy ustida, mashinada. Yaqinlik paytida «Bu senga yoqmadimi?» degan savol bosim bo'lib eshitilishi mumkin. Kunduzi esa ikkalangiz ham xotirjam o'ylab javob bera olasiz." },
        { h: "Uch rang usuli", x: "Seksologlar ishlatadigan mashq. Har biringiz alohida uch ro'yxat yozing:\n🟢 Yoqadi — yana xohlayman\n🟡 Balki — sharoit to'g'ri bo'lsa, sinab ko'rsa bo'ladi\n🔴 Yo'q — hozircha mutlaqo kerak emas\nKeyin solishtiring va avval ikkalangizda ham 🟢 bo'lganlardan boshlang." },
        { h: "«Yo'q» — to'liq javob", x: "«Yo'q» degan javobga sabab so'ramang va ishontirishga urinmang. Sherigingiz «yo'q» deya olishiga ishonsagina, «ha» ham chin dildan aytiladi. Ilovadagi «Chegaralar» bo'limida yoqmaydigan mavzularni o'chirib qo'ying — kartalar va o'yinlarda ular chiqmaydi." },
        { h: "To'xtash so'zi", x: "Bitta so'zni kelishib oling — masalan, «Qizil». Kim aytsa, hammasi darhol to'xtaydi: so'roqsiz, xafagarchiliksiz. Keyin quchoqlashing va tinchgina «nima bo'ldi?» deb so'rang. To'xtash — mag'lubiyat emas, bir-biringizga g'amxo'rlik belgisi." },
        { h: "«Balki» bilan ehtiyot bo'ling", x: "🟡 ro'yxatdagi narsani sinashdan oldin aniq kelishing: qancha vaqt, qayergacha, qanday belgi bilan to'xtatamiz. Birinchi marta qisqa va yengil qiling. Keyin albatta gaplashing: «Qanday bo'ldi? Yana xohlaysanmi?» Yoqmagan bo'lsa — u 🔴 ga o'tadi va bu ham normal." },
        { h: "Chegaralar o'zgaradi", x: "Bugun 🔴 bo'lgan narsa bir yildan keyin 🟡 bo'lishi mumkin — yoki aksincha. Charchoq, homiladorlik, kasallik, kayfiyat — bularning hammasi ta'sir qiladi. Ro'yxatlarni har bir necha oyda yangilab turing. Bu odat munosabatingizni jonli saqlaydi." },
        { h: "📚 Manbalar", x: "• Mallory A. va boshq. (2019). Juftlarning yaqinlik haqidagi muloqoti va jinsiy hayot sifati: meta-tahlil. Archives of Sexual Behavior.\n• Jahon sog'liqni saqlash tashkiloti (JSST): «Jinsiy salomatlik» ta'rifi — rozilik va hurmat asosida.\n• Nagoski E. (2015). Come as You Are.\nBu tibbiy maslahat emas." }
      ]
    },
    ru: {
      t: "Как говорить о границах", d: "«Да», «может быть» и «нет» — без ссор и стыда.",
      p: [
        { h: "Граница — не стена", x: "Граница — это просто информация: «что мне нравится, а что нет». Она не отталкивает партнёра, а наоборот, показывает, как сделать вас счастливее. Исследования показывают: пары, которые открыто говорят о близости, чувствуют себя счастливее и в постели, и в браке в целом." },
        { h: "Когда об этом говорить?", x: "Не в постели и не во время ссоры. Лучше всего — в спокойной, тёплой обстановке: на прогулке, за чаем, в машине. Во время близости вопрос «Тебе это не понравилось?» может прозвучать как давление. А днём вы оба спокойно подумаете и ответите." },
        { h: "Метод трёх цветов", x: "Упражнение сексологов. Каждый отдельно пишет три списка:\n🟢 Нравится — хочу ещё\n🟡 Может быть — можно попробовать при правильных условиях\n🔴 Нет — сейчас точно не нужно\nПотом сравните и начните с того, что у обоих 🟢." },
        { h: "«Нет» — это полный ответ", x: "Не спрашивайте причину «нет» и не уговаривайте. Только когда партнёр уверен, что может сказать «нет», его «да» звучит искренне. В разделе «Границы» в приложении отключите неприятные темы — в картах и играх они не появятся." },
        { h: "Стоп-слово", x: "Договоритесь об одном слове — например, «Красный». Кто бы его ни сказал, всё сразу останавливается: без расспросов и обид. Потом обнимитесь и спокойно спросите: «Что случилось?» Остановка — не поражение, а знак заботы друг о друге." },
        { h: "Осторожно с «может быть»", x: "Прежде чем пробовать что-то из 🟡, чётко договоритесь: сколько времени, до какой границы, каким знаком остановимся. В первый раз — коротко и мягко. Потом обязательно поговорите: «Как тебе? Хочешь ещё?» Не понравилось — переходит в 🔴, и это тоже нормально." },
        { h: "Границы меняются", x: "То, что сегодня 🔴, через год может стать 🟡 — или наоборот. Усталость, беременность, болезнь, настроение — всё влияет. Обновляйте списки раз в несколько месяцев. Эта привычка сохраняет отношения живыми." },
        { h: "📚 Источники", x: "• Mallory A. et al. (2019). Сексуальная коммуникация пар и сексуальная функция: метаанализ. Archives of Sexual Behavior.\n• Всемирная организация здравоохранения (ВОЗ): определение сексуального здоровья — на основе согласия и уважения.\n• Nagoski E. (2015). Come as You Are.\nЭто не медицинская консультация." }
      ]
    }
  },
  {
    id: "no", c: "rel", e: "🤍", art: "lips", min: 4,
    uz: {
      t: "«Bugun yo'q»: xafa qilmasdan aytish", d: "Rad etish munosabatni buzmasligi uchun.",
      p: [
        { h: "Bu har bir juftlikda bo'ladi", x: "Biringiz xohlagan payt ikkinchingiz xohlamasligi — mutlaqo normal holat. Muammo rad etishning o'zida emas, balki uning qanday aytilishida va qanday qabul qilinishida. Noto'g'ri aytilgan «yo'q» xafagarchilik qoldiradi, to'g'ri aytilgani esa aksincha, ishonchni oshiradi." },
        { h: "Majburan rozi bo'lmang", x: "Xohlamasdan, «xafa bo'lmasin» deb rozi bo'lish yaxshi yechimdek tuyuladi. Lekin tadqiqotlar ko'rsatadiki, istaksiz yaqinlik keyinchalik ikkalangizga ham kamroq quvonch beradi. Mehr bilan aytilgan «yo'q» esa munosabatga zarar keltirmaydi." },
        { h: "Qanday aytish kerak", x: "Uch qism: iliqlik + sabab + taklif.\n«Seni juda yaxshi ko'raman. Bugun juda charchadim. Keling, shunchaki quchoqlashib yotaylik — ertaga kechqurun esa faqat ikkimiz.»\nQisqa «yo'q» va orqaga o'girilish o'rniga — teginish, nigoh, quchoq." },
        { h: "Muqobil taklif qiling", x: "Ba'zan «yo'q» faqat bitta narsaga tegishli bo'ladi. Ehtimol, yaqinlikka emas, lekin massajga, birga cho'milishga emas, lekin quchoqlab suhbatlashishga tayyorsiz. Ayting: «Bunga emas, lekin bunga xohlayman». Shunda sherigingiz o'zini rad etilgandek his qilmaydi." },
        { h: "Rad javobini qanday qabul qilish", x: "Bu sizga baho emas. «Yo'q» ko'pincha charchoq, stress yoki kayfiyat haqida — siz haqingizda emas. Xafa bo'lib jim qolmang, ta'na qilmang, qayta-qayta so'ramang. Shunchaki ayting: «Tushundim. Kel, quchoqlab qo'yay». Bu javob keyingi safar «ha» ehtimolini oshiradi." },
        { h: "Agar «yo'q» juda ko'p bo'lsa", x: "Agar rad etish bir necha hafta davom etsa, buning ortida chuqurroq sabab bo'lishi mumkin: charchoq, og'riq, xafagarchilik, sog'liq muammosi. Bu haqda yotoqdan tashqarida, ayblovsiz gaplashing: «Oxirgi paytda oramiz uzoqlashganini his qilyapman. Senga nima yordam beradi?» Kerak bo'lsa, mutaxassisga murojaat qiling." },
        { h: "📚 Manbalar", x: "• Kim J., Muise A., Impett E. (2018). Sherikni mehr bilan rad etish va istaksiz rozi bo'lishning munosabatga ta'siri. Journal of Social and Personal Relationships.\n• Gottman J., Silver N. (1999). Nikoh baxtli bo'lishining yetti tamoyili.\nBu tibbiy maslahat emas." }
      ]
    },
    ru: {
      t: "«Сегодня нет»: как сказать без обид", d: "Чтобы отказ не ранил отношения.",
      p: [
        { h: "Это бывает в каждой паре", x: "Один хочет, а другой — нет: это совершенно нормально. Проблема не в самом отказе, а в том, как его произносят и как принимают. Небрежное «нет» оставляет обиду, а сказанное правильно — наоборот, укрепляет доверие." },
        { h: "Не соглашайтесь через силу", x: "Согласиться без желания, «чтобы не обиделся», кажется хорошим выходом. Но исследования показывают: близость без желания потом приносит меньше радости вам обоим. А «нет», сказанное с теплом, отношениям не вредит." },
        { h: "Как сказать", x: "Три части: тепло + причина + предложение.\n«Я тебя очень люблю. Сегодня я ужасно устала. Давай просто полежим обнявшись — а завтра вечером будем только вдвоём.»\nВместо короткого «нет» и поворота спиной — прикосновение, взгляд, объятие." },
        { h: "Предложите другое", x: "Иногда «нет» касается только одного. Возможно, вы не готовы к близости, но готовы к массажу; не к ванне вдвоём, но к разговору в обнимку. Скажите: «Не это, но вот этого хочу». Тогда партнёр не почувствует себя отвергнутым." },
        { h: "Как принять отказ", x: "Это не оценка вас. «Нет» чаще всего про усталость, стресс или настроение — а не про вас. Не замолкайте обиженно, не упрекайте, не просите снова и снова. Просто скажите: «Понял. Иди, обниму». Такая реакция повышает шанс на «да» в следующий раз." },
        { h: "Если «нет» слишком часто", x: "Если отказы длятся неделями, за ними может стоять что-то глубже: усталость, боль, обида, проблемы со здоровьем. Поговорите об этом вне спальни и без обвинений: «Мне кажется, мы отдалились. Что тебе поможет?» При необходимости обратитесь к специалисту." },
        { h: "📚 Источники", x: "• Kim J., Muise A., Impett E. (2018). Последствия мягкого отказа партнёру и секса без желания для отношений. Journal of Social and Personal Relationships.\n• Gottman J., Silver N. (1999). Семь принципов счастливого брака.\nЭто не медицинская консультация." }
      ]
    }
  },
  {
    id: "daily", c: "rel", e: "☀️", art: "pose", min: 4,
    uz: {
      t: "Har kungi yaqinlik: kichik odatlar", d: "Kechki yaqinlik kunduzgi mehrdan boshlanadi.",
      p: [
        { h: "Yaqinlik faqat kechasi emas", x: "Ko'p juftliklar yaqinlikni faqat yotoqxonadagi bir necha daqiqa deb o'ylaydi. Aslida u kun davomida to'planadi: ertalabki o'pich, kunduzgi xabar, kechki suhbat. Kunduzi bir-biriga e'tiborli bo'lgan juftlarda kechki yaqinlik ham tabiiyroq va iliqroq bo'ladi." },
        { h: "Kichik «murojaatlar»ga javob bering", x: "Psixolog Jon Gottman juftliklarni 40 yildan ortiq kuzatdi. Sherik «Qara, qanday chiroyli!» yoki «Bugun charchadim» desa — bu e'tibor so'rash. Baxtli juftlar bunga ko'pincha javob beradi, ajrashganlar esa e'tiborsiz qoldiradi. Telefondan ko'z uzib, javob bering." },
        { h: "Olti soniyalik o'pich", x: "Ertalab ketayotganda va kechqurun kelganda — shunchaki «chmok» emas, kamida olti soniya o'pishing. Bu Gottman tavsiya qiladigan oddiy odat: u kunlik shoshqaloqlik orasida «sen men uchun muhimsan» degan signal beradi." },
        { h: "Bitta savol", x: "Har kuni bir-biringizga bitta haqiqiy savol bering — «Ishlaring qalay?» emas, balki: «Bugun seni nima xursand qildi?», «Hozir nimadan xavotirdasan?», «Bu hafta nimani orzu qilyapsan?» Ilovadagi «Savol-javob» o'yinida bunday savollar ko'p." },
        { h: "Minnatdorlik", x: "Kuniga bir marta oddiy narsa uchun rahmat ayting: choy uchun, kechki ovqat uchun, sabr uchun. Gottman tadqiqotlarida baxtli juftlarda iliq so'zlar va harakatlar salbiylaridan bir necha barobar ko'p bo'lgani aniqlangan. Minnatdorlik — eng arzon va eng kuchli mehr." },
        { h: "Telefonsiz 15 daqiqa", x: "Har kecha 15 daqiqa telefonlarni chetga qo'ying va faqat bir-biringiz bilan bo'ling: gaplashing, choy iching, quchoqlashib o'tiring. Kichik, lekin muntazam vaqt — kamdan-kam bo'ladigan katta sayohatlardan ko'ra yaqinlikka ko'proq ta'sir qiladi." },
        { h: "Teginish — sababsiz", x: "Har bir teginish yaqinlikka olib borishi shart emas. O'tib ketayotib yelkasiga qo'l qo'yish, televizor ko'rayotganda qo'lini ushlash, sochini silash. Agar teginish faqat «xohlaganda» bo'lsa, sherigingiz har teginishda bosim his qilishi mumkin. Sababsiz mehr bu bosimni yo'qotadi." },
        { h: "📚 Manbalar", x: "• Gottman J., Silver N. (1999). Nikoh baxtli bo'lishining yetti tamoyili.\n• Gottman J. M., Levenson R. W. (1992–2000). Juftliklarning uzoq muddatli kuzatuvlari.\n• Algoe S. (2012). Minnatdorlik va munosabatlarni mustahkamlash nazariyasi. Social and Personality Psychology Compass.\nBu tibbiy maslahat emas." }
      ]
    },
    ru: {
      t: "Близость каждый день: маленькие привычки", d: "Вечерняя близость начинается с дневной заботы.",
      p: [
        { h: "Близость — не только ночью", x: "Многие пары думают, что близость — это несколько минут в спальне. На самом деле она накапливается в течение дня: утренний поцелуй, сообщение днём, разговор вечером. У пар, внимательных друг к другу днём, вечерняя близость получается естественнее и теплее." },
        { h: "Отвечайте на маленькие «обращения»", x: "Психолог Джон Готтман больше 40 лет наблюдал за парами и обнаружил важное: когда партнёр говорит «Смотри, как красиво!» или «Я сегодня устал», он просит внимания. Счастливые пары чаще откликаются на такие обращения, а распавшиеся — игнорируют. Оторвитесь от телефона и ответьте." },
        { h: "Шестисекундный поцелуй", x: "Уходя утром и возвращаясь вечером — не просто «чмок», а поцелуй хотя бы на шесть секунд. Эту простую привычку советует Готтман: среди дневной суеты она даёт сигнал «ты для меня важен (важна)»." },
        { h: "Один вопрос", x: "Каждый день задавайте друг другу один настоящий вопрос — не «Как дела?», а: «Что тебя сегодня порадовало?», «О чём ты сейчас тревожишься?», «О чём мечтаешь на этой неделе?» Много таких вопросов — в игре «Вопрос-ответ» в приложении." },
        { h: "Благодарность", x: "Раз в день скажите спасибо за простую вещь: за чай, за ужин, за терпение. В исследованиях Готтмана у счастливых пар тёплых слов и действий в несколько раз больше, чем негативных. Благодарность — самая дешёвая и самая сильная забота." },
        { h: "15 минут без телефона", x: "Каждый вечер на 15 минут отложите телефоны и будьте только друг с другом: поговорите, выпейте чаю, посидите в обнимку. Маленькое, но регулярное время влияет на близость сильнее, чем редкие большие поездки." },
        { h: "Прикосновения — без повода", x: "Не каждое прикосновение должно вести к близости. Положить руку на плечо, проходя мимо, держать за руку у телевизора, погладить по волосам. Если прикосновения бывают только «когда хочется», партнёр может чувствовать давление при каждом касании. Нежность без повода снимает это давление." },
        { h: "📚 Источники", x: "• Gottman J., Silver N. (1999). Семь принципов счастливого брака.\n• Gottman J. M., Levenson R. W. (1992–2000). Долгосрочные наблюдения за парами.\n• Algoe S. (2012). Теория благодарности и укрепления отношений. Social and Personality Psychology Compass.\nЭто не медицинская консультация." }
      ]
    }
  },
  {
    id: "stress", c: "rel", e: "🌧", art: "act", min: 4,
    uz: {
      t: "Stress, charchoq va yaqinlik", d: "Nega charchaganda istak yo'qoladi va nima yordam beradi.",
      p: [
        { h: "Istakning «gaz» va «tormoz»i", x: "Olimlar istakni mashinaga o'xshatadi: unda «gaz» (sizni qo'zg'atadigan narsalar) va «tormoz» (to'xtatadigan narsalar) bor. Stress, charchoq, qarz, ishdagi muammo, tartibsiz uy — bularning hammasi tormoz. Gaz qanchalik kuchli bo'lmasin, tormoz bosilgan bo'lsa, mashina yurmaydi." },
        { h: "Bu sizga bo'lgan mehr haqida emas", x: "Stress paytida tana «xavf» rejimiga o'tadi va yaqinlik ikkinchi o'ringa tushadi. Shuning uchun charchagan sherigingiz sovuqlashib qolsa, bu u sizni kamroq sevayotganini anglatmaydi. Buni tushunish ikkalangizni ham ortiqcha xafagarchilikdan saqlaydi." },
        { h: "Avval tormozni bo'shating", x: "Ko'pincha «gazni bosish» — yangi kiyim, romantik so'zlar — emas, balki tormozni bo'shatish ko'proq yordam beradi. Idishni yuvib qo'ying, bolalarni yotqizing, unga yarim soat dam bering. Bu ham yaqinlik: «Sening yukingni yengillatmoqchiman»." },
        { h: "Stressni birga yengish", x: "Psixologlar buni «birgalikda kurashish» deb ataydi. Kun oxirida 10–15 daqiqa bir-biringizning kuningiz haqida gapiring. Maslahat bermang, tuzatishga shoshilmang — avval tinglang: «Bu juda og'ir ekan». O'zini tushunilgan his qilgan odamning tanasi tinchlanadi." },
        { h: "Tanani tinchlantiring", x: "Stress tanada to'planadi. Uni chiqarishning oddiy yo'llari: birga sayr qilish, iliq dush, uzoq quchoq, sekin nafas (4 soniya olish, 6 soniya chiqarish), massaj. Ilovadagi «Massaj» qo'llanmasi aynan shunday kechalar uchun." },
        { h: "Charchagan kun uchun", x: "Charchagan kunda katta romantika shart emas. 15 daqiqalik iliq yaqinlik, quchoqlashib uxlash yoki shunchaki bir-biringizning yelkangizni uqalash ham bog'liqlikni saqlaydi. Muhimi — «bugun yo'q» degan kunlarda ham bir-biringizdan uzoqlashmaslik." },
        { h: "Qachon yordam kerak", x: "Agar stress haftalab davom etsa, uyqu buzilsa, hech narsa quvontirmasa yoki doimiy xavotir bo'lsa — bu oddiy charchoqdan kattaroq bo'lishi mumkin. Bunday holatda psixolog yoki shifokorga murojaat qiling. Bu zaiflik emas, balki o'zingiz va oilangiz haqida g'amxo'rlik." },
        { h: "📚 Manbalar", x: "• Bancroft J., Janssen E. (2000). Jinsiy javobning ikki tomonlama nazorat modeli («gaz va tormoz»). Neuroscience & Biobehavioral Reviews.\n• Nagoski E. (2015). Come as You Are.\n• Bodenmann G. (2005). Juftlikda stressni birga yengish. \n• Hamilton L., Meston C. (2013). Surunkali stress va ayollarda jinsiy funksiya. Journal of Sexual Medicine.\nBu tibbiy maslahat emas." }
      ]
    },
    ru: {
      t: "Стресс, усталость и близость", d: "Почему при усталости пропадает желание и что помогает.",
      p: [
        { h: "«Газ» и «тормоз» желания", x: "Учёные сравнивают желание с машиной: в ней есть «газ» (то, что возбуждает) и «тормоз» (то, что останавливает). Стресс, усталость, долги, проблемы на работе, беспорядок дома — всё это тормоз. Как бы сильно ни жали на газ, если тормоз нажат, машина не поедет." },
        { h: "Дело не в любви к вам", x: "Во время стресса тело переходит в режим «опасности», и близость отходит на второй план. Поэтому если уставший партнёр стал холоднее, это не значит, что он (она) любит вас меньше. Понимание этого спасает вас обоих от лишних обид." },
        { h: "Сначала отпустите тормоз", x: "Часто помогает не «жать на газ» — новое бельё, романтичные слова, — а отпустить тормоз. Помойте посуду, уложите детей, дайте ему (ей) полчаса отдыха. Это тоже близость: «Я хочу облегчить твою ношу»." },
        { h: "Справляться со стрессом вместе", x: "Психологи называют это «совместным совладанием». В конце дня 10–15 минут поговорите о том, как прошёл день у каждого. Не советуйте и не спешите исправлять — сначала выслушайте: «Как же это тяжело». Тело человека, который чувствует, что его поняли, успокаивается." },
        { h: "Успокойте тело", x: "Стресс копится в теле. Простые способы его отпустить: прогулка вдвоём, тёплый душ, долгие объятия, медленное дыхание (вдох 4 секунды, выдох 6), массаж. Руководство «Массаж» в приложении — как раз для таких вечеров." },
        { h: "Для уставшего дня", x: "В уставший день не нужна большая романтика. 15 минут тёплой близости, сон в обнимку или просто массаж плеч друг другу тоже сохраняют связь. Главное — не отдаляться и в те дни, когда «сегодня нет»." },
        { h: "Когда нужна помощь", x: "Если стресс длится неделями, нарушен сон, ничего не радует или тревога не проходит — это может быть больше, чем обычная усталость. В таком случае обратитесь к психологу или врачу. Это не слабость, а забота о себе и о семье." },
        { h: "📚 Источники", x: "• Bancroft J., Janssen E. (2000). Модель двойного контроля сексуального ответа («газ и тормоз»). Neuroscience & Biobehavioral Reviews.\n• Nagoski E. (2015). Come as You Are.\n• Bodenmann G. (2005). Совместное совладание со стрессом в паре.\n• Hamilton L., Meston C. (2013). Хронический стресс и сексуальная функция у женщин. Journal of Sexual Medicine.\nЭто не медицинская консультация." }
      ]
    }
  }
);

// ===== 🔥 Yaqinlik =====
window.ARTICLES.push(
  {
    id: "desire", c: "int", e: "⚖️", art: "pose", min: 5,
    uz: {
      t: "Biri ko'proq xohlasa: istaklar farqi", d: "Eng ko'p uchraydigan muammo — va undan chiqish yo'li.",
      p: [
        { h: "Bu deyarli har bir juftlikda bor", x: "Biringiz yaqinlikni ko'proq, ikkinchingiz kamroq xohlashi — juftliklarda eng ko'p uchraydigan holatlardan biri. Bu kimdir «noto'g'ri» yoki «sovuq» degani emas. Odamlar turlicha, va bir odamning istagi ham yillar davomida o'zgarib turadi." },
        { h: "Ikki xil istak", x: "Olimlar ikki turni ajratadi. «O'z-o'zidan» istak — hech narsa bo'lmasa ham birdan paydo bo'ladi. «Javob sifatidagi» istak — teginish, o'pich, iliq muhit boshlangandan keyin uyg'onadi. Ko'p odamlarda, ayniqsa ayollarda, ikkinchisi ko'proq. Bu ham mutlaqo sog'lom istak." },
        { h: "Bu nimani anglatadi?", x: "Agar sherigingiz «hozir xohlamayman» desa, bu «umuman xohlamayman» degani emas bo'lishi mumkin. Ehtimol, unga shunchaki boshlanish kerak: shoshilmasdan quchoq, massaj, suhbat. Lekin bu bosim o'tkazish uchun bahona emas — agar boshlangandan keyin ham istak kelmasa, to'xtash kerak." },
        { h: "Qancha marta «normal»?", x: "Hamma uchun to'g'ri bo'lgan son yo'q. Katta tadqiqotlar shuni ko'rsatdi: haftasiga taxminan bir marta yaqinlik qilgan juftliklar o'rtacha o'zlarini eng baxtli his qiladi, undan ko'pi baxtni deyarli oshirmaydi. Muhimi son emas, balki ikkalangiz ham qanoatlanganingiz." },
        { h: "Ayblashdan qoching", x: "«Sen hech qachon xohlamaysan» va «Senga faqat shu kerak» — bu ikki jumla juftlikni ikki qarama-qarshi tomonga ajratadi. Buning o'rniga «biz» deb gapiring: «Ikkimiz ham o'zimizni yaxshi his qilishimiz uchun nima qilsak bo'ladi?»" },
        { h: "Amaliy maslahatlar", x: "• Yaqinlik uchun vaqtni oldindan rejalashtiring — bu romantikani o'ldirmaydi, aksincha, kutish hissini beradi.\n• Kamroq xohlaydigan sherik nima uni «yoqishi» va nima «o'chirishi»ni o'ylab, aytib bersin.\n• Ko'proq xohlaydigan sherik teginishni faqat yaqinlikka bog'lamasin." },
        { h: "Qachon mutaxassisga", x: "Agar istak to'satdan va uzoq vaqtga yo'qolgan bo'lsa, bu sog'liq bilan bog'liq bo'lishi mumkin: gormonlar, ba'zi dorilar, tushkunlik, og'riq. Agar farq janjal va xafagarchilikka aylangan bo'lsa — oilaviy psixolog yoki seksolog yordam beradi." },
        { h: "📚 Manbalar", x: "• Basson R. (2000). Ayollar jinsiy javobining modeli. Journal of Sex & Marital Therapy.\n• Muise A., Schimmack U., Impett E. (2016). Yaqinlik chastotasi va baxt. Social Psychological and Personality Science.\n• Nagoski E. (2015). Come as You Are.\nBu tibbiy maslahat emas." }
      ]
    },
    ru: {
      t: "Когда один хочет больше: разница в желании", d: "Самая частая проблема — и выход из неё.",
      p: [
        { h: "Это есть почти в каждой паре", x: "Когда один хочет близости чаще, а другой реже, — одна из самых частых ситуаций в парах. Это не значит, что кто-то «неправильный» или «холодный». Люди разные, и желание одного человека тоже меняется с годами." },
        { h: "Два вида желания", x: "Учёные различают два типа. «Спонтанное» желание — появляется внезапно, без всякого повода. «Отзывчивое» желание — просыпается уже после того, как начались прикосновения, поцелуи, тёплая обстановка. У многих людей, особенно у женщин, чаще второе. И это совершенно здоровое желание." },
        { h: "Что это значит?", x: "Если партнёр говорит «сейчас не хочу», это может не значить «не хочу вообще». Возможно, ему (ей) просто нужно начало: неспешные объятия, массаж, разговор. Но это не повод давить — если желание не пришло и после начала, нужно остановиться." },
        { h: "Сколько раз — «нормально»?", x: "Правильного числа для всех нет. Большие исследования показали: пары, у которых близость примерно раз в неделю, в среднем чувствуют себя счастливее всего, а чаще — почти не добавляет счастья. Важно не число, а то, что вы оба довольны." },
        { h: "Избегайте обвинений", x: "«Ты никогда не хочешь» и «Тебе только это и нужно» — эти две фразы разводят пару по разные стороны. Вместо этого говорите «мы»: «Что нам сделать, чтобы обоим было хорошо?»" },
        { h: "Практические советы", x: "• Планируйте время для близости заранее — это не убивает романтику, а наоборот, даёт приятное ожидание.\n• Партнёр, который хочет реже, пусть подумает и расскажет, что его «включает», а что «выключает».\n• Партнёр, который хочет чаще, пусть не связывает каждое прикосновение с близостью." },
        { h: "Когда к специалисту", x: "Если желание пропало внезапно и надолго, причина может быть в здоровье: гормоны, некоторые лекарства, депрессия, боль. Если разница превратилась в ссоры и обиды — поможет семейный психолог или сексолог." },
        { h: "📚 Источники", x: "• Basson R. (2000). Модель женского сексуального ответа. Journal of Sex & Marital Therapy.\n• Muise A., Schimmack U., Impett E. (2016). Частота близости и благополучие. Social Psychological and Personality Science.\n• Nagoski E. (2015). Come as You Are.\nЭто не медицинская консультация." }
      ]
    }
  },
  {
    id: "fore", c: "int", e: "🕯", art: "lips", min: 5,
    uz: {
      t: "Oldindan erkalash: shoshilmaslik san'ati", d: "Nega yaqinlik «boshlanishdan» ancha oldin boshlanadi.",
      p: [
        { h: "Bu «qo'shimcha» emas", x: "Ko'pchilik oldindan erkalashni asosiy narsaga yo'l deb o'ylaydi. Aslida u yaqinlikning o'zi va ko'p odamlar uchun eng yoqimli qismi. Tana tayyor bo'lishi uchun vaqt kerak — ayniqsa ayol tanasi uchun. Shoshilish ko'pincha noqulaylik va hatto og'riqqa olib keladi." },
        { h: "Tana va ong har doim birga emas", x: "Qiziq fakt: tananing javobi va odamning his-tuyg'usi har doim mos kelmaydi. Tana tayyordek ko'rinsa ham, ichida istak hali uyg'onmagan bo'lishi mumkin — yoki aksincha. Shuning uchun tananing belgilariga emas, sherigingizning so'zlari va xohishiga qarang." },
        { h: "Kunduzi boshlanadi", x: "Oldindan erkalash yotoqda emas, ertalab boshlanadi: iliq xabar, maqtov, kutilmagan quchoq, kechki ovqatdagi nigoh. Kun davomida «sen men uchun qadrlisan» hissini olgan odam kechqurun ancha osonroq ochiladi." },
        { h: "Sekin, kengroq, yengilroq", x: "Darhol «asosiy» joylarga shoshilmang. Yuz, bo'yin, quloq orti, yelkalar, qo'llar, bel — butun tana sezgir. Avval yengil, keyin kuchliroq. Qanchalik sekin bo'lsa, shunchalik kuchli his qilinadi. Ilovadagi «Massaj» qo'llanmasi yaxshi boshlanish bo'ladi." },
        { h: "So'rang va tinglang", x: "«Shundaymi yoki yengilroqmi?», «Yana xohlaysanmi?» — bu savollar romantikani buzmaydi, aksincha, yaqinroq qiladi. Javob bo'lgan nafas, tovush, tana harakatiga ham e'tibor bering. Yoqqan narsani aytish ham muhim: «Mana shunday — juda yoqimli»." },
        { h: "Vaqt haqida", x: "Har bir juftlik har xil, lekin ko'pchilik ayollar uchun to'liq hayajonlanish uchun 15–20 daqiqa yoki undan ko'proq kerak bo'ladi. Erkaklarga ham sekinlik foyda beradi: hayajon bir tekis o'sadi va yaqinlik uzoqroq davom etadi." },
        { h: "Oxiri ham muhim", x: "Yaqinlikdan keyin darhol telefonga yoki uyquga shoshilmang. Bir necha daqiqa quchoqlashib yotish, iliq so'zlar — bu ham yaqinlikning bir qismi. Tadqiqotlarda bundan keyingi mehr juftlarning qoniqishini oshirishi aniqlangan." },
        { h: "📚 Manbalar", x: "• Masters W., Johnson V. (1966, 1970). Inson jinsiy javobi; «sensate focus» (sekin teginish) usuli.\n• Chivers M. va boshq. (2010). Tana javobi va his-tuyg'u mosligi: meta-tahlil. Archives of Sexual Behavior.\n• Muise A. va boshq. (2014). Yaqinlikdan keyingi mehr va munosabatdan qoniqish. Archives of Sexual Behavior.\nBu tibbiy maslahat emas." }
      ]
    },
    ru: {
      t: "Прелюдия: искусство не спешить", d: "Почему близость начинается задолго до «начала».",
      p: [
        { h: "Это не «дополнение»", x: "Многие считают прелюдию дорогой к главному. На самом деле это и есть близость — и для многих её самая приятная часть. Телу нужно время, чтобы подготовиться, — особенно женскому. Спешка часто ведёт к дискомфорту и даже боли." },
        { h: "Тело и чувства не всегда вместе", x: "Интересный факт: реакция тела и чувства человека совпадают не всегда. Тело может выглядеть готовым, а желание внутри ещё не проснулось — или наоборот. Поэтому ориентируйтесь не на признаки тела, а на слова и желание партнёра." },
        { h: "Начинается днём", x: "Прелюдия начинается не в постели, а утром: тёплое сообщение, комплимент, неожиданное объятие, взгляд за ужином. Человек, который весь день чувствовал «ты мне дорог(а)», вечером раскрывается гораздо легче." },
        { h: "Медленнее, шире, легче", x: "Не спешите сразу к «главным» местам. Лицо, шея, за ушами, плечи, руки, поясница — всё тело чувствительно. Сначала легко, потом сильнее. Чем медленнее, тем ярче ощущения. Руководство «Массаж» в приложении — хорошее начало." },
        { h: "Спрашивайте и слушайте", x: "«Так или легче?», «Ещё хочешь?» — эти вопросы не разрушают романтику, а сближают. Обращайте внимание и на ответ дыханием, звуком, движением. Важно и говорить о том, что нравится: «Вот так — очень приятно»." },
        { h: "О времени", x: "Все пары разные, но многим женщинам для полного возбуждения нужно 15–20 минут или больше. Мужчинам медленность тоже полезна: возбуждение растёт плавно, и близость длится дольше." },
        { h: "Конец тоже важен", x: "После близости не спешите сразу к телефону или ко сну. Несколько минут полежать в обнимку, тёплые слова — это тоже часть близости. Исследования показали, что такая нежность после повышает удовлетворённость пары." },
        { h: "📚 Источники", x: "• Masters W., Johnson V. (1966, 1970). Сексуальные реакции человека; метод «sensate focus» (медленные прикосновения).\n• Chivers M. et al. (2010). Согласованность реакции тела и чувств: метаанализ. Archives of Sexual Behavior.\n• Muise A. et al. (2014). Нежность после близости и удовлетворённость отношениями. Archives of Sexual Behavior.\nЭто не медицинская консультация." }
      ]
    }
  },
  {
    id: "her", c: "int", e: "🌸", art: "pose", min: 5,
    uz: {
      t: "Ayol rohati: noto'g'ri tushunchalar", d: "Ko'p erlar bilmaydigan, lekin bilishi kerak bo'lgan narsalar.",
      p: [
        { h: "«Rohat farqi»", x: "Tadqiqotlar shuni ko'rsatadi: er-xotin juftliklarida erkaklar deyarli har safar cho'qqiga yetadi, ayollar esa ancha kamroq. Olimlar buni «rohat farqi» deb atashadi. Yaxshi xabar: bu tabiat qonuni emas — ko'pincha bilim va e'tibor yetishmasligi natijasi." },
        { h: "Noto'g'ri tushuncha №1", x: "«Agar u faqat yaqinlikning o'zidan rohat olmasa, demak, unda muammo bor.» Bu noto'g'ri. Katta tadqiqotga ko'ra, ayollarning faqat taxminan beshdan biri bunga faqat yaqinlikning o'zi orqali erisha oladi. Ko'pchilik uchun tashqi erkalash zarur yoki juda yordam beradi. Bu — normal." },
        { h: "Noto'g'ri tushuncha №2", x: "«Ayol ham erkak kabi tez hayajonlanadi.» Odatda ayolga ko'proq vaqt va sekinroq sur'at kerak. Oldindan erkalashga vaqt ajratish — «iltifot» emas, tananing ehtiyoji. Shoshilish ayolni rohatdan ham, istakdan ham uzoqlashtiradi." },
        { h: "Noto'g'ri tushuncha №3", x: "«Er o'zi bilishi kerak.» Hech kim fikr o'qiy olmaydi, va har bir ayol boshqacha. Nima yoqishini aytish yoki qo'l bilan yo'naltirish — uyat emas, ikkalangizga sovg'a. Er uchun esa «qanday yoqadi?» deb so'rash — kuchsizlik emas, g'amxo'rlik." },
        { h: "Noto'g'ri tushuncha №4", x: "«Har safar cho'qqiga yetish shart.» Bu bosim teskari natija beradi: kutish va xavotir hayajonni o'chiradi. Ba'zan yaqinlikning o'zi, iliqlik va yaqinlik hissi ham yetarli. Maqsad — natija emas, birga bo'lish rohati." },
        { h: "Rohatga nima yordam beradi", x: "• Xotirjamlik: eshik yopiq, bolalar uxlagan, shoshilinch ish yo'q.\n• O'z tanasidan uyalmaslik — buning uchun erning maqtovlari juda muhim.\n• Ochiq muloqot: nima yoqishini aytish.\n• Vaqt va sekinlik." },
        { h: "Agar og'riq bo'lsa", x: "Yaqinlik og'riqli bo'lmasligi kerak. Agar og'riq tez-tez takrorlansa, buni chidab yurmang — bu ko'pincha davolanadigan holat. Ginekologga murojaat qiling. Bu haqda «Og'riq bo'lsa» maqolasini o'qing." },
        { h: "📚 Manbalar", x: "• Herbenick D. va boshq. (2018). Ayollarning teginish va rohat haqidagi tajribasi: milliy so'rov. Journal of Sex & Marital Therapy.\n• Frederick D. va boshq. (2018). Turli guruhlarda rohat chastotasidagi farqlar. Archives of Sexual Behavior.\n• Nagoski E. (2015). Come as You Are.\nBu tibbiy maslahat emas." }
      ]
    },
    ru: {
      t: "Удовольствие женщины: распространённые мифы", d: "То, чего не знают многие мужья, но стоит знать.",
      p: [
        { h: "«Разрыв в оргазмах»", x: "Исследования показывают: в парах мужчина почти всегда достигает пика, а женщина — гораздо реже. Учёные называют это «разрывом в оргазмах». Хорошая новость: это не закон природы — чаще всего это следствие нехватки знаний и внимания." },
        { h: "Миф №1", x: "«Если ей не хватает самой близости, значит, с ней что-то не так». Это неверно. По большому исследованию, лишь примерно каждая пятая женщина достигает пика только от самой близости. Большинству нужна или очень помогает внешняя ласка. Это — норма." },
        { h: "Миф №2", x: "«Женщина возбуждается так же быстро, как мужчина». Обычно женщине нужно больше времени и более медленный темп. Время на прелюдию — не «одолжение», а потребность тела. Спешка отдаляет женщину и от удовольствия, и от желания." },
        { h: "Миф №3", x: "«Муж должен знать сам». Никто не умеет читать мысли, и каждая женщина разная. Сказать, что нравится, или направить рукой — не стыдно, а подарок вам обоим. А для мужа спросить «как тебе нравится?» — не слабость, а забота." },
        { h: "Миф №4", x: "«Достигать пика нужно каждый раз». Такое давление даёт обратный эффект: ожидание и тревога гасят возбуждение. Иногда достаточно самой близости, тепла и чувства единения. Цель — не результат, а радость быть вместе." },
        { h: "Что помогает удовольствию", x: "• Спокойствие: дверь закрыта, дети спят, нет срочных дел.\n• Не стесняться своего тела — для этого очень важны комплименты мужа.\n• Открытый разговор: говорить, что нравится.\n• Время и неспешность." },
        { h: "Если больно", x: "Близость не должна быть болезненной. Если боль повторяется, не терпите — чаще всего это лечится. Обратитесь к гинекологу. Подробнее — в статье «Если больно»." },
        { h: "📚 Источники", x: "• Herbenick D. et al. (2018). Опыт женщин в отношении прикосновений и удовольствия: национальный опрос. Journal of Sex & Marital Therapy.\n• Frederick D. et al. (2018). Различия в частоте оргазма в разных группах. Archives of Sexual Behavior.\n• Nagoski E. (2015). Come as You Are.\nЭто не медицинская консультация." }
      ]
    }
  },
  {
    id: "kids", c: "hlth", e: "🧸", art: "act", min: 4,
    uz: {
      t: "Bolalar bor uyda yaqinlik", d: "Ota-ona bo'lish — er-xotin bo'lishni to'xtatmaydi.",
      p: [
        { h: "Bu hammaga tanish", x: "Bolalar tug'ilgach, ko'p juftliklarda yaqinlik kamayadi: charchoq, uyqusizlik, vaqt yo'q, «eshitib qolishlari mumkin» degan xavotir. Tadqiqotlarga ko'ra, birinchi farzanddan keyin juftlarning ko'pchiligida munosabatdan qoniqish pasayadi. Bu normal — va buni tiklash mumkin." },
        { h: "Er-xotinlik — bolalar uchun ham muhim", x: "Bir-birini sevadigan, mehribon ota-ona bolaga xavfsizlik hissini beradi. Shuning uchun bir-biringizga vaqt ajratish — xudbinlik emas. Bu butun oilaga g'amxo'rlik." },
        { h: "Xavfsiz va tinch joy", x: "• Yotoqxona eshigida qulf yoki ilmoq bo'lsin.\n• Bolalarni o'z xonasida uxlashga asta-sekin o'rgating.\n• Mayin musiqa yoki «oq shovqin» ovozlarni yashiradi.\n• Bolalar uxlash vaqtini muntazam qiling — shunda kechki vaqt bashorat qilinadigan bo'ladi." },
        { h: "Vaqtni topish", x: "Faqat kechki 23:00 ga umid qilmang — o'sha paytda ikkalangiz ham charchagan bo'lasiz. Bolalar bobo-buvisinikida bo'lgan kun, dam olish kunining tushi, erta tong — bular ham imkoniyat. Rejalashtirish romantikani buzmaydi: «Shanba kuni faqat ikkimiz» degan kutish ham yoqimli." },
        { h: "Agar bola kirib qolsa", x: "Vahima qilmang va qichqirmang. Tinch ovozda ayting: «Biz quchoqlashib yotibmiz. Xonangga bor, men hozir kelaman». Keyin tinchlanib, bolaning yoniga boring. Kichik bolalar odatda hech narsani tushunmaydi; tinch munosabat esa ularda qo'rquv yoki uyat qoldirmaydi." },
        { h: "Kichik ishlarni bo'lishing", x: "Kechki charchoqning katta qismi — uy ishlari va bolalar g'amxo'rligi. Bu yuk ikkalangiz o'rtasida adolatli taqsimlansa, kechqurun yaqinlikka kuch ham, kayfiyat ham qoladi. Tadqiqotlarda uy ishlari adolatli bo'lingan juftlarda yaqinlik ham yaxshiroq ekani ko'rsatilgan." },
        { h: "Juftlik uchun vaqt", x: "Haftada kamida bir marta — hatto 30 daqiqa bo'lsa ham — faqat ikkalangiz uchun vaqt ajrating: choy, sayr, gaplashish. Bolalar haqida emas, bir-biringiz haqida gapiring. Ilovadagi «Mavzuli kechalar» bunday kechalar uchun tayyor reja beradi." },
        { h: "📚 Manbalar", x: "• Gottman J., Gottman J. S. (2007). And Baby Makes Three («Va bola uchinchi bo'ladi»).\n• Doss B. va boshq. (2009). Farzand tug'ilishining nikohga ta'siri: 8 yillik kuzatuv. Journal of Personality and Social Psychology.\n• Johnson M. va boshq. (2016). Uy ishlarining taqsimlanishi va juftlikdagi yaqinlik. Journal of Family Psychology.\nBu tibbiy maslahat emas." }
      ]
    },
    ru: {
      t: "Близость, когда в доме дети", d: "Стать родителями — не значит перестать быть парой.",
      p: [
        { h: "Знакомо всем", x: "После рождения детей у многих пар близости становится меньше: усталость, недосып, нет времени, тревога «вдруг услышат». По исследованиям, после первого ребёнка у большинства пар удовлетворённость отношениями снижается. Это нормально — и это можно восстановить." },
        { h: "Быть парой важно и для детей", x: "Любящие, тёплые друг к другу родители дают ребёнку чувство безопасности. Поэтому время друг для друга — не эгоизм. Это забота обо всей семье." },
        { h: "Безопасное и тихое место", x: "• На двери спальни пусть будет замок или крючок.\n• Постепенно приучайте детей спать в своей комнате.\n• Тихая музыка или «белый шум» скрывают звуки.\n• Сделайте время сна детей регулярным — тогда вечер станет предсказуемым." },
        { h: "Найти время", x: "Не надейтесь только на 23:00 — к этому времени вы оба уставшие. День, когда дети у бабушки, дневное время в выходной, раннее утро — это тоже возможности. Планирование не убивает романтику: ожидание «в субботу — только мы вдвоём» тоже приятно." },
        { h: "Если ребёнок вошёл", x: "Не паникуйте и не кричите. Спокойно скажите: «Мы обнимаемся. Иди в свою комнату, я сейчас приду». Потом, успокоившись, подойдите к ребёнку. Маленькие дети обычно ничего не понимают, а спокойная реакция не оставляет у них страха или стыда." },
        { h: "Делите мелкие дела", x: "Большая часть вечерней усталости — домашние дела и забота о детях. Если эта нагрузка справедливо разделена между вами, к вечеру остаются и силы, и настроение для близости. Исследования показывают: в парах со справедливым разделением домашних дел и близость лучше." },
        { h: "Время для пары", x: "Хотя бы раз в неделю — пусть даже 30 минут — выделяйте время только для вас двоих: чай, прогулка, разговор. Говорите не о детях, а друг о друге. «Тематические вечера» в приложении дают готовый план для таких вечеров." },
        { h: "📚 Источники", x: "• Gottman J., Gottman J. S. (2007). And Baby Makes Three («И ребёнок — третий»).\n• Doss B. et al. (2009). Влияние рождения ребёнка на брак: 8-летнее наблюдение. Journal of Personality and Social Psychology.\n• Johnson M. et al. (2016). Распределение домашних дел и близость в паре. Journal of Family Psychology.\nЭто не медицинская консультация." }
      ]
    }
  },
  {
    id: "after", c: "int", e: "🎭", art: "lips", min: 4,
    uz: {
      t: "Roldan keyin: qanday chiqish kerak", d: "Rolli o'yin tugadi — endi eng muhim 10 daqiqa.",
      p: [
        { h: "Nega bu muhim?", x: "Rolli o'yinda siz boshqa odam bo'lasiz: boshqa ism, boshqa his, ba'zan rashk yoki xavf. Tana va ong buni ma'lum darajada rostdek qabul qiladi: yurak tez uradi, hayajon kuchli bo'ladi. Shuning uchun o'yin tugagach, bir-biringizga «qaytib kelish» kerak. Psixologlar buni o'yindan keyingi g'amxo'rlik deb ataydi." },
        { h: "1. Haqiqiy ismlar", x: "Bir-biringizni haqiqiy ismingiz bilan chaqiring — xuddi ilovadagi «Rollardan chiqing» bosqichidagidek. Bu oddiy, lekin juda kuchli signal: «O'yin tugadi, men yana senikiman»." },
        { h: "2. Quchoq va jimlik", x: "Kamida bir-ikki daqiqa shunchaki quchoqlashib yoting. Gapirish shart emas. Yurak urishi tinchlanadi, xavfsizlik hissi qaytadi. Suv iching, adyolga o'raning — tana hayajondan keyin dam olishi kerak." },
        { h: "3. Ikki savol", x: "Navbat bilan javob bering: «Senga eng ko'p nima yoqdi?» va «Nima noqulay bo'ldi?» Ikkinchi savolga javobni ayblovsiz eshiting va «Aytganing uchun rahmat» deng. Bu keyingi o'yinni yaxshiroq qiladi." },
        { h: "4. Rol — sen emas", x: "Rolda aytilgan gaplar va qilingan tanlovlar — o'yin qahramoniniki, sherigingizniki emas. Agar sahnada «rashk» yoki «xiyonat» mavzusi bo'lgan bo'lsa, bir-biringizga ochiq ayting: «Bu faqat o'yin edi. Men faqat seni sevaman». Bu so'zlar kutilganidan ham muhimroq." },
        { h: "5. Ertasi kuni", x: "Ba'zi his-tuyg'ular keyinroq keladi. Ertasi kuni qisqa so'rang: «Kechagi o'yin haqida qanday o'ylayapsan?» Agar biringizda noqulay his qolgan bo'lsa, keyingi safar yengilroq sahna tanlang yoki bir muddat dam oling." },
        { h: "Agar nimadir og'ir botgan bo'lsa", x: "Rolda aytilgan gap yoki sahna ichingizda qolib ketgan bo'lsa — buni albatta ayting. «Bu faqat o'yin edi» deb yashirmang. Agar o'yin eski jarohatlarni (rashk, ishonchsizlik) qo'zg'agan bo'lsa, bu haqda psixolog bilan gaplashish foydali. Ilovadagi «Mutaxassis yordami» bo'limiga yozing." },
        { h: "📚 Manbalar", x: "• Gottman J., Silver N. (1999). Nikoh baxtli bo'lishining yetti tamoyili — «tiklash urinishlari» haqida.\n• Psixodrama va drama-terapiyada «roldan chiqish» amaliyoti (Moreno J. L. an'anasi).\n• Muise A. va boshq. (2014). Yaqinlikdan keyingi mehr va munosabatdan qoniqish. Archives of Sexual Behavior.\nBu tibbiy maslahat emas." }
      ]
    },
    ru: {
      t: "После роли: как из неё выйти", d: "Ролевая игра закончилась — теперь самые важные 10 минут.",
      p: [
        { h: "Почему это важно?", x: "В ролевой игре вы становитесь другим человеком: другое имя, другие чувства, иногда ревность или опасность. Тело и разум отчасти воспринимают это всерьёз: сердце бьётся чаще, волнение сильное. Поэтому после игры нужно «вернуться» друг к другу. Психологи называют это заботой после игры." },
        { h: "1. Настоящие имена", x: "Назовите друг друга настоящими именами — как на шаге «Выйдите из ролей» в приложении. Это простой, но очень сильный сигнал: «Игра окончена, я снова твой (твоя)»." },
        { h: "2. Объятия и тишина", x: "Хотя бы минуту-другую просто полежите обнявшись. Говорить не обязательно. Сердцебиение успокаивается, возвращается чувство безопасности. Выпейте воды, укройтесь одеялом — телу нужно отдохнуть после волнения." },
        { h: "3. Два вопроса", x: "Ответьте по очереди: «Что тебе понравилось больше всего?» и «Что было неприятно?» Ответ на второй вопрос выслушайте без упрёков и скажите: «Спасибо, что сказал(а)». Так следующая игра будет лучше." },
        { h: "4. Роль — это не ты", x: "Слова и поступки в роли принадлежат персонажу, а не партнёру. Если в сцене была тема «ревности» или «измены», прямо скажите друг другу: «Это была только игра. Я люблю только тебя». Эти слова важнее, чем кажется." },
        { h: "5. На следующий день", x: "Некоторые чувства приходят позже. На следующий день коротко спросите: «Что думаешь о вчерашней игре?» Если у кого-то осталось неприятное чувство, в следующий раз выберите сцену полегче или сделайте перерыв." },
        { h: "Если что-то задело", x: "Если слово или сцена из роли осталась внутри — обязательно скажите об этом. Не прячьте за «это же просто игра». Если игра задела старые раны (ревность, недоверие), полезно поговорить с психологом. Напишите в раздел «Помощь специалиста»." },
        { h: "📚 Источники", x: "• Gottman J., Silver N. (1999). Семь принципов счастливого брака — о «попытках примирения».\n• Практика «выхода из роли» в психодраме и драматерапии (традиция Дж. Л. Морено).\n• Muise A. et al. (2014). Нежность после близости и удовлетворённость отношениями. Archives of Sexual Behavior.\nЭто не медицинская консультация." }
      ]
    }
  }
);

// ===== 🩺 Sog'liq =====
window.ARTICLES.push(
  {
    id: "early", c: "hlth", e: "⏳", art: "act", min: 5,
    uz: {
      t: "Erkaklarda tez tugash", d: "Ko'p uchraydi, ko'pincha yengil hal bo'ladi.",
      p: [
        { h: "Siz yolg'iz emassiz", x: "Tez tugash — erkaklarda eng ko'p uchraydigan yaqinlik muammolaridan biri. Turli so'rovlarda erkaklarning taxminan 20–30 foizi bundan noliydi. Bu «erkaklikning kamligi» emas va ko'pincha oddiy mashqlar yoki shifokor yordamida yaxshilanadi." },
        { h: "Qachon bu muammo?", x: "Filmlar real hayotni ko'rsatmaydi. Xalqaro tadqiqotda yaqinlikning o'rtacha davomiyligi taxminan 5 daqiqa bo'lgan. Shifokorlar muammo deb hisoblaydi, agar: deyarli har safar juda tez (taxminan bir daqiqa ichida) tugasa, buni nazorat qilib bo'lmasa va bu ikkalangizni ham qayg'urtirsa." },
        { h: "Sabablari", x: "Ko'pincha bir nechta sabab birga bo'ladi: hayajon va xavotir («yana tez bo'lib qolsa-chi?»), uzoq tanaffus, charchoq, stress. Ba'zan esa jismoniy sabablar: prostata yallig'lanishi, qalqonsimon bez muammolari. Shuning uchun uzoq davom etsa, urologga ko'rinish kerak." },
        { h: "«To'xta — davom et» usuli", x: "Seksologlar ko'p yillardan beri tavsiya qiladigan usul. Hayajon cho'qqiga yaqinlashganini sezganda — to'xtating, chuqur nafas oling, hayajon biroz pasaysin. Keyin davom eting. Buni bir kechada 3–4 marta takrorlang. Bir necha hafta mashq qilinsa, tana o'z hayajonini his qilishni va boshqarishni o'rganadi." },
        { h: "Tos mushaklari mashqi", x: "Siydikni yarim yo'lda to'xtatadigan mushaklar bor — ularni topish uchun bir marta shunday qilib ko'ring (keyin buni siydik paytida qilmang). Kuniga 2–3 marta: 3 soniya qisib, 3 soniya bo'shating, 10 marta. Tadqiqotlarda bu mashq 2–3 oyda nazoratni sezilarli yaxshilagan." },
        { h: "Xotin qanday yordam bera oladi", x: "Eng yaxshi yordam — xotirjamlik. Kulish, ta'na yoki ko'rinib turgan norozilik xavotirni oshiradi va muammoni kuchaytiradi. «Hech qisi yo'q, birga hal qilamiz» degan so'zlar katta yordam. Yaqinlik bitta harakat emasligini eslang: erkalash, massaj, quchoq — bularning hammasi ham rohat." },
        { h: "Nima qilmaslik kerak", x: "• Internetdan yoki do'stlar maslahati bilan dori ichmang — ba'zilari xavfli.\n• Spirtli ichimlik bilan «sekinlashtirishga» urinmang.\n• Muammoni yashirib, yaqinlikdan qochmang.\nMashqlar 2–3 oyda yordam bermasa, urologga boring: zamonaviy davolash bor." },
        { h: "📚 Manbalar", x: "• Xalqaro jinsiy tibbiyot jamiyati (ISSM): tez tugashning ta'rifi va davolash bo'yicha qo'llanma (2014).\n• Waldinger M. va boshq. (2005). Yaqinlik davomiyligi: 5 mamlakatda so'rov. Journal of Sexual Medicine.\n• Semans J. (1956) — «to'xta — davom et» usuli.\n• Pastore A. va boshq. (2014). Tos mushaklari mashqlari va tez tugash. Therapeutic Advances in Urology.\nBu tibbiy maslahat emas." }
      ]
    },
    ru: {
      t: "Быстрое завершение у мужчин", d: "Встречается часто и часто легко решается.",
      p: [
        { h: "Вы не одни", x: "Быстрое завершение — одна из самых частых интимных проблем у мужчин. В разных опросах на это жалуются примерно 20–30% мужчин. Это не «недостаток мужественности», и чаще всего ситуация улучшается простыми упражнениями или с помощью врача." },
        { h: "Когда это проблема?", x: "Фильмы не показывают реальную жизнь. В международном исследовании средняя продолжительность близости составила около 5 минут. Врачи считают это проблемой, если: почти каждый раз всё заканчивается очень быстро (примерно в течение минуты), это невозможно контролировать и это огорчает вас обоих." },
        { h: "Причины", x: "Часто несколько причин вместе: волнение и тревога («а вдруг опять быстро?»), долгий перерыв, усталость, стресс. Иногда — физические причины: воспаление простаты, проблемы со щитовидной железой. Поэтому если это длится долго, стоит показаться урологу." },
        { h: "Метод «стоп — старт»", x: "Метод, который сексологи советуют уже много лет. Почувствовав, что возбуждение близко к пику, — остановитесь, глубоко вдохните, дайте возбуждению немного снизиться. Затем продолжайте. Повторите 3–4 раза за вечер. За несколько недель тело учится чувствовать и контролировать своё возбуждение." },
        { h: "Упражнения для мышц таза", x: "Есть мышцы, которые останавливают мочеиспускание на полпути, — чтобы найти их, попробуйте один раз (потом не делайте этого во время мочеиспускания). 2–3 раза в день: сжать на 3 секунды, расслабить на 3 секунды, 10 раз. В исследованиях это упражнение заметно улучшало контроль за 2–3 месяца." },
        { h: "Как может помочь жена", x: "Лучшая помощь — спокойствие. Смех, упрёки или явное недовольство усиливают тревогу, а значит, и проблему. Слова «Ничего страшного, справимся вместе» очень помогают. Помните, что близость — это не одно действие: ласки, массаж, объятия — всё это тоже удовольствие." },
        { h: "Чего не делать", x: "• Не принимайте лекарства по совету интернета или друзей — некоторые опасны.\n• Не пытайтесь «замедлиться» алкоголем.\n• Не прячьте проблему, избегая близости.\nЕсли упражнения не помогли за 2–3 месяца, обратитесь к урологу: есть современное лечение." },
        { h: "📚 Источники", x: "• Международное общество сексуальной медицины (ISSM): определение и руководство по лечению (2014).\n• Waldinger M. et al. (2005). Продолжительность близости: опрос в 5 странах. Journal of Sexual Medicine.\n• Semans J. (1956) — метод «стоп — старт».\n• Pastore A. et al. (2014). Упражнения для мышц тазового дна и быстрое завершение. Therapeutic Advances in Urology.\nЭто не медицинская консультация." }
      ]
    }
  },
  {
    id: "pain", c: "hlth", e: "🩺", art: "pose", min: 5,
    uz: {
      t: "Yaqinlikda og'riq bo'lsa", d: "Chidash kerak emas — sababini topish kerak.",
      p: [
        { h: "Og'riq — normal emas", x: "Ko'p ayollar yaqinlikdagi og'riqni «shunday bo'lishi kerak» deb o'ylab, yillar davomida indamay chidaydi. Bu noto'g'ri. Og'riq — tananing «nimadir noto'g'ri» degan signali. Tadqiqotlarga ko'ra, ayollarning ancha qismi hayotida bir paytda bunga duch keladi, va ko'p hollarda yordam berish mumkin." },
        { h: "Eng ko'p uchraydigan sabab", x: "Ko'pincha sabab oddiy: tana hali tayyor emas. Shoshilish, yetarli erkalash bo'lmasligi, xavotir yoki charchoq namlikning kamligi va taranglikka olib keladi. Bunda sekinroq harakat, uzoqroq oldindan erkalash va dorixonadagi suv asosidagi namlovchi moy ko'pincha yordam beradi." },
        { h: "Boshqa sabablar", x: "• Yallig'lanish va infeksiyalar.\n• Tug'ruqdan keyingi o'zgarishlar va emizish davri.\n• Gormon o'zgarishlari (masalan, menopauza).\n• Mushaklarning beixtiyor qisilishi — vaginizm.\n• Endometrioz va boshqa kasalliklar.\nKo'pchiligi davolanadi, aniq sababni esa shifokor topadi." },
        { h: "Darhol shifokorga, agar…", x: "• Og'riq bir necha marta takrorlansa.\n• Qon ketsa (hayz kunlaridan tashqari).\n• Isitma, g'ayrioddiy ajralma yoki hid bo'lsa.\n• Og'riq yaqinlikdan keyin ham uzoq davom etsa.\nGinekologga borishdan uyalmang — bu uning har kungi ishi." },
        { h: "Vaginizm haqida", x: "Ba'zi ayollarda mushaklar beixtiyor qisiladi va yaqinlik juda qiyin yoki imkonsiz bo'ladi. Bu ayolning «xohlamasligi» emas — tana o'zini himoya qilyapti. Bu holat yaxshi davolanadi: ginekolog, tos mushaklari fizioterapevti va psixolog birga ishlaganda ko'pchilik ayollar to'liq tuzaladi." },
        { h: "Erkaklarda ham bo'ladi", x: "Erkaklarda ham og'riq bo'lishi mumkin: yallig'lanish, infeksiya yoki boshqa sabablar tufayli. Og'riq, achishish yoki g'ayrioddiy o'zgarish bo'lsa, urologga murojaat qiling." },
        { h: "Er uchun", x: "Agar xotiningiz og'riq haqida aytsa — darhol to'xtang va buni xafagarchilik deb qabul qilmang. Uni shifokorga borishga qo'llab-quvvatlang, kerak bo'lsa birga boring. Davolanish davrida yaqinlikning boshqa yo'llari — erkalash, massaj, quchoq — bog'liqlikni saqlaydi. Sizning sabr va g'amxo'rligingiz tuzalishni tezlashtiradi." },
        { h: "📚 Manbalar", x: "• Amerika akusher-ginekologlar kolleji (ACOG): «Yaqinlik og'riqli bo'lganda» — bemorlar uchun qo'llanma.\n• Xalqaro ayollar jinsiy salomatligini o'rganish jamiyati (ISSWSH) tavsiyalari.\n• Pacik P. (2014) va boshq. — vaginizmni davolash natijalari.\nBu tibbiy maslahat emas. Og'riq bo'lsa, shifokorga murojaat qiling." }
      ]
    },
    ru: {
      t: "Если во время близости больно", d: "Терпеть не нужно — нужно найти причину.",
      p: [
        { h: "Боль — это не норма", x: "Многие женщины годами молча терпят боль во время близости, думая, что «так и должно быть». Это неверно. Боль — сигнал тела, что что-то не так. По исследованиям, значительная часть женщин сталкивается с этим в какой-то момент жизни, и в большинстве случаев помочь можно." },
        { h: "Самая частая причина", x: "Чаще всего причина простая: тело ещё не готово. Спешка, недостаток ласк, тревога или усталость приводят к сухости и напряжению. Здесь часто помогают более медленный темп, более долгая прелюдия и лубрикант на водной основе из аптеки." },
        { h: "Другие причины", x: "• Воспаления и инфекции.\n• Изменения после родов и в период кормления грудью.\n• Гормональные изменения (например, менопауза).\n• Непроизвольное сжатие мышц — вагинизм.\n• Эндометриоз и другие заболевания.\nБольшинство лечится, а точную причину найдёт врач." },
        { h: "Сразу к врачу, если…", x: "• Боль повторяется несколько раз.\n• Есть кровотечение (вне месячных).\n• Температура, необычные выделения или запах.\n• Боль долго сохраняется и после близости.\nНе стесняйтесь идти к гинекологу — это его ежедневная работа." },
        { h: "О вагинизме", x: "У некоторых женщин мышцы непроизвольно сжимаются, и близость становится очень трудной или невозможной. Это не «нежелание» женщины — тело защищается. Это хорошо лечится: когда вместе работают гинеколог, физиотерапевт по мышцам тазового дна и психолог, большинство женщин полностью выздоравливают." },
        { h: "У мужчин тоже бывает", x: "У мужчин тоже может быть боль: из-за воспаления, инфекции или других причин. При боли, жжении или необычных изменениях обратитесь к урологу." },
        { h: "Для мужа", x: "Если жена говорит о боли — сразу остановитесь и не воспринимайте это как обиду. Поддержите её в походе к врачу, при необходимости сходите вместе. На время лечения другие виды близости — ласки, массаж, объятия — сохранят связь. Ваше терпение и забота ускоряют выздоровление." },
        { h: "📚 Источники", x: "• Американский колледж акушеров-гинекологов (ACOG): «Когда близость болезненна» — руководство для пациентов.\n• Рекомендации Международного общества по изучению сексуального здоровья женщин (ISSWSH).\n• Pacik P. (2014) и др. — результаты лечения вагинизма.\nЭто не медицинская консультация. При боли обратитесь к врачу." }
      ]
    }
  },
  {
    id: "baby", c: "hlth", e: "🤰", art: "lips", min: 6,
    uz: {
      t: "Homiladorlik va tug'ruqdan keyin", d: "Bu davrda yaqinlik qanday o'zgaradi va nima xavfsiz.",
      p: [
        { h: "Homiladorlikda yaqinlik", x: "Agar homiladorlik asoratsiz kechayotgan bo'lsa, shifokorlarning umumiy fikriga ko'ra, yaqinlik odatda xavfsiz. Bola bachadon ichida suyuqlik va mushaklar bilan yaxshi himoyalangan. Lekin har bir homiladorlik har xil — shuning uchun o'z shifokoringizdan albatta so'rang." },
        { h: "Qachon to'xtatish kerak", x: "Shifokor yaqinlikdan saqlanishni maslahat berishi mumkin, agar:\n• qon ketish bo'lsa;\n• yo'ldosh pastda joylashgan bo'lsa;\n• erta tug'ish xavfi bo'lsa;\n• suv ketgan bo'lsa.\nOg'riq, qon yoki suyuqlik ketsa — darhol shifokorga murojaat qiling." },
        { h: "Istak o'zgaradi", x: "Homiladorlikda istak to'lqinlarga o'xshaydi: birinchi oylarda ko'ngil aynish va charchoq uni pasaytirishi, o'rta oylarda esa ko'tarilishi mumkin. Oxirgi oylarda katta qorin noqulaylik tug'diradi. Bularning hammasi normal. Er uchun eng muhimi — bosim emas, tushunish va maqtov." },
        { h: "Qulaylik", x: "Qorin kattalashgani sari qorinni bosmaydigan, yonboshlab yotadigan holatlar qulayroq bo'ladi. Sekinlik, ko'proq yostiq va doimiy savol: «Senga qulaymi?» Yaqinlik faqat bitta harakat emas — massaj (ayniqsa bel va oyoq) bu davrda ayniqsa yoqimli bo'ladi." },
        { h: "Tug'ruqdan keyin: qachon?", x: "Tana tiklanishi uchun vaqt kerak. Ko'p shifokorlar taxminan 4–6 hafta kutishni va avval tug'ruqdan keyingi ko'rikdan o'tishni maslahat beradi. Kesarcha yoki tikuvlar bo'lsa, bu muddat uzoqroq bo'lishi mumkin. Asosiy qoida — ayol o'zini jismonan va ruhan tayyor his qilganda." },
        { h: "Tug'ruqdan keyingi o'zgarishlar", x: "• Emizish davrida gormonlar tufayli quruqlik ko'p uchraydi — namlovchi moy yordam beradi.\n• Charchoq va uyqusizlik istakni pasaytiradi.\n• Ayol o'z tanasidan uyalishi mumkin — erning mehr va maqtovi juda muhim.\n• Birinchi marta sekin va ehtiyotkor bo'ling; og'riq bo'lsa — to'xtang." },
        { h: "Homiladorlikdan saqlanish", x: "Muhim: tug'ruqdan keyin birinchi hayz kelmasdan oldin ham yana homilador bo'lish mumkin. Emizish ham to'liq himoya emas. Shuning uchun yaqinlikni qayta boshlashdan oldin shifokor bilan qaysi usul sizga mos ekanini gaplashib oling." },
        { h: "Ruhiy holatga e'tibor", x: "Tug'ruqdan keyin bir-ikki hafta ko'z yoshi va kayfiyat o'zgarishi ko'p uchraydi. Lekin tushkunlik ikki haftadan ko'proq davom etsa, hech narsa quvontirmasa, bolaga bog'lanish qiyin bo'lsa yoki yomon o'ylar kelsa — bu tug'ruqdan keyingi depressiya bo'lishi mumkin. Bu davolanadi. Darhol shifokorga murojaat qiling." },
        { h: "📚 Manbalar", x: "• Amerika akusher-ginekologlar kolleji (ACOG): homiladorlikda yaqinlik bo'yicha bemorlar uchun savol-javoblar.\n• ACOG (2018). Tug'ruqdan keyingi parvarishni yaxshilash, 736-sonli tavsiya.\n• Jahon sog'liqni saqlash tashkiloti (JSST): tug'ruqdan keyingi parvarish bo'yicha tavsiyalar (2022).\nBu tibbiy maslahat emas. O'z shifokoringiz tavsiyasi har doim birinchi o'rinda." }
      ]
    },
    ru: {
      t: "Беременность и после родов", d: "Как меняется близость в этот период и что безопасно.",
      p: [
        { h: "Близость во время беременности", x: "Если беременность протекает без осложнений, по общему мнению врачей, близость обычно безопасна. Ребёнок хорошо защищён жидкостью и мышцами матки. Но каждая беременность индивидуальна — поэтому обязательно спросите своего врача." },
        { h: "Когда нужно остановиться", x: "Врач может посоветовать воздержаться от близости, если:\n• есть кровотечение;\n• плацента расположена низко;\n• есть риск преждевременных родов;\n• отошли воды.\nПри боли, кровотечении или выделении жидкости — сразу обратитесь к врачу." },
        { h: "Желание меняется", x: "Во время беременности желание похоже на волны: в первые месяцы тошнота и усталость могут его снижать, в средние — повышать. В последние месяцы большой живот создаёт неудобства. Всё это нормально. Для мужа главное — не давление, а понимание и комплименты." },
        { h: "Удобство", x: "По мере роста живота удобнее позы, где на живот нет давления, — например, лёжа на боку. Неспешность, больше подушек и постоянный вопрос: «Тебе удобно?» Близость — это не одно действие: массаж (особенно поясницы и ног) в этот период особенно приятен." },
        { h: "После родов: когда?", x: "Телу нужно время на восстановление. Многие врачи советуют подождать примерно 4–6 недель и сначала пройти послеродовой осмотр. После кесарева сечения или швов срок может быть больше. Главное правило — когда женщина чувствует себя готовой физически и эмоционально." },
        { h: "Изменения после родов", x: "• Во время кормления грудью из-за гормонов часто бывает сухость — поможет лубрикант.\n• Усталость и недосып снижают желание.\n• Женщина может стесняться своего тела — любовь и комплименты мужа очень важны.\n• В первый раз — медленно и бережно; если больно — остановитесь." },
        { h: "Контрацепция", x: "Важно: после родов можно снова забеременеть ещё до первых месячных. Кормление грудью тоже не даёт полной защиты. Поэтому перед возобновлением близости обсудите с врачом, какой метод вам подходит." },
        { h: "Внимание к настроению", x: "В первые одну-две недели после родов слёзы и перепады настроения встречаются часто. Но если подавленность длится больше двух недель, ничего не радует, трудно привязаться к ребёнку или появляются плохие мысли — это может быть послеродовая депрессия. Она лечится. Сразу обратитесь к врачу." },
        { h: "📚 Источники", x: "• Американский колледж акушеров-гинекологов (ACOG): вопросы и ответы о близости во время беременности.\n• ACOG (2018). Оптимизация послеродового ухода, заключение комитета № 736.\n• Всемирная организация здравоохранения (ВОЗ): рекомендации по послеродовому уходу (2022).\nЭто не медицинская консультация. Рекомендации вашего врача всегда важнее." }
      ]
    }
  }
);
