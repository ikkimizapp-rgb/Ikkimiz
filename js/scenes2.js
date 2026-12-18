// Ikkimiz — oddiy sahnalar (1-qism): Birinchi uchrashuv, Doktor qabuli, Mehmonxona, Taqiqlangan sevgi.
// Tuzilishi scenes.js bilan bir xil. sus: 1 — yengil shubha (har bosqichda 1–2 ta xavf).
window.SCENES.push(
  {
    id: "firstdate", e: "💐", art: "pose",
    uz: {
      t: "Birinchi uchrashuv — qaytadan", d: "O'sha birinchi uchrashuvingizni qaytadan o'ynaysiz. Faqat bu safar hayajon kamroq, jasorat ko'proq — va kecha boshqacha tugaydi.",
      ra: "birinchi uchrashuvga kelgan yigit — o'sha paytdagi o'zingiz", rb: "uni kutdirib qo'ygan qiz — o'sha paytdagi o'zingiz",
      set: "Birinchi uchrashuvingiz qayerda bo'lgan bo'lsa, uyda o'shanga o'xshatib qo'ying: kafe, park skameykasi yoki choyxona. O'shanda kiygan kiyimga o'xshash narsa kiying. {A} qo'lida bitta gul (yoki gul rasmi), {B} bir necha daqiqa kechikib keladi.",
      rule: "Siz bir-biringizni hali yaxshi tanimaysiz. Turmushdagi hech bir xotira yo'q — faqat o'sha kun.",
      cards: {
        a: [
          { c: "Siz o'sha kuni uch kun oldindan nima deyishni yodlab qo'ygansiz — va uni ko'rgan zahoti hammasini unutdingiz.", g: "O'shanda aytolmagan gapingizni ayting — va bu kecha uni uyingizga olib boring.", gs: "O'shanda aytolmagan gapingizni ayting va uning qo'lini ushlang.", l: "Men buni ko'p marta mashq qilgandim… baribir chiqmayapti." },
          { c: "Siz uni birinchi ko'rganingizdayoq «shu qiz bo'ladi» deb o'ylagansiz. Bugun buni bilib qo'yishi kerak.", g: "Uni shunday maftun qilingki, kechani u o'zi davom ettirishni taklif qilsin — va kecha to'shakda tugasin.", gs: "Uni shunday maftun qilingki, ikkinchi uchrashuvni u o'zi taklif qilsin.", l: "Sizni birinchi ko'rganimda bir narsani bilib qoldim." },
          { c: "O'sha kuni siz juda tortinchoq edingiz va uni o'pmasdan uyiga kuzatib qo'ygansiz. Bu safar boshqacha bo'ladi.", g: "Bu safar xayrlashmang: uni o'zingizga qoldiring va tongni birga kutib oling.", gs: "Bu safar uni uyiga kuzatib, eshik oldida o'ping.", l: "O'shanda bir xatoga yo'l qo'ygandim. Bugun takrorlamayman." }
        ],
        b: [
          { c: "Siz o'sha kuni ataylab kechikkansiz — u kutadimi-yo'qmi, bilmoqchi edingiz.", g: "Uni sabrsiz qiling: kechaning oxirida birinchi qadamni u emas, siz qo'ying — va uni o'zingiz bilan olib keting.", gs: "Nega kechikkaningizni aytmay, uni o'zingizni kuzatib qo'yishga ko'ndiring.", l: "Kechikkanim uchun uzr… aslida ataylab edi." },
          { c: "Dugonalaringiz «u senga to'g'ri kelmaydi» deyishgan. Siz esa buni tekshirgani keldingiz.", g: "Dugonalaringiz nohaq ekanini isbotlang — bu kecha u bilan yaqinlik qiling.", gs: "Undan bitta sirini bilib oling, uni hech kim bilmasin.", l: "Menga siz haqingizda ko'p narsa aytishdi." },
          { c: "Siz o'sha kuni uni birinchi bo'lib o'pmoqchi bo'lgansiz, lekin jur'at etmagansiz.", g: "Bu safar birinchi o'pichni o'zingiz boshlang — va to'xtamang.", gs: "Bu safar birinchi o'pichni o'zingiz boshlang.", l: "Bilasizmi, men o'shanda nima qilmoqchi edim?" }
        ]
      },
      st: [
        { t: "Kutish", x: "{A} uchrashuv joyida gul bilan kutyapti. Soatiga qaraydi. {B} kechikib, shoshib keladi. O'sha birinchi daqiqalarning noqulayligini qayta yashang.", s: ["b", "Uzr, ko'p kutib qoldingizmi?"], m: 2 },
        { t: "Birinchi so'zlar", x: "O'tiring. Bir-biringizga birinchi marta qaragandek qarang. O'sha kuni nimalar haqida gaplashgan bo'lsangiz — shular haqida gaplashing, lekin bu safar dadilroq.", s: ["a", "Sizni ko'rmasdan oldin qanday tasavvur qilgandim, bilasizmi?"], m: 4,
          ch: { q: "{B} kulib so'radi: «Menga bu gulni kim tanladi — siz yoki do'koningizdagi sotuvchi?» {A} nima deydi?", o: [["«Uch do'kon aylandim»", "U gulni hidlab, birinchi marta chin dildan jilmaydi."], ["«Sotuvchi. Lekin rangini men tanladim»", "Ikkovingiz kuldingiz — muz eridi."], ["«Gul sizga loyiq emas edi, boshqasini topa olmadim»", "Uning yonoqlari qizardi."]] } },
        { t: "Sayr", x: "Uchrashuv joyidan turib, xonada sekin «sayr» qiling. Yelkalar tegib ketadi. Navbat bilan bir-biringizga o'sha paytda aytolmagan bittadan gapni ayting.", s: ["b", "O'sha kuni sizga bir narsa demoqchi edim…"], m: 5 },
        { t: "O'sha qilinmagan narsa", x: "O'sha birinchi kuni nima qilishga jur'at etmagan bo'lsangiz — bugun qiling: qo'l ushlash, quchoqlash, birinchi o'pich…", s: ["a", "O'shanda bunga yuragim yetmagan edi."], m: 4 },
        { t: "Kuzatish", x: "O'sha kuni u yerda xayrlashgansiz. Bugun esa eshik oldida to'xtaysiz… va hech kim ketishni istamaydi.", s: ["b", "Ichkariga kirasizmi… yoki bu ham birinchi uchrashuv uchun juda tezmi?"], m: 3 }
      ],
      tw: [
        { x: "Yomg'ir boshlandi! Bitta soyabon ostida juda yaqin turishga majbursiz." },
        { x: "Yon tomondan qo'shiq eshitildi — aynan sizning to'yingizda yangragan qo'shiq. Sekin raqsga tushing." },
        { x: "Kimdir sizni «er-xotin» deb o'ylab, rasmga tushirib qo'ymoqchi. Rad etmang — bir-biringizga yaqin turing." },
        { to: "a", x: "Hozir unga birinchi marta «siz» emas, «sen» deb murojaat qiling — va qarang, nima bo'ladi." },
        { to: "b", x: "Uning qulog'iga shivirlang: «Agar hozir o'psangiz, qarshilik qilmayman»." }
      ],
      end: {
        soft: "Eshik oldida uzoq quchoqlashdingiz. Bu safar o'pich ham bo'ldi — shirin va sekin. «Ertaga ham ko'rishamizmi?» — «Butun umr ko'rishamiz.»",
        hot: "Bu safar xayrlashuv bo'lmadi. Eshik yopildi, gul stol ustida qoldi… O'sha kuni boshlangan hikoyaning eng qizg'in bobi — hozir. Qolganini o'zingiz davom ettirasiz.",
        fail: "Bugun ham o'sha kundagidek tortinib qoldingiz — gaplar chiqmadi, qo'llar uchrashmadi. Lekin hech gap emas: haqiqiy hayotda baribir bir-biringizni topgansiz 💞"
      }
    },
    ru: {
      t: "Первое свидание — заново", d: "Вы заново играете своё первое свидание. Только на этот раз меньше волнения, больше смелости — и вечер закончится иначе.",
      ra: "парень, пришедший на первое свидание, — вы тогдашний", rb: "девушка, которая заставила его ждать, — вы тогдашняя",
      set: "Устройте дома что-то похожее на место вашего первого свидания: кафе, скамейку в парке или чайхану. Наденьте что-то похожее на тогдашнюю одежду. У партнёра в роли парня — цветок (или картинка цветка), девушка приходит на несколько минут позже.",
      rule: "Вы ещё плохо знаете друг друга. Никаких воспоминаний о браке — только тот самый день.",
      cards: {
        a: [
          { c: "В тот день вы за три дня выучили, что скажете, — и забыли всё, как только её увидели.", g: "Скажите то, что не смогли сказать тогда, — и этой ночью уведите её к себе.", gs: "Скажите то, что не смогли сказать тогда, и возьмите её за руку.", l: "Я столько раз это репетировал… и всё равно не выходит." },
          { c: "Увидев её впервые, вы подумали: «Это она». Сегодня она должна об этом узнать.", g: "Очаруйте её так, чтобы она сама предложила продолжить вечер — и пусть он закончится в постели.", gs: "Очаруйте её так, чтобы второе свидание предложила она сама.", l: "Когда я увидел вас впервые, я кое-что понял." },
          { c: "Тогда вы были очень застенчивы и проводили её до дома, так и не поцеловав. На этот раз всё будет иначе.", g: "На этот раз не прощайтесь: оставьте её у себя и встретьте рассвет вместе.", gs: "На этот раз, проводив её, поцелуйте у двери.", l: "Тогда я совершил одну ошибку. Сегодня я её не повторю." }
        ],
        b: [
          { c: "В тот день вы опоздали нарочно — хотели узнать, будет ли он ждать.", g: "Доведите его до нетерпения: в конце вечера первый шаг сделайте вы — и уведите его с собой.", gs: "Не объясняя, почему опоздали, уговорите его проводить вас.", l: "Простите, что опоздала… вообще-то нарочно." },
          { c: "Подруги говорили: «Он тебе не пара». А вы пришли это проверить.", g: "Докажите, что подруги ошибались, — этой ночью будьте с ним.", gs: "Узнайте его секрет, о котором никто не знает.", l: "Мне о вас много чего рассказывали." },
          { c: "Тогда вы хотели поцеловать его первой, но не решились.", g: "На этот раз начните первый поцелуй сами — и не останавливайтесь.", gs: "На этот раз начните первый поцелуй сами.", l: "Знаете, что я тогда хотела сделать?" }
        ]
      },
      st: [
        { t: "Ожидание", x: "{A} ждёт на месте встречи с цветком и смотрит на часы. {B} опаздывает и приходит, торопясь. Проживите заново неловкость тех первых минут.", s: ["b", "Простите, вы долго ждали?"], m: 2 },
        { t: "Первые слова", x: "Сядьте. Посмотрите друг на друга, будто впервые. Говорите о том же, о чём говорили в тот день, но на этот раз смелее.", s: ["a", "Знаете, как я вас представлял, пока не увидел?"], m: 4,
          ch: { q: "{B} со смехом спросила: «Кто выбирал этот цветок — вы или продавщица?» Что ответит {A}?", o: [["«Обошёл три магазина»", "Она понюхала цветок и впервые улыбнулась от души."], ["«Продавщица. Но цвет выбрал я»", "Вы оба рассмеялись — лёд растаял."], ["«Цветок был вас недостоин, другого не нашёл»", "Она покраснела."]] } },
        { t: "Прогулка", x: "Встаньте и медленно «прогуляйтесь» по комнате. Плечи касаются. По очереди скажите друг другу то, что не смогли сказать тогда.", s: ["b", "В тот день я хотела вам кое-что сказать…"], m: 5 },
        { t: "То, на что не решились", x: "На что вы не решились в тот первый день — сделайте сегодня: взять за руку, обнять, первый поцелуй…", s: ["a", "Тогда мне на это не хватило смелости."], m: 4 },
        { t: "Проводы", x: "В тот день вы попрощались. А сегодня останавливаетесь у двери… и никто не хочет уходить.", s: ["b", "Зайдёте… или для первого свидания это слишком быстро?"], m: 3 }
      ],
      tw: [
        { x: "Пошёл дождь! Под одним зонтом приходится стоять очень близко." },
        { x: "Где-то рядом заиграла песня — та самая, что звучала на вашей свадьбе. Медленно потанцуйте." },
        { x: "Кто-то принял вас за пару и хочет вас сфотографировать. Не отказывайтесь — встаньте ближе." },
        { to: "a", x: "Сейчас впервые обратитесь к ней на «ты» вместо «вы» — и посмотрите, что будет." },
        { to: "b", x: "Шепните ему на ухо: «Если вы сейчас меня поцелуете, я не буду сопротивляться»." }
      ],
      end: {
        soft: "У двери вы долго обнимались. На этот раз был и поцелуй — сладкий и медленный. «Увидимся завтра?» — «Увидимся всю жизнь».",
        hot: "На этот раз прощания не было. Дверь закрылась, цветок остался на столе… Самая жаркая глава истории, начавшейся в тот день, — прямо сейчас. Дальше продолжайте сами.",
        fail: "Сегодня вы снова растерялись, как в тот день: слова не шли, руки не встретились. Ничего страшного — в жизни вы всё равно нашли друг друга 💞"
      }
    }
  },
  {
    id: "doctor", e: "🩺", art: "act",
    uz: {
      t: "Doktor qabuli", d: "Kechki qabul. Klinikada hamma ketgan, faqat doktor va oxirgi bemor qoldi. Shikoyat oddiy — yurak tez urayapti. Sababi esa… shu xonada.",
      ra: "tajribali, jiddiy doktor — kechki navbatchilikda", rb: "kechki qabulga kelgan sirli bemor",
      set: "Bir xonani «qabulxona»ga aylantiring: stol, ikki stul, yorug' chiroq va divan («ko'rik kushetkasi»). {A}: oq ko'ylak, qo'lda daftar va ruchka. {B}: oddiy kiyim, ustidan palto. Hech qanday haqiqiy tibbiy asbob kerak emas — faqat qo'llar va so'zlar.",
      rule: "Doktor odobli va jiddiy bo'lishi shart — u faqat ruxsat so'rab teginadi. «Mumkinmi?» degan savolsiz hech narsa yo'q.",
      cards: {
        a: [
          { c: "Siz o'n besh yillik tajribali doktorsiz. Hech qachon bemorga bunchalik chalg'imagansiz — bugungacha.", g: "Jiddiyligingizni oxirigacha saqlang — birinchi qadamni u qo'ysin, keyin esa kecha qabulxonada tugasin.", gs: "Jiddiyligingizni oxirigacha saqlang — u sizni birinchi bo'lib quchoqlasin.", l: "Yuragingiz juda tez urayapti. Bunga nima sabab bo'lyapti?" },
          { c: "Bu bemor siznikiga uchinchi marta keldi — har safar shikoyati boshqa, nigohi esa bir xil.", g: "Uning haqiqiy «kasalligi»ni aniqlang — siz ekansiz — va bu kecha uni «davolang».", gs: "Uni rostini aytishga majbur qiling: nega aslida kelyapti?", l: "Menimcha, siz bu yerga davolanish uchun kelmayapsiz." },
          { c: "Ertaga boshqa shaharga ko'chib ketyapsiz — bu sizning bu klinikadagi oxirgi qabulingiz.", g: "Oxirgi qabulni unutilmas qiling: u bilan yaqinlik qiling.", gs: "Oxirgi qabulni unutilmas qiling: uni o'ping.", l: "Bugungi qabul — oxirgisi. Shuning uchun shoshilmayman." }
        ],
        b: [
          { c: "Siz aslida sog'lomsiz. Bu doktorni bir marta ko'cha-ko'yda ko'rib qolgansiz va bahona o'ylab topgansiz.", g: "Doktorni jiddiyligidan chiqaring — kecha u bilan yaqinlikda tugasin.", gs: "Doktorni bir marta bo'lsa ham kuldiring va uning raqamini oling.", l: "Doktor, menimcha, bu kasallikka faqat siz davo topasiz." },
          { c: "Sizning shikoyatingiz rost: oxirgi paytda uyqusizsiz, yuragingiz notinch. Sababini o'zingiz ham bilmaysiz.", g: "Ko'rik paytida uni o'z yuragingiz urishini his qilishga majbur qiling — va uni o'zingizga torting.", gs: "Ko'rik paytida uning qo'lini yuragingiz ustiga qo'ying.", l: "Uxlolmayapman, doktor. Faqat bir yuz ko'z oldimdan ketmaydi." },
          { c: "Siz jasur va o'yinqaroqsiz. Bu qabulni siz boshqarasiz — doktor emas.", g: "Rollarni almashtiring: oxirida «ko'rik»ni siz o'tkazing — va to'xtamang.", gs: "Oxirida rollarni almashtiring: endi siz uni «ko'rikdan» o'tkazing.", l: "Endi navbat menga, doktor. Yoting." }
        ]
      },
      st: [
        { t: "Qabulxona", x: "Kechki soat. {A} stolda yozib o'tiribdi. Eshik taqilladi — {B} kirdi. Rasmiy salomlashish, ism-familiya, yosh… lekin nigohlar allaqachon gaplashyapti.", s: ["a", "Kiring. Kech qoldingiz — men allaqachon ketmoqchi edim."], m: 2 },
        { t: "Shikoyat", x: "Bemor shikoyatini aytadi. Doktor savollar beradi va daftarga yozadi. Savollar asta-sekin shaxsiyroq bo'lib boradi.", s: ["a", "Xo'sh, nimadan shikoyat qilyapsiz?"], m: 4,
          ch: { q: "{B} kutilmaganda so'radi: «Doktor, sizda ham yurak tez urishi bo'ladimi?» {A} nima deydi?", o: [["«Faqat hozirgi kabi paytlarda»", "Bemor jilmaydi — doktorning jiddiyligida birinchi yoriq paydo bo'ldi."], ["«Savollarni men beraman»", "U yanada qiziqib qoldi — taqiqlangan narsa doim jozibali."], ["Javob bermay, uning ko'zlariga uzoq qarash", "Xonada sukunat cho'kdi — ikkovingiz ham hammasini tushundingiz."]] } },
        { t: "Ko'rik", x: "Doktor ruxsat so'rab, qo'lni ushlab tomir urishini sanaydi, yelkaga teginadi. Har teginishdan oldin — «Mumkinmi?». Bemor esa har safar «ha» deydi.", s: ["a", "Mumkinmi? Bir daqiqa jim turing… yurak urishingizni eshityapman."], m: 5 },
        { t: "Tashxis", x: "Doktor tashxisni aytadi — va u hech bir kitobda yo'q. Masofa qisqaradi, qabul qoidalari unutiladi.", s: ["b", "Xo'sh, doktor, tashxisim qanday?"], m: 4 },
        { t: "Davolash", x: "«Davolash» boshlanadi — u qanday bo'lishini ikkovingiz hal qilasiz. Klinika bo'sh, eshik qulflangan.", s: ["a", "Bu davolash bir kechada tugamaydi."], m: 3 }
      ],
      tw: [
        { x: "Klinikada chiroq o'chdi! Endi faqat stol chirog'i yonib turibdi — ko'rik qorong'ida davom etadi." },
        { x: "Doktor «shamollab qolgansiz» deb, bemorni o'z paltosiga o'rab qo'ydi." },
        { x: "Navbatchi hamshira telefon qildi: «Hammasi joyidami?» Doktor ovozini titratmasdan javob berishi kerak." },
        { to: "a", x: "Daftaringizga «tashxis» yozing va unga ko'rsating: «Sizga muhabbat yuqqan. Davosi — men»." },
        { to: "b", x: "Ko'rik paytida doktorning qulog'iga shivirlang: «Sizga bir sirni aytaymi?»" }
      ],
      end: {
        soft: "Qabul tugadi. Doktor bemorni klinika eshigigacha kuzatib qo'ydi va qo'liga retsept berdi: «Ertaga yana keling. Har kuni. Bir umr». Xayrlashuv o'pichi — uzoq va shirin.",
        hot: "Doktor eshikni qulfladi va oq ko'ylagini yechdi. «Bugungi qabul — kechgacha.» Qolganini o'zingiz davom ettirasiz — davolash endi boshlandi.",
        fail: "Bugun doktor juda jiddiy, bemor esa juda tortinchoq chiqdi — qabul rasmiy tugadi. Lekin retsept berildi: «Ertaga yana keling»."
      }
    },
    ru: {
      t: "Приём у доктора", d: "Вечерний приём. В клинике все ушли, остались только доктор и последний пациент. Жалоба простая — сердце бьётся слишком быстро. А причина… в этом кабинете.",
      ra: "опытный, строгий доктор на вечернем дежурстве", rb: "загадочный пациент на вечернем приёме",
      set: "Превратите комнату в «кабинет»: стол, два стула, яркая лампа и диван («кушетка для осмотра»). Доктор — в белой рубашке, с блокнотом и ручкой. Пациент — в обычной одежде, сверху пальто. Никаких настоящих медицинских инструментов — только руки и слова.",
      rule: "Доктор обязан быть вежливым и серьёзным — он касается только с разрешения. Ничего без вопроса «Можно?».",
      cards: {
        a: [
          { c: "Вы доктор с пятнадцатилетним стажем. Ни один пациент никогда вас так не отвлекал — до сегодняшнего дня.", g: "Сохраняйте серьёзность до конца — пусть первый шаг сделает она, а вечер закончится в кабинете.", gs: "Сохраняйте серьёзность до конца — пусть она первой вас обнимет.", l: "Ваше сердце бьётся очень быстро. Что тому причиной?" },
          { c: "Этот пациент приходит уже в третий раз — жалобы каждый раз разные, а взгляд один и тот же.", g: "Установите её настоящую «болезнь» — это вы — и этой ночью «вылечите» её.", gs: "Заставьте её признаться: зачем она на самом деле приходит?", l: "Мне кажется, вы приходите сюда не лечиться." },
          { c: "Завтра вы переезжаете в другой город — это ваш последний приём в этой клинике.", g: "Сделайте последний приём незабываемым: будьте с ней этой ночью.", gs: "Сделайте последний приём незабываемым: поцелуйте её.", l: "Сегодняшний приём — последний. Поэтому я не тороплюсь." }
        ],
        b: [
          { c: "На самом деле вы здоровы. Однажды вы увидели этого доктора на улице и придумали повод.", g: "Выведите доктора из его строгости — пусть вечер закончится близостью.", gs: "Хоть раз рассмешите доктора и получите его номер.", l: "Доктор, по-моему, от этой болезни лекарство найдёте только вы." },
          { c: "Ваша жалоба правдива: в последнее время вы не спите, сердце неспокойно. Причину вы и сами не знаете.", g: "Во время осмотра заставьте его почувствовать, как бьётся ваше сердце, — и притяните его к себе.", gs: "Во время осмотра положите его руку себе на сердце.", l: "Не могу уснуть, доктор. Одно лицо не выходит из головы." },
          { c: "Вы смелая и игривая. Этим приёмом руководите вы, а не доктор.", g: "Поменяйтесь ролями: в конце «осмотр» проводите вы — и не останавливайтесь.", gs: "В конце поменяйтесь ролями: теперь вы «осматриваете» его.", l: "Теперь моя очередь, доктор. Ложитесь." }
        ]
      },
      st: [
        { t: "Кабинет", x: "Поздний вечер. {A} пишет за столом. Стук в дверь — входит {B}. Официальное приветствие, имя, возраст… но взгляды уже разговаривают.", s: ["a", "Входите. Вы поздно — я уже собирался уходить."], m: 2 },
        { t: "Жалоба", x: "Пациент рассказывает о жалобе. Доктор задаёт вопросы и записывает в блокнот. Вопросы постепенно становятся всё личнее.", s: ["a", "Итак, на что жалуетесь?"], m: 4,
          ch: { q: "{B} неожиданно спросила: «Доктор, а у вас сердце тоже бывает так колотится?» Что ответит {A}?", o: [["«Только в такие моменты, как сейчас»", "Пациентка улыбнулась — в строгости доктора появилась первая трещина."], ["«Вопросы здесь задаю я»", "Она заинтересовалась ещё больше — запретное всегда притягивает."], ["Промолчать и долго смотреть ей в глаза", "В кабинете повисла тишина — вы оба всё поняли."]] } },
        { t: "Осмотр", x: "С разрешения доктор берёт руку и считает пульс, касается плеча. Перед каждым касанием — «Можно?». Пациент каждый раз отвечает «да».", s: ["a", "Можно? Минутку тишины… я слушаю ваше сердце."], m: 5 },
        { t: "Диагноз", x: "Доктор ставит диагноз — такого нет ни в одной книге. Расстояние сокращается, правила приёма забыты.", s: ["b", "Ну что, доктор, какой у меня диагноз?"], m: 4 },
        { t: "Лечение", x: "Начинается «лечение» — каким оно будет, решаете вы оба. Клиника пуста, дверь заперта.", s: ["a", "Это лечение за одну ночь не закончится."], m: 3 }
      ],
      tw: [
        { x: "В клинике погас свет! Горит только настольная лампа — осмотр продолжается в полумраке." },
        { x: "Доктор сказал: «Вы простыли» — и укутал пациента в своё пальто." },
        { x: "Звонит дежурная медсестра: «Всё в порядке?» Доктор должен ответить, не дрогнув голосом." },
        { to: "a", x: "Напишите в блокноте «диагноз» и покажите ей: «Заражение любовью. Лекарство — я»." },
        { to: "b", x: "Во время осмотра шепните доктору на ухо: «Рассказать вам секрет?»" }
      ],
      end: {
        soft: "Приём окончен. Доктор проводил пациента до двери клиники и дал рецепт: «Приходите завтра. Каждый день. Всю жизнь». Прощальный поцелуй — долгий и сладкий.",
        hot: "Доктор запер дверь и снял белую рубашку. «Сегодняшний приём — до утра». Дальше продолжайте сами — лечение только началось.",
        fail: "Сегодня доктор оказался слишком строгим, а пациент слишком застенчивым — приём закончился официально. Но рецепт выписан: «Приходите завтра»."
      }
    }
  },
  {
    id: "hotel", e: "🏨", art: "pose", sus: 1,
    uz: {
      t: "Mehmonxona", d: "Tungi navbatchilik. Mehmonxonaga kechqurun yolg'iz mehmon keldi. Resepsiyada esa — bitta xodim. Qoidalar qat'iy: xodim mehmon xonasiga kirishi mumkin emas…",
      ra: "bir kechaga to'xtagan yolg'iz mehmon", rb: "tungi navbatchi — resepsiya xodimi",
      set: "Bir burchak — «resepsiya» (stol va qo'ng'iroqcha yoki qoshiq bilan stakan), boshqa xona — «mehmon xonasi»: xira chiroq, sochiq, bitta sham. Telefonni ovozi bilan yoningizga qo'ying — u mehmonxonadagi xavflardan ogohlantiradi. {B}: ko'ylak va «ism-belgi», {A}: sumka yoki chamadon.",
      rule: "Xodimni xonada ko'rib qolishsa — ishdan bo'shatiladi. Hech kim sezmasligi kerak.",
      cards: {
        a: [
          { c: "Siz ish safaridagi muhandissiz. Ertaga muhim uchrashuv — lekin hozir faqat resepsiyadagi nigoh haqida o'ylayapsiz.", g: "Uni xonangizga «nimadir buzildi» bahonasida chaqiring — va kecha shu xonada tugasin.", gs: "Uni xonangizga chaqirib, kamida bitta o'pich oling.", l: "Xonamda nimadir ishlamayapti… balki o'zingiz ko'rib berarsiz?" },
          { c: "Siz bu mehmonxonaga har oy kelasiz — faqat uning navbatchiligi kunlari. U buni hali payqamagan.", g: "Bu safar unga haqiqatni ayting — va tunni u bilan o'tkazing.", gs: "Unga haqiqatni ayting va uning qo'lini ushlang.", l: "Men bu mehmonxonani tasodifan tanlamaganman." },
          { c: "Siz uzoq yo'ldan charchab keldingiz. Bu kechada faqat dam olmoqchi edingiz — rejangiz buzildi.", g: "Uni xonangizda qoldiring — tongacha.", gs: "Uni xonangizda kamida bir piyola choyga olib qoling.", l: "Bu kecha dam ololmayman shekilli… sizning aybingiz bilan." }
        ],
        b: [
          { c: "Siz bu ishda bir yildan beri ishlaysiz va hech qachon qoidani buzmagansiz. Bugun buzasiz.", g: "Qoidani buzing: uning xonasiga o'zingiz boring va u bilan yaqinlik qiling.", gs: "Navbatchilik oxirida uning xonasiga o'zingiz boring va uni o'ping.", l: "Bizga mehmonlar xonasiga kirish taqiqlangan… odatda." },
          { c: "Siz yashirincha xatlarni o'qiysiz: bu mehmon kecha kelganida kitobga ismingizni chizib ketgan.", g: "Undan bu nimani anglatishini bilib oling — javob to'shakda chiqsin.", gs: "Undan bu nimani anglatishini bilib oling va o'zingiz birinchi bo'lib quchoqlang.", l: "Mehmonlar kitobida qiziq bir narsa ko'rdim…" },
          { c: "Navbatchiligingiz tongda tugaydi — keyin ikki hafta ta'tildasiz. Bugun — oxirgi imkoniyat.", g: "Navbatchilik tugashidan oldin u bilan yaqinlik qiling — lekin hech kim sezmasin.", gs: "Navbatchilik tugashidan oldin uning raqamini oling va xayrlashuv o'pichini bering.", l: "Tongda navbatim tugaydi. Undan keyin meni topa olmaysiz." }
        ]
      },
      st: [
        { t: "Ro'yxatdan o'tish", x: "{A} resepsiyaga keladi. {B} hujjatni so'raydi, kalitni beradi. Rasmiy gaplar — lekin barmoqlar kalit ustida bir lahza uzoqroq qoladi.", s: ["b", "Xush kelibsiz. Necha kechaga qolasiz?"], m: 2 },
        { t: "Tungi qo'ng'iroq", x: "{A} xonasidan resepsiyaga qo'ng'iroq qiladi (bir-biringizdan uzoqroq turib gaplashing). Bahona — kerak, sabab — boshqa.", s: ["a", "Kechirasiz, xonamda chiroq yonmayapti. Kimdir yordam bera oladimi?"], m: 3,
          evs: [
            { k: "hush", x: "☎️ Boshqa mehmon resepsiyaga kelib qo'ng'iroqchani chaldi! {B}, telefonni bir lahza yoping — jim!", b: "Jim turdik" },
            { k: "ask", x: "📋 Katta menejer telefonda: «Kim bilan uzoq gaplashyapsan?»", o: [["«Mehmon xonasida chiroq buzilibdi»", 0], ["«Hech kim bilan»", 20], ["Telefonni qo'yib qo'yish", 30]] }
          ] },
        { t: "Xonaga", x: "{B} «chiroqni tuzatish» uchun xonaga keldi. Eshik yarim ochiq. Har bir qadam tovushi eshitiladi.", s: ["b", "Faqat bir daqiqaga keldim. Ko'rsating, nima buzildi?"], m: 4,
          evs: [
            { k: "hide", x: "🚶 Yo'lakda qorovulning qadamlari! {B}, eshik ortiga yashiring!", b: "Yashirindik" },
            { k: "hush", x: "🔔 Resepsiyada qo'ng'iroqcha chalindi — kimdir kutyapti. Shivirlab gaplashing!", b: "Pichirlayapmiz" }
          ] },
        { t: "Qolib ketish", x: "Chiroq allaqachon yonyapti — lekin {B} ketmayapti. Eshik yopildi. Navbatchilik qoidalari ortda qoldi.", s: ["a", "Chiroq tuzaldi. Lekin siz hali ketmang."], m: 5,
          evs: [
            { k: "ask", x: "📞 {B}ning telefoniga menejer yozdi: «Resepsiyada yo'qsan. Qayerdasan?»", o: [["«Mehmonga sochiq olib chiqdim»", 0], ["«Hojatxonadaman»", 10], ["Javob bermaslik", 30]] },
            { k: "hush", x: "🚪 Qo'shni xonaning eshigi ochildi — devor juda yupqa. Ovozsiz!", b: "Ovozsizmiz" }
          ] },
        { t: "Tong", x: "Tong yaqin. {B} navbatchilikka hech narsa bo'lmagandek qaytishi kerak. Oxirgi daqiqalar…", s: ["b", "Navbatim tugashiga bir soat qoldi…"], m: 3,
          evs: [
            { k: "ask", x: "👔 Ertalabki smena xodimi erta keldi: «{B} qayerda?»", o: [["{B} tezda resepsiyaga qaytib: «Shu yerdaman!»", 0], ["«Omborxonada edim»", 10], ["Kech qolib, indamaslik", 30]] }
          ] }
      ],
      end: {
        soft: "Navbatchilik tugadi. Resepsiyada xayrlashdingiz — kalit stol ustida, qo'llar bir lahza tutashdi. «Keyingi oy yana kelaman.» — «Men kutaman.»",
        hot: "Eshik yopildi, «Bezovta qilmang» belgisi ilindi. Bu tunda mehmonxonada faqat bitta band xona bor — sizniki. Qolganini o'zingiz davom ettirasiz.",
        fail: "🚨 Menejer eshikni ochdi: «Bu yerda nima qilyapsan?!» Navbatchilik qoidasi buzilgani ma'lum bo'ldi…"
      }
    },
    ru: {
      t: "Отель", d: "Ночная смена. Вечером в отель заселился одинокий гость. На ресепшене — один сотрудник. Правила строгие: сотруднику нельзя заходить в номер гостя…",
      ra: "одинокий гость, остановившийся на одну ночь", rb: "ночной администратор на ресепшене",
      set: "Один угол — «ресепшен» (стол и звонок или ложка со стаканом), другая комната — «номер»: приглушённый свет, полотенце, одна свеча. Положите телефон рядом со звуком — он предупредит об опасностях в отеле. Администратор — в рубашке с «бейджем», гость — с сумкой или чемоданом.",
      rule: "Если сотрудника заметят в номере — уволят. Никто не должен ничего заподозрить.",
      cards: {
        a: [
          { c: "Вы инженер в командировке. Завтра важная встреча — но сейчас вы думаете только о взгляде с ресепшена.", g: "Вызовите её в номер под предлогом «что-то сломалось» — и пусть ночь закончится в этом номере.", gs: "Вызовите её в номер и получите хотя бы один поцелуй.", l: "У меня в номере что-то не работает… может, посмотрите сами?" },
          { c: "Вы приезжаете в этот отель каждый месяц — только в её смены. Она этого ещё не заметила.", g: "На этот раз скажите ей правду — и проведите с ней ночь.", gs: "Скажите ей правду и возьмите её за руку.", l: "Я выбрал этот отель не случайно." },
          { c: "Вы приехали уставшим с долгой дороги. Хотели этой ночью только отдохнуть — план сорвался.", g: "Оставьте её в своём номере — до утра.", gs: "Задержите её в номере хотя бы на чашку чая.", l: "Кажется, этой ночью мне не отдохнуть… по вашей вине." }
        ],
        b: [
          { c: "Вы работаете здесь год и ни разу не нарушали правил. Сегодня нарушите.", g: "Нарушьте правило: сами придите к нему в номер и будьте с ним.", gs: "В конце смены сами придите к нему в номер и поцелуйте его.", l: "Нам запрещено заходить в номера гостей… обычно." },
          { c: "Вы тайком читаете книгу отзывов: вчера этот гость нарисовал в ней ваше имя.", g: "Узнайте, что это значит, — пусть ответ прозвучит в постели.", gs: "Узнайте, что это значит, и первой его обнимите.", l: "Я нашла кое-что интересное в книге гостей…" },
          { c: "Ваша смена закончится утром — потом у вас две недели отпуска. Сегодня последний шанс.", g: "До конца смены будьте с ним — но так, чтобы никто не заметил.", gs: "До конца смены возьмите его номер телефона и подарите прощальный поцелуй.", l: "Утром моя смена закончится. После этого вы меня не найдёте." }
        ]
      },
      st: [
        { t: "Заселение", x: "{A} подходит к ресепшену. {B} просит документ, выдаёт ключ. Официальные слова — но пальцы на ключе задерживаются на мгновение дольше.", s: ["b", "Добро пожаловать. На сколько ночей?"], m: 2 },
        { t: "Ночной звонок", x: "{A} звонит из номера на ресепшен (разговаривайте, стоя подальше друг от друга). Нужен предлог — а причина совсем другая.", s: ["a", "Простите, у меня в номере не горит свет. Кто-нибудь может помочь?"], m: 3,
          evs: [
            { k: "hush", x: "☎️ Другой гость подошёл к ресепшену и звонит в звонок! {B}, прикройте трубку — тихо!", b: "Молчим" },
            { k: "ask", x: "📋 Старший менеджер по телефону: «С кем так долго разговариваешь?»", o: [["«У гостя сломался свет в номере»", 0], ["«Ни с кем»", 20], ["Положить трубку", 30]] }
          ] },
        { t: "В номер", x: "{B} пришла в номер «починить свет». Дверь приоткрыта. Слышен каждый шаг.", s: ["b", "Я на минутку. Показывайте, что сломалось?"], m: 4,
          evs: [
            { k: "hide", x: "🚶 В коридоре шаги охранника! {B}, спрячьтесь за дверью!", b: "Спрятались" },
            { k: "hush", x: "🔔 На ресепшене звонок — кто-то ждёт. Говорите шёпотом!", b: "Шепчем" }
          ] },
        { t: "Остаться", x: "Свет давно горит — но {B} не уходит. Дверь закрыта. Правила смены остались позади.", s: ["a", "Свет починили. Но вы пока не уходите."], m: 5,
          evs: [
            { k: "ask", x: "📞 Администратору пишет менеджер: «Тебя нет на ресепшене. Ты где?»", o: [["«Отнесла гостю полотенца»", 0], ["«В туалете»", 10], ["Не отвечать", 30]] },
            { k: "hush", x: "🚪 Открылась дверь соседнего номера — стены очень тонкие. Ни звука!", b: "Ни звука" }
          ] },
        { t: "Утро", x: "Скоро утро. {B} должна вернуться на ресепшен, будто ничего не было. Последние минуты…", s: ["b", "До конца моей смены — час…"], m: 3,
          evs: [
            { k: "ask", x: "👔 Сменщик пришёл раньше: «А где администратор?»", o: [["Быстро вернуться: «Я здесь!»", 0], ["«Была на складе»", 10], ["Опоздать и промолчать", 30]] }
          ] }
      ],
      end: {
        soft: "Смена закончилась. Вы попрощались у ресепшена — ключ на столе, руки на миг встретились. «В следующем месяце приеду снова». — «Я буду ждать».",
        hot: "Дверь закрылась, табличка «Не беспокоить» повешена. Этой ночью в отеле занят только один номер — ваш. Дальше продолжайте сами.",
        fail: "🚨 Менеджер открыл дверь: «Что ты здесь делаешь?!» Нарушение правил смены раскрыто…"
      }
    }
  },
  {
    id: "forbidden", e: "🌹", art: "lips", sus: 1,
    uz: {
      t: "Taqiqlangan sevgi", d: "Ikki yosh bir-birini sevadi. Lekin ikki oila orasida eski adovat bor — ularga uchrashish qat'iyan taqiqlangan. Kechasi, bog'da, hamma uxlagach…",
      ra: "qo'shni mahalladagi yigit — oilasi qizning oilasi bilan arazlashgan", rb: "qattiqqo'l otaning qizi",
      set: "Xonani «tungi bog'»ga aylantiring: chiroqni o'chiring, faqat bitta kichik chiroq yoki sham. Deraza yoki eshik — «darvoza». Telefonni ovozi bilan yoningizga qo'ying — u uydagilardan ogohlantiradi. {A} «devordan oshib» keladi, {B} uydan sekin chiqadi.",
      rule: "Uydagilar uyg'onmasligi kerak. Faqat shivir, faqat soyada.",
      cards: {
        a: [
          { c: "Otangiz sizga boshqa qizni unashtirib qo'ymoqchi. Bugun — sizda bor oxirgi erkin kecha.", g: "Undan va'da oling: «Men faqat seniki bo'laman» — va bu kecha uni o'ping, o'pich uzoq bo'lsin.", gs: "Undan va'da oling: «Men faqat seniki bo'laman».", l: "Ular meni boshqa bilan bog'lamoqchi. Men esa faqat seni ko'ryapman." },
          { c: "Siz unga yuz marta xat yozgansiz, lekin bittasini ham yubormagansiz. Bugun ulardan birini olib keldingiz.", g: "Xatni o'zingiz o'qib bering — va u sizga keyingi uchrashuv sanasini aytsin.", gs: "Xatni o'zingiz o'qib bering va uning qo'lini ushlang.", l: "Men senga yuz marta yozganman. Bu — birinchisi, yuborolganim." },
          { c: "Siz u bilan qochib ketishni rejalashtiryapsiz. U hali bilmaydi.", g: "Unga qochish rejasini ayting — va u «Ha» desin. Qachon — keyingi uchrashuvda hal qilasiz.", gs: "Unga rejani ayting va «o'ylab ko'raman» degan javobni oling.", l: "Bir kun kelib hech kimdan qo'rqmay yashaymiz. Bilasanmi qachon?" }
        ],
        b: [
          { c: "Otangiz sizni bu yigit bilan ikki marta ko'rib qolgan. Uchinchisi — oxirgisi bo'lishi mumkin.", g: "Uni o'zingizni oilangizdan so'rashga ko'ndiring — va xayrlashuvda uni o'zingiz o'ping.", gs: "Uni oilangizdan so'rashga ko'ndiring.", l: "Agar meni rostdan sevsang — eshigimizni oddiy mehmondek taqillat." },
          { c: "Sizni ertaga uzoq qarindoshlarnikiga jo'natishadi — bir oyga.", g: "Uni bir oy kutishga ko'ndiring — va sizni unutmasligi uchun «iz» qoldiring: uzoq, unutilmas o'pich.", gs: "Uni bir oy kutishga ko'ndiring.", l: "Ertaga meni olib ketishadi. Kutasanmi?" },
          { c: "Siz jasursiz va oilangizdan qo'rqmaysiz — lekin u qo'rqadi.", g: "Uni jasoratga undang: keyingi uchrashuvni kunduzi, hammaning ko'z oldida belgilang.", gs: "Uni o'zingizni hammaning ko'z oldida kuzatib qo'yishga ko'ndiring.", l: "Men yashirinishdan charchadim." }
        ]
      },
      st: [
        { t: "Darvoza oldida", x: "Tun. {A} devor ortida kutyapti va kichik tosh bilan derazani chertadi. {B} uydan sekin chiqadi — oyoq yalang, qo'lda sham.", s: ["b", "Telbamisan? Agar otam ko'rib qolsa…"], m: 2,
          evs: [
            { k: "hide", x: "🐕 Qo'shnining iti hura boshladi! Darvoza soyasiga yashiring!", b: "Yashirindik" }
          ] },
        { t: "Bog'da", x: "Bog'ning eng qorong'i burchagiga o'tasiz. Faqat shivir. Bir-biringizni ko'rmagan kunlaringiz haqida gapiring.", s: ["a", "Bu hafta har kecha shu yerga kelib, oynangga qarab turdim."], m: 4,
          evs: [
            { k: "hush", x: "🏠 Uyda chiroq yondi! Kimdir suv ichgani turdi. Qimirlamang, gapirmang!", b: "Qimirlamadik" },
            { k: "ask", x: "📱 {B}ning telefoniga ukasi yozdi: «Opa, qayerdasan? Seni so'rashyapti»", o: [["«Hovlida, havo olyapman. Hozir kiraman»", 0], ["«Uxlayapman»", 15], ["Javob bermaslik", 30]] }
          ] },
        { t: "Sirlar", x: "Navbat bilan bittadan sir ayting: nimadan qo'rqasiz, nimani orzu qilasiz. Qo'llar birinchi marta uchrashadi.", s: ["b", "Sendan bir narsani yashirib yurgandim…"], m: 4,
          evs: [
            { k: "hush", x: "👴 Otaning yo'talgani eshitildi — u ayvonga chiqdi! Nafasingizni ham chiqarmang!", b: "Nafas chiqarmadik" },
            { k: "hide", x: "🔦 Kimdir hovliga fonar bilan qaradi! Daraxt ortiga yashiring!", b: "Yashirindik" }
          ] },
        { t: "Va'da", x: "Vaqt tugayapti. Bir-biringizga nima va'da berasiz? Bu kecha faqat bir o'pichga ruxsat — lekin u juda uzoq bo'lishi mumkin.", s: ["a", "Menga bir narsani va'da ber…"], m: 4,
          evs: [
            { k: "ask", x: "🚪 Onaning ovozi: «Qizim, sen hovlidamisan?»", o: [["«Ha, oyi, mushukni qidiryapman»", 0], ["«Yo'q, uydaman!»", 20], ["Indamaslik", 30]] }
          ] },
        { t: "Xayrlashuv", x: "Tong otmoqda. {A} devordan oshib ketishi, {B} esa sekin uyga qaytishi kerak. Keyingi uchrashuv — qachon?", s: ["b", "Endi bor… lekin ertaga ham kel."], m: 3,
          evs: [
            { k: "hide", x: "🐓 Xo'roz qichqirdi, qo'shnilar uyg'onyapti! {A}, tezroq devordan osh!", b: "Oshib o'tdim" }
          ] }
      ],
      end: {
        soft: "Oxirgi shivir, oxirgi nigoh — va {A} devor ortida g'oyib bo'ldi. {B} sekin uyga kirdi, yuragi gup-gup urib. Va'da berildi. Davomi — keyingi uchrashuvda… 🌹",
        hot: "Bu kecha ham taqiq buzildi — o'pich uzoq va hech qachon bo'lmaganidek qizg'in bo'ldi. Hikoya shu yerda to'xtaydi: davomi keyingi uchrashuvda. Rollar esa — hozir tugaydi, kecha esa sizniki 🔥",
        fail: "🚨 Ayvonda chiroq yondi va otaning ovozi yangradi: «Kim u?!» Yashirin uchrashuv fosh bo'ldi…"
      }
    },
    ru: {
      t: "Запретная любовь", d: "Двое молодых любят друг друга. Но между их семьями старая вражда — встречаться им строго запрещено. Ночью, в саду, когда все уснули…",
      ra: "парень из соседней махалли — его семья в ссоре с семьёй девушки", rb: "дочь строгого отца",
      set: "Превратите комнату в «ночной сад»: выключите свет, оставьте только маленькую лампу или свечу. Окно или дверь — «ворота». Положите телефон рядом со звуком — он предупредит о домашних. Парень «перелезает через стену», девушка тихо выходит из дома.",
      rule: "Домашние не должны проснуться. Только шёпот, только в тени.",
      cards: {
        a: [
          { c: "Отец хочет сосватать вам другую девушку. Сегодня — ваша последняя свободная ночь.", g: "Возьмите с неё обещание: «Я буду только твоей» — и поцелуйте её этой ночью, долго.", gs: "Возьмите с неё обещание: «Я буду только твоей».", l: "Меня хотят связать с другой. А я вижу только тебя." },
          { c: "Вы писали ей сто раз, но не отправили ни одного письма. Сегодня принесли одно из них.", g: "Прочитайте письмо сами — и пусть она назовёт дату следующей встречи.", gs: "Прочитайте письмо сами и возьмите её за руку.", l: "Я писал тебе сто раз. Это — первое, которое я решился отдать." },
          { c: "Вы задумали сбежать с ней. Она ещё не знает.", g: "Расскажите ей план побега — и пусть она скажет «Да». Когда — решите на следующей встрече.", gs: "Расскажите ей план и получите ответ «я подумаю».", l: "Однажды мы будем жить, никого не боясь. Знаешь когда?" }
        ],
        b: [
          { c: "Отец уже дважды видел вас с этим парнем. Третий раз может стать последним.", g: "Уговорите его посвататься к вам — а на прощание поцелуйте его сами.", gs: "Уговорите его посвататься к вам.", l: "Если ты правда меня любишь — постучи в нашу дверь как гость." },
          { c: "Завтра вас отправляют к дальним родственникам — на месяц.", g: "Уговорите его ждать месяц — и оставьте «след», чтобы он не забыл: долгий, незабываемый поцелуй.", gs: "Уговорите его ждать месяц.", l: "Завтра меня увезут. Ты будешь ждать?" },
          { c: "Вы смелая и не боитесь семьи — а он боится.", g: "Подтолкните его к смелости: назначьте следующую встречу днём, у всех на виду.", gs: "Уговорите его проводить вас у всех на виду.", l: "Я устала прятаться." }
        ]
      },
      st: [
        { t: "У ворот", x: "Ночь. {A} ждёт за стеной и бросает в окно маленький камешек. {B} тихо выходит из дома — босиком, со свечой в руке.", s: ["b", "Ты с ума сошёл? Если отец увидит…"], m: 2,
          evs: [
            { k: "hide", x: "🐕 Залаяла соседская собака! Спрячьтесь в тени ворот!", b: "Спрятались" }
          ] },
        { t: "В саду", x: "Вы уходите в самый тёмный угол сада. Только шёпот. Расскажите, как прошли дни друг без друга.", s: ["a", "Всю неделю я каждую ночь приходил сюда и смотрел на твоё окно."], m: 4,
          evs: [
            { k: "hush", x: "🏠 В доме зажёгся свет! Кто-то встал попить воды. Не двигайтесь, не говорите!", b: "Замерли" },
            { k: "ask", x: "📱 Девушке пишет младший брат: «Ты где? Тебя ищут»", o: [["«Во дворе, дышу воздухом. Сейчас зайду»", 0], ["«Сплю»", 15], ["Не отвечать", 30]] }
          ] },
        { t: "Секреты", x: "По очереди откройте по одному секрету: чего боитесь, о чём мечтаете. Руки впервые встречаются.", s: ["b", "Я кое-что от тебя скрывала…"], m: 4,
          evs: [
            { k: "hush", x: "👴 Слышен кашель отца — он вышел на айван! Даже не дышите!", b: "Не дышали" },
            { k: "hide", x: "🔦 Кто-то посветил фонариком во двор! Спрячьтесь за деревом!", b: "Спрятались" }
          ] },
        { t: "Обещание", x: "Время уходит. Что вы пообещаете друг другу? Сегодня позволен лишь один поцелуй — но он может быть очень долгим.", s: ["a", "Пообещай мне одно…"], m: 4,
          evs: [
            { k: "ask", x: "🚪 Голос матери: «Дочка, ты во дворе?»", o: [["«Да, мама, ищу кошку»", 0], ["«Нет, я дома!»", 20], ["Промолчать", 30]] }
          ] },
        { t: "Прощание", x: "Светает. {A} должен перелезть обратно через стену, а {B} — тихо вернуться в дом. Следующая встреча — когда?", s: ["b", "Теперь иди… но приходи и завтра."], m: 3,
          evs: [
            { k: "hide", x: "🐓 Запел петух, соседи просыпаются! Быстрее через стену!", b: "Перелез" }
          ] }
      ],
      end: {
        soft: "Последний шёпот, последний взгляд — и парень исчез за стеной. Девушка тихо вошла в дом, сердце колотилось. Обещание дано. Продолжение — на следующей встрече… 🌹",
        hot: "И этой ночью запрет нарушен — поцелуй был долгим и жарким, как никогда. История здесь прерывается: продолжение на следующей встрече. А роли заканчиваются сейчас — и ночь ваша 🔥",
        fail: "🚨 На айване зажёгся свет, и раздался голос отца: «Кто там?!» Тайная встреча раскрыта…"
      }
    }
  }
);
