// Ikkimiz — Rolli o'yin: to'liq sahnalar.
// Rollar: "a" va "b". Odatda a — {1} (er), b — {2} (xotin); variantli sahnada boshida tanlanadi.
// Belgilar: {A}, {B} — rol egalarining ismi; {v:A varianti|B varianti} — variantga bog'liq so'z.
// Karta: c — personaj, g — yashirin maqsad, l — albatta aytiladigan jumla.
// Bosqich: t — nomi, x — ko'rsatma, s — "gapni shunday boshlang" [kim, matn], m — daqiqa,
//          ch — qaror lahzasi { q, o: [[javob, natija, shubha]] }, ev — xavf signallari (shubhali sahnada).
window.SCENES = [
  {
    id: "strangers", e: "☕", art: "act",
    uz: {
      t: "Notanishlar", d: "Kechki kafe. Ikki notanish — birinchi nigoh, birinchi so'z.",
      ra: "kafeda yolg'iz o'tirgan notanish erkak", rb: "uning stoliga yaqinlashgan sirli ayol",
      set: "Stolga ikki piyola choy yoki qahva qo'ying, chiroqni xira qiling, sekin musiqa yoqing. {A}: ko'ylak, qo'lda kitob yoki gazeta. {B}: ro'mol yoki ko'zoynak, kichik sumka. Bir-biringizdan uzoqroq joydan boshlang.",
      rule: "Haqiqiy ismlar taqiqlangan — bugun siz boshqa odamsiz.",
      cards: {
        a: [
          { c: "Siz — Doniyor, uchuvchisiz. Shaharga faqat bir kechaga kelgansiz, tongda yana uchasiz.", g: "Tongdan oldin u bilan bir kecha o'tkazing — lekin «Ketdikmi?» degan taklif undan chiqsin.", gs: "Uni sizni raqsga taklif qilishga majbur qiling — o'zingiz taklif qilmang.", l: "Sizni qayerdadir ko'rganman…" },
          { c: "Siz — Akmal, rassomsiz. Bir oydan beri shu kafeda bir notanish ayolni yashirincha chizib yurasiz — va u aynan shu ayol.", g: "Uni ustaxonangizga «rasm chizish» uchun ko'ndiring — rasm esa to'shakda tugasin.", gs: "Rasm haqida aytmasdan, uning qo'lini ushlang.", l: "Sizning ko'zlaringizni chizish juda qiyin." },
          { c: "Siz — Sardor. Bugun hayotingizdagi eng muhim shartnomani yutqazdingiz.", g: "Bu kecha uni o'zingizniki qiling — lekin birinchi o'pichni u boshlasin.", gs: "U sizdan «Nega xafasiz?» deb so'rasin va oxirida sizni o'zi quchoqlasin.", l: "Bugun omadsiz kunim edi… hozirgacha." }
        ],
        b: [
          { c: "Siz — Malika. Shu kafeda kimnidir kutyapsiz, lekin u kelmadi.", g: "Ismingizni aytmasdan uni yo'ldan ozdiring — kecha uning to'shagida tugasin.", gs: "Haqiqiy ismingizni aytmasdan, uning eng katta orzusini bilib oling.", l: "Men bu yerga tasodifan kelmaganman." },
          { c: "Siz — Nigora, yozuvchisiz. Yangi romaningiz uchun qahramon qidiryapsiz.", g: "Romaningizning eng qizg'in bobini u bilan «yozing» — uni o'z xonangizga olib keting.", gs: "Uni o'zi haqida uchta sir aytishga ko'ndiring.", l: "Siz kitobimga tushasiz." },
          { c: "Siz — Sabina. Ertaga boshqa mamlakatga ko'chib ketyapsiz — bu shahardagi oxirgi kechangiz.", g: "Bu shahardagi oxirgi kechangizni unutilmas qiling — u bilan tong ottiring.", gs: "Kecha tugaguncha undan o'pich oling — lekin o'zingiz so'ramang.", l: "Ertaga meni bu yerda topa olmaysiz." }
        ]
      },
      st: [
        { t: "Birinchi nigoh", x: "{B} kafega kiradi va {A}ning stoliga yaqinlashadi. {A} uni payqamagandek kitobini o'qib o'tiradi. Nigohlar bir lahzaga to'qnashadi.", s: ["b", "Kechirasiz, bu joy bo'shmi?"], m: 2 },
        { t: "Tanishuv", x: "O'ylab topilgan ismlaringizni ayting. Nega aynan bugun shu kafedasiz? Hech kim to'liq haqiqatni aytmaydi.", s: ["a", "Siz bu yerga tez-tez kelasizmi yoki bugun maxsus kunmi?"], m: 4,
          ch: { q: "{B} {A}ning qo'liga qarab so'radi: «Siz uylanganmisiz?» {A} nima deydi?", o: [["«Yo'q, yolg'izman»", "U jilmaydi — lekin ishonmaganini yashirmadi. Sir yanada qiziqroq bo'ldi."], ["«Bu — sir»", "Uning qiziqishi ikki baravar oshdi."], ["«Siz-chi?» deb savolga savol bilan", "Ikkovingiz ham kuldingiz — muz eridi."]] } },
        { t: "O'yin", x: "Navbat bilan bittadan savol berasiz. Javob bermaslik mumkin — lekin buning narxi bitta iltifot.", s: ["b", "Hayotingizdagi eng jasoratli ishingiz nima bo'lgan?"], m: 5 },
        { t: "Yaqinlashish", x: "Musiqa o'zgaradi. Stol ustidagi qo'llar asta yaqinlashadi. Kim birinchi teginadi?", s: ["a", "Bu qo'shiqni yaxshi ko'raman. Siz-chi?"], m: 4 },
        { t: "Kafe yopilmoqda", x: "Ofitsiant hisobni olib keldi. Xayrlashasizmi — yoki kecha davom etadimi?", s: ["b", "Agar hozir ketsam, keyin afsuslanamanmi?"], m: 3 }
      ],
      tw: [
        { x: "Ofitsiant sizga «qo'shni stoldan» bir bokal sharbat olib keldi. Kim yuborganini o'ylab toping." },
        { x: "Kafeda sekin musiqa boshlandi — raqsga tushmasdan bo'lmaydi." },
        { x: "Chiroq bir lahzaga o'chdi. Qorong'ida kim nima qildi?" },
        { to: "a", x: "Siz uning sumkasidan tushib qolgan kalitni ko'rdingiz — mehmonxona kaliti. Bundan qanday foydalanasiz?" },
        { to: "b", x: "Hozir u sizga juda shaxsiy savol beradi. Unga faqat rost javob bering." }
      ],
      end: {
        soft: "Kafe chiroqlari o'chdi. Tashqariga birga chiqdingiz va yengil yomg'ir ostida sekin raqsga tushdingiz. Xayrlashuv o'pichi — ertangi uchrashuv va'dasi bilan.",
        hot: "«Hisobni men to'layman», — dedingiz va eshik tomon yurdingiz. «Mening mehmonxonam yaqin…» Qolganini o'zingiz davom ettirasiz — kecha endi faqat sizniki.",
        fail: "Bugun notanishlar bir-birini topa olmadi — kafe yopildi va har kim o'z yo'liga ketdi. Lekin shahar kichik… Ertaga yana urinib ko'ring."
      }
    },
    ru: {
      t: "Незнакомцы", d: "Вечернее кафе. Двое незнакомцев — первый взгляд, первое слово.",
      ra: "незнакомец, который сидит один в кафе", rb: "загадочная женщина, подошедшая к его столику",
      set: "Поставьте на стол две чашки чая или кофе, приглушите свет, включите медленную музыку. {A}: рубашка, в руках книга или газета. {B}: платок или очки, маленькая сумочка. Начните в разных концах комнаты.",
      rule: "Настоящие имена запрещены — сегодня вы другие люди.",
      cards: {
        a: [
          { c: "Вы — Даниёр, пилот. Вы в городе всего на одну ночь, на рассвете снова улетаете.", g: "Проведите с ней ночь до рассвета — но предложение «Уйдём отсюда?» должно прозвучать от неё.", gs: "Добейтесь, чтобы она сама пригласила вас танцевать — сами не приглашайте.", l: "Мне кажется, я вас где-то видел…" },
          { c: "Вы — Акмаль, художник. Целый месяц вы тайком рисуете в этом кафе незнакомку — и это она.", g: "Уговорите её прийти в вашу мастерскую «позировать» — и пусть рисунок закончится в постели.", gs: "Не говоря о рисунке, возьмите её за руку.", l: "Ваши глаза очень трудно нарисовать." },
          { c: "Вы — Сардор. Сегодня вы проиграли самую важную сделку в жизни.", g: "Сделайте её своей этой ночью — но первый поцелуй пусть начнёт она.", gs: "Пусть она спросит «Почему вы грустите?» и в конце сама вас обнимет.", l: "Сегодня был неудачный день… до этой минуты." }
        ],
        b: [
          { c: "Вы — Малика. Вы ждали в этом кафе кого-то, но он не пришёл.", g: "Не называя имени, соблазните его — пусть вечер закончится в его постели.", gs: "Не называя настоящего имени, узнайте его самую большую мечту.", l: "Я пришла сюда не случайно." },
          { c: "Вы — Нигора, писательница. Ищете героя для нового романа.", g: "«Напишите» с ним самую жаркую главу романа — уведите его в свой номер.", gs: "Уговорите его рассказать о себе три секрета.", l: "Вы попадёте в мою книгу." },
          { c: "Вы — Сабина. Завтра вы переезжаете в другую страну — это ваш последний вечер в городе.", g: "Сделайте последний вечер в городе незабываемым — встретьте с ним рассвет.", gs: "До конца вечера получите от него поцелуй — но не просите сами.", l: "Завтра вы меня здесь не найдёте." }
        ]
      },
      st: [
        { t: "Первый взгляд", x: "{B} входит в кафе и подходит к столику, где сидит {A}. {A} делает вид, что не замечает её, и читает книгу. Взгляды на миг встречаются.", s: ["b", "Простите, здесь свободно?"], m: 2 },
        { t: "Знакомство", x: "Назовите вымышленные имена. Почему вы именно сегодня в этом кафе? Никто не говорит всей правды.", s: ["a", "Вы здесь часто бываете или сегодня особый день?"], m: 4,
          ch: { q: "{B} посмотрела на руку партнёра и спросила: «Вы женаты?» Что ответит {A}?", o: [["«Нет, я один»", "Она улыбнулась — но не скрыла, что не поверила. Тайна стала интереснее."], ["«Это секрет»", "Её любопытство выросло вдвое."], ["«А вы?» — вопросом на вопрос", "Вы оба рассмеялись — лёд растаял."]] } },
        { t: "Игра", x: "По очереди задавайте по одному вопросу. Можно не отвечать — но цена этому один комплимент.", s: ["b", "Какой самый смелый поступок в вашей жизни?"], m: 5 },
        { t: "Сближение", x: "Музыка меняется. Руки на столе медленно сближаются. Кто коснётся первым?", s: ["a", "Люблю эту песню. А вы?"], m: 4 },
        { t: "Кафе закрывается", x: "Официант принёс счёт. Вы прощаетесь — или вечер продолжается?", s: ["b", "Если я сейчас уйду, я об этом пожалею?"], m: 3 }
      ],
      tw: [
        { x: "Официант принёс вам бокал сока «от соседнего столика». Придумайте, кто его прислал." },
        { x: "В кафе заиграла медленная музыка — без танца не обойтись." },
        { x: "Свет на мгновение погас. Кто что успел сделать в темноте?" },
        { to: "a", x: "Вы заметили ключ, выпавший из её сумочки, — ключ от гостиничного номера. Как вы этим воспользуетесь?" },
        { to: "b", x: "Сейчас он задаст вам очень личный вопрос. Отвечайте только правду." }
      ],
      end: {
        soft: "В кафе погас свет. Вы вышли вместе и медленно танцевали под лёгким дождём. Прощальный поцелуй — с обещанием завтрашней встречи.",
        hot: "«Я заплачу», — сказал он, и вы направились к двери. «Мой отель совсем рядом…» Дальше продолжайте сами — эта ночь только ваша.",
        fail: "Сегодня незнакомцы так и не нашли друг друга — кафе закрылось, и каждый ушёл своей дорогой. Но город маленький… Попробуйте завтра ещё раз."
      }
    }
  },
  {
    id: "guest", e: "🏠", art: "pose", hidden: 1, sus: 1, variants: 1,
    uz: {
      t: "Uyga kelgan mehmon", d: "Uyga bir necha kunga mehmon keldi. Uy egasining turmush o'rtog'i ham uyda — bemalol gaplashib bo'lmaydi…",
      va: "Mehmon — {1}, uy bekasi — {2}", vb: "Mehmon — {2}, uy egasi — {1}",
      ra: "bir necha kunga kelgan mehmon", rb: "uy {v:bekasi|egasi} — {v:eri|xotini} ham uyda",
      set: "Telefonni yoningizga, ovozini yoqib qo'ying — u uydagi «xavf»lardan ogohlantiradi. Chiroqni xira qiling. Mehmon uchun alohida «xona» belgilang: divan yoki boshqa xona. {v:Eri|Xotini} — xayoliy: uni telefon «jonlantiradi».",
      rule: "Bemalol gaplashish taqiqlangan: kunduzi faqat nigoh, shivir va ikki ma'noli gaplar.",
      cards: {
        a: [
          { c: "Siz uy {v:bekasini|egasini} yillar oldin uning to'yida birinchi ko'rganingizda yoqtirib qolgansiz va buni hech kimga aytmagansiz.", g: "Tun tugaguncha u bilan yaqinlik qiling — lekin u xonangizga o'zi kelsin, siz chaqirmang.", l: "Men bu uyga faqat ish uchun kelmaganman." },
          { c: "Bugun mehmonlikdagi oxirgi kechangiz — ertaga tongda poyezdingiz.", g: "Ketishdan oldin u bilan yaqinlik qiling — va undan «Qolib ketsangiz edi» degan gapni eshiting.", l: "Ertaga bu uy menga juda bo'sh tuyuladi." },
          { c: "Siz uning {v:eri|xotini} bilan bolalikdan do'stsiz — shuning uchun bu sir ikki baravar xavfli.", g: "Dasturxonda stol ostidan uni qo'zg'ating, kechasi esa uni o'z to'shagingizga olib keling.", l: "Sizning uyingizda o'zimni o'z uyimdagidek his qilaman." }
        ],
        b: [
          { c: "{v:Eringiz|Xotiningiz} juda rashkchi va har bir nigohingizni sezishi mumkin.", g: "Mehmonni kun bo'yi yashirincha yo'ldan ozdiring — kechasi u bilan bo'ling, lekin bironta ovoz chiqmasin.", l: "Bu uyda devorlarning ham qulog'i bor." },
          { c: "Siz bu mehmonni yillar oldin bir marta o'pgansiz — buni hech kim bilmaydi. U eslaydimi?", g: "U o'sha o'pichni eslasin — bu safar esa ish o'pich bilan tugamasin.", l: "Ba'zi narsalar hech qachon unutilmaydi…" },
          { c: "{v:Eringiz|Xotiningiz} har kecha qattiq uxlaydi — lekin uy juda shovqinli, har qadam eshitiladi.", g: "Mehmon xonasida u bilan yaqinlik qiling — boshidan oxirigacha birorta ham ovoz chiqarmay.", l: "Jim… uyg'onib qolishi mumkin." }
        ]
      },
      st: [
        { t: "Kutib olish", x: "Mehmon keldi. Dasturxon yozilgan, {v:eri|xotini} ham shu yerda. Faqat rasmiy salom-alik — lekin bitta uzoqroq nigoh hammasini aytib qo'yadi.", s: ["b", "Xush kelibsiz, uyimiz — o'z uyingiz."], m: 2 },
        { t: "Dasturxon", x: "Hamma bir dasturxonda. Bemalol gaplasha olmaysiz — faqat nigohlar, stol ostida «tasodifiy» teginishlar va ikki ma'noli gaplar.", s: ["a", "Bu taomni sizning qo'lingizdan yeyish — boshqacha."], m: 4,
          evs: [
            { k: "hide", x: "👀 {v:Eri|Xotini} sizlarga tikilib qoldi! Darhol nigohni olib qoching!", b: "Qaramayapmiz" },
            { k: "hide", x: "🍵 {v:Eri|Xotini}: «Choy olib kel-chi», — dedi. Stol ostidagi qo'l-oyoqlarni tortib oling!", b: "Tortib oldik" },
            { k: "ask", x: "🤨 {v:Eri|Xotini} birdan so'radi: «Sizlar avval tanishmidingiz?»", o: [["«Yo'q, birinchi marta ko'ryapmiz»", 20], ["«To'yda bir ko'rgandik, xolos»", 0], ["Kulib, mavzuni o'zgartirish", 10]] }
          ] },
        { t: "Yashirin daqiqalar", x: "{v:Erining|Xotinining} telefoni jiringladi — u gaplashgani boshqa xonaga chiqdi. Bir-ikki daqiqa bor: tez, shivirlab… balki bitta o'pich?", s: ["b", "Bugun kechasi… eshigingizni qulflamang."], m: 3,
          evs: [
            { k: "hush", x: "📞 {v:Eri|Xotini} qo'shni xonada telefonda gaplashyapti, eshik ochiq… Jim! Faqat shivirlang!", b: "Jim bo'ldik" },
            { k: "hide", x: "🚶 Qadam tovushi! {v:Eri|Xotini} qaytyapti — tezda joyingizga qayting!", b: "Joyimizdamiz!" },
            { k: "ask", x: "🚪 {v:Eri|Xotini} qaytib kirdi: «Nima haqida gaplashyapsizlar?»", o: [["«Ertangi ovqat haqida»", 0], ["«Mehmon yo'l haqida so'radi»", 10], ["«Hech narsa…»", 25]] }
          ] },
        { t: "Tun", x: "Uy jimjit. {v:Eri|Xotini} uxladi. Uy {v:bekasi|egasi} oyoq uchida mehmon xonasiga kiradi. Endi maqsadingizga erishish vaqti — lekin har bir shovqin xavf.", s: ["a", "Keldingiz… men kutmagandim."], m: 6,
          evs: [
            { k: "hush", x: "😴 {v:Eri|Xotini} yo'talib, ag'darildi… Jim qoting, qimirlamang!", b: "Jim turdik" },
            { k: "hide", x: "💡 Yo'lakda chiroq yondi! Kimdir oshxonaga ketyapti. Yashiring!", b: "Yashirindik!" },
            { k: "hide", x: "🚪 Yotoqxona eshigi g'ijirladi! {v:Eri|Xotini} turdi — tezda ajraling!", b: "Ajraldik!" },
            { k: "ask", x: "📱 {v:Eri|Xotini} uyg'onib yozdi: «Qayerdasan? Yoningda yo'qsan-ku?»", o: [["«Oshxonada suv ichyapman»", 0], ["«Mehmonga ko'rpa olib berdim»", 15], ["«Hech qayerda… uxla»", 35]] }
          ] },
        { t: "Tong oldidan", x: "Tong otmoqda. Hech kim sezmasdan o'z joyingizga qaytishingiz kerak. Oxirgi bir necha daqiqa…", s: ["b", "Ertaga hech narsa bo'lmagandek bo'lamiz… xo'pmi?"], m: 3,
          evs: [
            { k: "hush", x: "🌅 {v:Eri|Xotini} uyg'onay deb qoldi… Oxirgi o'pich — lekin tovushsiz!", b: "Tovushsiz" },
            { k: "ask", x: "🐈 Nimadir taraqlab tushdi. {v:Eri|Xotini}: «Kim u?»", o: [["«Men, suv ichgani turdim»", 0], ["«Mushuk…»", 10], ["Jim turish", 25]] },
            { k: "hide", x: "⏰ {v:Erining|Xotinining} budilnigi jiringladi! Tezda o'z joyingizga!", b: "Joyimizdamiz!" }
          ] }
      ],
      end: {
        soft: "Tong otdi. Siz faqat qo'l ushlashib, shivirlab gaplashib chiqdingiz — eng xavfli kecha eng sokin kechaga aylandi. Mehmon ketdi, lekin sir qoldi.",
        hot: "{v:Eri|Xotini} qattiq uxlab qoldi… mehmon xonasining eshigi sekin yopildi. Qolganini o'zingiz davom ettirasiz — faqat ovoz chiqarmang 🤫",
        fail: "🚨 Chiroq yondi. Eshik ostonasida {v:eri|xotini} turibdi: «Bu yerda nima qilyapsizlar?!» Mehmon o'sha kechasiyoq jomadonini yig'di…"
      }
    },
    ru: {
      t: "Гость в доме", d: "В дом на несколько дней приехал гость. Супруг хозяина тоже дома — свободно не поговоришь…",
      va: "Гость — {1}, хозяйка — {2}", vb: "Гостья — {2}, хозяин — {1}",
      ra: "{v:гость, приехавший|гостья, приехавшая} на несколько дней", rb: "{v:хозяйка дома — муж тоже дома|хозяин дома — жена тоже дома}",
      set: "Положите телефон рядом и включите звук — он будет предупреждать о «рисках» в доме. Приглушите свет. Выделите «комнату для гостя»: диван или другую комнату. {v:Муж|Жена} — воображаемый персонаж: его «оживляет» телефон.",
      rule: "Свободно разговаривать нельзя: днём только взгляды, шёпот и двусмысленные фразы.",
      cards: {
        a: [
          { c: "Вы {v:влюбились в хозяйку|влюбились в хозяина} много лет назад, впервые увидев на свадьбе, и никому об этом не говорили.", g: "До конца ночи будьте с {v:ней|ним} близки — но пусть {v:она|он} сам{v:а|} придёт в вашу комнату, не зовите.", l: "Я приехал{v:|а} в этот дом не только по делам." },
          { c: "Сегодня ваш последний вечер в гостях — завтра на рассвете поезд.", g: "Перед отъездом будьте с {v:ней|ним} близки — и услышьте «Жаль, что вы уезжаете».", l: "Завтра этот дом покажется мне пустым." },
          { c: "Вы с детства дружите с {v:её мужем|его женой} — поэтому эта тайна вдвойне опасна.", g: "За столом тайком возбудите {v:её|его} под столом, а ночью приведите в свою постель.", l: "В вашем доме я чувствую себя как дома." }
        ],
        b: [
          { c: "{v:Ваш муж|Ваша жена} очень ревнив{v:|а} и может заметить каждый ваш взгляд.", g: "Весь день тайком соблазняйте гостя — ночью будьте вместе, но так, чтобы ни звука.", l: "В этом доме даже у стен есть уши." },
          { c: "Много лет назад вы однажды поцеловались с этим гостем — никто об этом не знает. Помнит ли он{v:|а}?", g: "Пусть гость вспомнит тот поцелуй — а в этот раз всё не закончится поцелуем.", l: "Некоторые вещи не забываются…" },
          { c: "{v:Ваш муж|Ваша жена} крепко спит по ночам — но дом очень шумный, слышен каждый шаг.", g: "Будьте близки в комнате гостя — от начала до конца, не издав ни звука.", l: "Тише… может проснуться." }
        ]
      },
      st: [
        { t: "Встреча", x: "Гость приехал. Стол накрыт, {v:муж|жена} тоже здесь. Только вежливые приветствия — но один долгий взгляд говорит всё.", s: ["b", "Добро пожаловать, будьте как дома."], m: 2 },
        { t: "За столом", x: "Все за одним столом. Свободно не поговоришь — только взгляды, «случайные» касания под столом и двусмысленные фразы.", s: ["a", "Из ваших рук это блюдо особенно вкусное."], m: 4,
          evs: [
            { k: "hide", x: "👀 {v:Муж|Жена} пристально смотрит на вас! Срочно отведите взгляд!", b: "Не смотрим" },
            { k: "hide", x: "🍵 {v:Муж|Жена}: «Принеси-ка чаю». Уберите руки и ноги из-под стола!", b: "Убрали" },
            { k: "ask", x: "🤨 {v:Муж|Жена} вдруг спрашивает: «А вы раньше были знакомы?»", o: [["«Нет, видимся впервые»", 20], ["«Виделись разок на свадьбе»", 0], ["Рассмеяться и сменить тему", 10]] }
          ] },
        { t: "Тайные минуты", x: "У {v:мужа|жены} зазвонил телефон — {v:он вышел|она вышла} поговорить в другую комнату. Есть минута-две: быстро, шёпотом… может, один поцелуй?", s: ["b", "Сегодня ночью… не запирайте дверь."], m: 3,
          evs: [
            { k: "hush", x: "📞 {v:Муж|Жена} говорит по телефону в соседней комнате, дверь открыта… Тише! Только шёпотом!", b: "Притихли" },
            { k: "hide", x: "🚶 Шаги! {v:Муж возвращается|Жена возвращается} — быстро по местам!", b: "Мы на местах!" },
            { k: "ask", x: "🚪 {v:Муж вернулся|Жена вернулась}: «О чём это вы тут?»", o: [["«Про завтрашний ужин»", 0], ["«Гость спрашивал про дорогу»", 10], ["«Ни о чём…»", 25]] }
          ] },
        { t: "Ночь", x: "В доме тихо. {v:Муж|Жена} уснул{v:|а}. {v:Хозяйка|Хозяин} на цыпочках идёт в комнату гостя. Пора добиться своей цели — но любой шорох опасен.", s: ["a", "Вы пришли… я не ждал{v:|а}."], m: 6,
          evs: [
            { k: "hush", x: "😴 {v:Муж|Жена} закашлял{v:|а} и перевернул{v:ся|ась}… Замрите!", b: "Замерли" },
            { k: "hide", x: "💡 В коридоре зажёгся свет! Кто-то идёт на кухню. Прячьтесь!", b: "Спрятались!" },
            { k: "hide", x: "🚪 Скрипнула дверь спальни! {v:Муж встал|Жена встала} — быстро отстранитесь!", b: "Отстранились!" },
            { k: "ask", x: "📱 {v:Муж проснулся и пишет|Жена проснулась и пишет}: «Ты где? Тебя нет рядом»", o: [["«Пью воду на кухне»", 0], ["«Дал{v:а|} гостю одеяло»", 15], ["«Нигде… спи»", 35]] }
          ] },
        { t: "Перед рассветом", x: "Светает. Нужно вернуться на свои места так, чтобы никто не заметил. Последние минуты…", s: ["b", "Завтра делаем вид, что ничего не было… хорошо?"], m: 3,
          evs: [
            { k: "hush", x: "🌅 {v:Муж вот-вот проснётся|Жена вот-вот проснётся}… Последний поцелуй — но беззвучно!", b: "Беззвучно" },
            { k: "ask", x: "🐈 Что-то с грохотом упало. {v:Муж|Жена}: «Кто там?»", o: [["«Это я, встал{v:а|} попить воды»", 0], ["«Кошка…»", 10], ["Промолчать", 25]] },
            { k: "hide", x: "⏰ У {v:мужа|жены} зазвонил будильник! Быстро по местам!", b: "Мы на местах!" }
          ] }
      ],
      end: {
        soft: "Рассвело. Вы лишь держались за руки и шептались до утра — самая опасная ночь стала самой тихой. Гость уехал, но тайна осталась.",
        hot: "{v:Муж|Жена} крепко уснул{v:|а}… дверь комнаты гостя тихо закрылась. Дальше продолжайте сами — только ни звука 🤫",
        fail: "🚨 Зажёгся свет. На пороге {v:муж|жена}: «Что здесь происходит?!» Гость собрал чемодан той же ночью…"
      }
    }
  },
  {
    id: "affair", e: "🤫", art: "lips", hidden: 1, sus: 1,
    uz: {
      t: "Yashirin uchrashuv", d: "Ikkalangiz ham oilalisiz — boshqa odamlar bilan. Bugun bir soatga «ish bor» deb uydan chiqdingiz. Ijaraga olingan kvartira, yopiq pardalar — va telefonlar har lahzada jiringlashi mumkin…",
      ra: "uylangan erkak — xotiniga «ishda kechikaman» degan", rb: "turmushdagi ayol — eriga «dugonamnikida bo'laman» degan",
      set: "Bir xonani «ijara kvartira»ga aylantiring: pardalarni yoping, chiroqni xira qiling, bitta sham yoqing. Telefonni yoningizga, ovozini yoqib qo'ying. {A} birinchi keladi, {B} bir necha daqiqadan keyin eshikni sekin taqillatadi.",
      rule: "Uchrashuv — bir soat. Ikkalangizning uyingizda ham kutishyapti: hech kim hech narsa sezmasligi kerak.",
      cards: {
        a: [
          { c: "Bu sizning birinchi yashirin uchrashuvingiz. Yuragingiz gup-gup uryapti — lekin buni ko'rsatmaysiz.", g: "Bugun u bilan yaqinlik qiling — lekin oxirgi qadamni u qo'ysin.", l: "Men buni ko'p o'yladim… juda ko'p." },
          { c: "Siz u bilan bir yildan beri yashirincha uchrashasiz. Har safar xayrlashish qiyinroq.", g: "U bilan yaqinlik qiling — va undan «Ketging kelmayapti» degan gapni eshiting.", l: "Har safar ketayotganingda men shu yerda qolib ketaman." },
          { c: "Xotiningiz bugun nimanidir sezgandek bo'ldi. Vaqt juda kam.", g: "Vaqt tugashidan oldin u bilan yaqinlik qiling — telefon jiringlasa ham to'xtamang.", l: "Bizda atigi bir soat bor. Uni behuda o'tkazmaylik." }
        ],
        b: [
          { c: "Bu yerga kelishdan oldin uch marta qaytib ketmoqchi bo'ldingiz. Lekin baribir keldingiz.", g: "Avval «Ketishim kerak» deb uni ishontiring — keyin esa u bilan yaqinlik qiling.", l: "Men bu yerga kelmasligim kerak edi…" },
          { c: "Eringiz bugun sizni kuzatayotganga o'xshaydi. Lekin bu sizni yanada hayajonlantiradi.", g: "Uni o'zingiz yo'ldan ozdiring — va u bilan yaqinlik qiling.", l: "Agar u bilib qolsa ham… afsuslanmayman." },
          { c: "Bu uchrashuvni siz tashkil qildingiz: kvartira, sham, hammasi. Nima istashingizni aniq bilasiz.", g: "Uchrashuvni to'liq boshqaring: u bilan yaqinlik qiling — qachon va qanday bo'lishini siz hal qiling.", l: "Bugun hammasini men hal qilaman." }
        ]
      },
      st: [
        { t: "Yetib kelish", x: "{A} kvartirada kutyapti. Eshik sekin taqilladi. {B} atrofga qarab, tezda ichkariga kiradi. Birinchi daqiqalar — tortinish va sabrsizlik.", s: ["a", "Hech kim ko'rmadimi?"], m: 2,
          evs: [
            { k: "hide", x: "🚪 Zinapoyada qo'shnining ovozi! Eshik oldidan tezda uzoqlashing!", b: "Uzoqlashdik" }
          ] },
        { t: "Yolg'onlar", x: "Telefonlar jiringlay boshladi. Uydagilarga ishonarli javob berish kerak — bir-biringizning yoningizda turib.", s: ["b", "Telefoningni o'chir… yo'q, o'chirma — shubhalanadi."], m: 3,
          evs: [
            { k: "ask", x: "📱 {A}, xotiningiz yozdi: «Qachon kelasan? Bolalar kutyapti»", o: [["«Majlis cho'zildi, bir soatdan keyin»", 0], ["«Bilmadim…»", 20], ["Javob bermaslik", 30]] },
            { k: "hush", x: "📞 {B}, eringiz qo'ng'iroq qilyapti — gaplashing! {A}, bir og'iz ham gapirmang!", b: "Jim turdik" },
            { k: "ask", x: "📱 {B}, eringiz yana yozdi: «Qayerdasan? Rasmga tushib yubor-chi»", o: [["Dugonangiz bilan eski rasmni yuborish", 0], ["«Telefonim o'chyapti, uyda ko'rasan»", 10], ["«Nega menga ishonmaysan?!»", 25]] }
          ] },
        { t: "Yaqinlashish", x: "Endi telefonlar jim. Pardalar yopiq. Bir-biringizga juda yaqinsiz… lekin devorlar yupqa.", s: ["a", "Shuncha vaqt seni kutdim…"], m: 4,
          evs: [
            { k: "hush", x: "👂 Qo'shni xonadan ovoz eshitildi — devorlar juda yupqa! Faqat pichirlang!", b: "Pichirlayapmiz" },
            { k: "hide", x: "🔔 Eshik qo'ng'irog'i chalindi! Chiroqni o'chiring va yashiring!", b: "Yashirindik!" },
            { k: "ask", x: "🚪 Eshik ortidan: «Kvartira egasiman, hammasi joyidami?»", o: [["«Ha, rahmat, hammasi yaxshi»", 0], ["Javob bermaslik", 15], ["Eshikni ochish", 30]] }
          ] },
        { t: "Yashirin soat", x: "Vaqt kam, xavf katta — lekin bu soat faqat sizniki. Maqsadingizga erishish vaqti keldi.", s: ["b", "Hech narsani o'ylama… faqat sen va men."], m: 6,
          evs: [
            { k: "hush", x: "📳 Stol ustida telefon titray boshladi… Qimirlamang, ovoz chiqmasin!", b: "Qimirlamadik" },
            { k: "ask", x: "📱 {A}, xotiningiz yozdi: «Ishxonangga qo'ng'iroq qildim — u yerda yo'qsan!»", o: [["«Mijoz bilan tashqaridaman»", 5], ["«Telefonim boshqa joyda edi»", 15], ["«Keyin gaplashamiz»", 30]] },
            { k: "hide", x: "🚗 Deraza ostida xuddi {B}ning eriniki kabi mashina to'xtadi! Derazadan uzoqlashing!", b: "Uzoqlashdik" },
            { k: "hush", x: "🔊 Qo'shni devorni taqillatdi: «Shovqin qilmanglar!» Jim!", b: "Jim bo'ldik" }
          ] },
        { t: "Xayrlashuv", x: "Soat tugayapti. Kiyinish, izlarni yo'qotish va alohida-alohida chiqish kerak. Oxirgi bir necha daqiqa…", s: ["a", "Keyingi safar qachon?"], m: 3,
          evs: [
            { k: "ask", x: "💄 {A}ning ko'ylagida lab bo'yog'i izi qoldi! Nima qilasiz?", o: [["Ko'ylakni teskari kiyib, ustidan kurtka", 0], ["Ro'molcha bilan artish", 10], ["«Hech kim sezmaydi»", 25]] },
            { k: "hide", x: "🚪 Yo'lakda qadam tovushlari! Birga chiqmang — bittangiz kutib turing!", b: "Alohida chiqdik" },
            { k: "ask", x: "📱 {B}, eringiz yozdi: «Uydaman. Qayerdasan?»", o: [["«10 daqiqada uydaman»", 0], ["«Taksida ketyapman»", 5], ["«Bilmadim, kechikaman»", 30]] }
          ] }
      ],
      end: {
        soft: "Bugun faqat quchoqlashib, pichirlab o'tirdingiz — bu ham kam emas edi. Alohida-alohida chiqdingiz, har biringiz o'z uyingizga. Lekin keyingi uchrashuv sanasi allaqachon belgilangan…",
        hot: "Telefonlar o'chirildi, pardalar mahkam yopildi. Bu soat — faqat sizniki. Qolganini o'zingiz davom ettirasiz… faqat sekinroq, devorlar yupqa 🤫",
        fail: "🚨 Eshik qattiq taqilladi: «Och! Bilaman, ichkaridasan!» Yashirin uchrashuv fosh bo'ldi…"
      }
    },
    ru: {
      t: "Тайное свидание", d: "Вы оба в браке — с другими людьми. Сегодня каждый ушёл из дома на час, сославшись на дела. Съёмная квартира, задёрнутые шторы — и телефоны, которые могут зазвонить в любую секунду…",
      ra: "женатый мужчина — сказал жене, что задержится на работе", rb: "замужняя женщина — сказала мужу, что будет у подруги",
      set: "Превратите комнату в «съёмную квартиру»: задёрните шторы, приглушите свет, зажгите одну свечу. Телефон положите рядом и включите звук. {A} приходит первым, {B} через несколько минут тихо стучит в дверь.",
      rule: "Свидание — один час. Вас обоих ждут дома: никто ничего не должен заподозрить.",
      cards: {
        a: [
          { c: "Это ваше первое тайное свидание. Сердце колотится — но вы этого не показываете.", g: "Будьте с ней близки сегодня — но последний шаг пусть сделает она.", l: "Я много об этом думал… очень много." },
          { c: "Вы тайно встречаетесь уже год. С каждым разом прощаться всё труднее.", g: "Будьте с ней близки — и услышьте от неё «Не хочу, чтобы ты уходил».", l: "Каждый раз, когда ты уходишь, я остаюсь здесь." },
          { c: "Жена сегодня будто что-то заподозрила. Времени очень мало.", g: "Будьте с ней близки до конца часа — даже если зазвонит телефон, не останавливайтесь.", l: "У нас всего час. Не будем тратить его зря." }
        ],
        b: [
          { c: "Трижды вы хотели повернуть назад по дороге сюда. Но всё-таки пришли.", g: "Сначала убедите его, что вам «надо уйти» — а потом будьте с ним близки.", l: "Мне не стоило сюда приходить…" },
          { c: "Муж сегодня будто следит за вами. Но это волнует вас ещё сильнее.", g: "Соблазните его сами — и будьте с ним близки.", l: "Даже если он узнает… я не пожалею." },
          { c: "Это свидание устроили вы: квартира, свеча, всё. Вы точно знаете, чего хотите.", g: "Полностью ведите встречу: будьте с ним близки — когда и как, решаете вы.", l: "Сегодня всё решаю я." }
        ]
      },
      st: [
        { t: "Приход", x: "{A} ждёт в квартире. Тихий стук в дверь. {B} оглядывается и быстро заходит. Первые минуты — смущение и нетерпение.", s: ["a", "Тебя никто не видел?"], m: 2,
          evs: [
            { k: "hide", x: "🚪 На лестнице голос соседа! Быстро отойдите от двери!", b: "Отошли" }
          ] },
        { t: "Ложь", x: "Начинают звонить телефоны. Нужно убедительно отвечать домашним — стоя рядом друг с другом.", s: ["b", "Выключи телефон… нет, не выключай — заподозрят."], m: 3,
          evs: [
            { k: "ask", x: "📱 {A}, вам пишет жена: «Когда придёшь? Дети ждут»", o: [["«Совещание затянулось, через час»", 0], ["«Не знаю…»", 20], ["Не отвечать", 30]] },
            { k: "hush", x: "📞 {B}, звонит муж — отвечайте! {A}, ни слова!", b: "Молчим" },
            { k: "ask", x: "📱 {B}, муж снова пишет: «Ты где? Скинь фото»", o: [["Отправить старое фото с подругой", 0], ["«Телефон садится, дома увидишь»", 10], ["«Почему ты мне не веришь?!»", 25]] }
          ] },
        { t: "Сближение", x: "Телефоны молчат. Шторы задёрнуты. Вы совсем близко… но стены тонкие.", s: ["a", "Я так долго тебя ждал…"], m: 4,
          evs: [
            { k: "hush", x: "👂 Из соседней квартиры слышны голоса — стены очень тонкие! Только шёпотом!", b: "Шепчем" },
            { k: "hide", x: "🔔 Звонок в дверь! Выключите свет и спрячьтесь!", b: "Спрятались!" },
            { k: "ask", x: "🚪 Из-за двери: «Я хозяин квартиры, всё в порядке?»", o: [["«Да, спасибо, всё хорошо»", 0], ["Не отвечать", 15], ["Открыть дверь", 30]] }
          ] },
        { t: "Тайный час", x: "Времени мало, риск велик — но этот час только ваш. Пора добиться своей цели.", s: ["b", "Ни о чём не думай… только ты и я."], m: 6,
          evs: [
            { k: "hush", x: "📳 На столе завибрировал телефон… Не двигайтесь, ни звука!", b: "Не двигались" },
            { k: "ask", x: "📱 {A}, вам пишет жена: «Я звонила тебе на работу — тебя там нет!»", o: [["«Я на выезде у клиента»", 5], ["«Телефон был в другом месте»", 15], ["«Потом поговорим»", 30]] },
            { k: "hide", x: "🚗 Под окном остановилась машина — точь-в-точь как у мужа! Отойдите от окна!", b: "Отошли" },
            { k: "hush", x: "🔊 Сосед стучит в стену: «Потише там!» Замрите!", b: "Затихли" }
          ] },
        { t: "Прощание", x: "Час на исходе. Одеться, замести следы и выйти по одному. Последние минуты…", s: ["a", "Когда в следующий раз?"], m: 3,
          evs: [
            { k: "ask", x: "💄 {A}, на рубашке след помады! Что делаете?", o: [["Надеть сверху куртку и застегнуть", 0], ["Оттереть платком", 10], ["«Никто не заметит»", 25]] },
            { k: "hide", x: "🚪 В коридоре шаги! Не выходите вместе — один подождёт!", b: "Вышли по одному" },
            { k: "ask", x: "📱 {B}, муж пишет: «Я дома. Ты где?»", o: [["«Буду через 10 минут»", 0], ["«Еду в такси»", 5], ["«Не знаю, задержусь»", 30]] }
          ] }
      ],
      end: {
        soft: "Сегодня вы просто обнимались и шептались — и этого было немало. Вышли по одному, каждый к себе домой. Но дата следующей встречи уже назначена…",
        hot: "Телефоны выключены, шторы плотно задёрнуты. Этот час — только ваш. Дальше продолжайте сами… только тише, стены тонкие 🤫",
        fail: "🚨 В дверь колотят: «Открывай! Я знаю, что ты там!» Тайное свидание раскрыто…"
      }
    }
  },
  {
    id: "newmeet", e: "💬", art: "act", hidden: 1, sus: 1,
    uz: {
      t: "Yangi tanish", d: "Xizmat safari. Boshqa shahar, mehmonxona bari. Ikkalangiz ham oilalisiz — lekin buni bir-biringizdan yashirasiz. Uzuklar cho'ntakda…",
      ra: "xizmat safaridagi erkak — uylanganini yashiradi", rb: "konferensiyaga kelgan ayol — turmushga chiqqanini yashiradi",
      set: "Nikoh uzuklaringizni yechib, cho'ntakka soling — bu muhim! Stolga ikki stakan qo'ying, chiroqni xira qiling, sekin musiqa yoqing. {A} «bar»da o'tiradi, {B} keyinroq kirib, yonidagi stulga o'tiradi.",
      rule: "Hech kim oilali ekanini tan olmaydi. Uzuk, telefon yoki gap ustida qo'lga tushsangiz — shubha oshadi. Haqiqiy ismlar taqiqlangan.",
      cards: {
        a: [
          { c: "Siz — Jahongir, muhandissiz. Uyda xotiningiz va ikki farzandingiz bor. Bu safar — besh yildagi birinchi erkin kechangiz.", g: "Uylanganingizni yashirgan holda bu kecha u bilan yaqinlik qiling.", l: "Men hech kimga bog'liq emasman." },
          { c: "Siz — Bahodir, rahbarsiz. Xotiningiz har kecha aniq soat 23:00 da qo'ng'iroq qiladi.", g: "Xotiningiz qo'ng'iroq qilishidan oldin uni xonangizga olib keting va u bilan yaqinlik qiling.", l: "Bugun telefonimni o'chirib qo'yaman." },
          { c: "Siz — Timur. Uni ko'rgan zahoti tanidingiz: u xotiningizning dugonasi! Lekin u sizni tanimadi.", g: "U sizni tanib qolmasin — va u bilan yaqinlik qiling.", l: "Biz avval uchrashmaganmiz… aminman." }
        ],
        b: [
          { c: "Siz — Lola, shifokorsiz. Eringiz sizni yaxshi ko'radi — lekin siz ko'pdan beri o'zingizni ayol sifatida his qilmagansiz.", g: "Turmushga chiqqaningizni yashirib, uni yo'ldan ozdiring — kecha u bilan tugasin.", l: "Men ko'pdan beri bunday his qilmagandim." },
          { c: "Siz — Diana. Uzugingizni yechishni unutdingiz — u hali ham barmog'ingizda! Uni sezdirmasdan yashirish kerak.", g: "Uzukni u sezmasin — va bu kecha u bilan yaqinlik qiling.", l: "Men erkin qushman." },
          { c: "Siz — Kamola. Bu erkakni ko'rgan zahoti tanidingiz: u dugonangizning eri! Lekin u sizni tanimadi.", g: "Buni bilib turib uni yo'ldan ozdiring — u bilan yaqinlik qiling, lekin hech narsa demang.", l: "Sizni ko'rib, bir tanishimni eslab qoldim…" }
        ]
      },
      st: [
        { t: "Bar", x: "{A} barda yolg'iz o'tiribdi. {B} kirib, yonidagi stulga o'tiradi. O'ylab topilgan ismlaringizni ayting. Qo'llaringizni ehtiyot qiling — uzuk izi ko'rinib qolmasin.", s: ["b", "Bu yer bo'shmi? Butun mehmonxonada yolg'iz o'tirgan faqat siz ekansiz."], m: 2,
          evs: [
            { k: "hide", x: "💍 Barmog'ingizda uzuk izi ko'rinib qoldi! Qo'lingizni tezda yashiring!", b: "Yashirdim" }
          ] },
        { t: "Yolg'on hayot", x: "Bir-biringizga o'zingiz haqingizda gapiring — oilasiz, erkin hayot haqida. Har bir yolg'on ishonarli bo'lsin.", s: ["a", "Siz shu yerliksizmi yoki siz ham safardamisiz?"], m: 4,
          evs: [
            { k: "ask", x: "🤔 {B} to'satdan so'radi: «Siz uylanganmisiz?»", o: [["«Yo'q, ishim bilan bandman»", 0], ["«Ajrashganman»", 10], ["Uzoq jim qolish", 25]] },
            { k: "ask", x: "📸 {A}ning telefonida oilaviy rasm yonib qoldi! {B} ko'rib qoldi…", o: [["«Bu — singlim va uning bolalari»", 5], ["Telefonni tezda teskari qo'yish", 15], ["«Eski rasm»", 20]] },
            { k: "hide", x: "📞 {B}ning telefoni jiringladi — ekranda «Erim ❤️»! Tezda o'chiring!", b: "O'chirdim" }
          ] },
        { t: "Raqs", x: "Barda sekin musiqa. Raqsga tushasiz — juda yaqin, juda sekin.", s: ["b", "Raqs tushmaymizmi? Faqat bitta qo'shiq."], m: 3,
          evs: [
            { k: "hide", x: "👔 Barga {A}ning hamkasbi kirdi! U sizni taniydi — yuzingizni o'giring!", b: "O'girdim" },
            { k: "hush", x: "📳 {A}ning cho'ntagida telefon titrayapti… {B} sezmasin!", b: "Sezmadi" },
            { k: "ask", x: "👀 Hamkasb yaqinlashdi: «Iye, salom! Xotiningiz qalay?»", o: [["Uni chetga olib, «Hech kimga aytma» deyish", 0], ["«Yaxshi, rahmat» — va tezda xayrlashish", 10], ["«Qaysi xotin? Adashdingiz»", 15]] }
          ] },
        { t: "Xona", x: "Lift, uzun yo'lak, xona eshigi. Eshik yopildi. Endi maqsadingizga erishish vaqti — lekin telefonlar hali ham yoqiq.", s: ["a", "Xona raqamimni hech kimga aytmagandim… sizdan boshqa."], m: 6,
          evs: [
            { k: "ask", x: "📱 {A}, xotiningiz yozdi: «Uxladingmi? Qo'ng'iroq qil»", o: [["«Charchadim, uxlayapman. Ertaga»", 0], ["«Hozir band»", 15], ["Javob bermaslik", 20]] },
            { k: "hush", x: "📞 {B}, eringiz qo'ng'iroq qilyapti! Gaplashing — {A}, orqada jim!", b: "Jim turdik" },
            { k: "hide", x: "🔔 Eshik taqilladi: «Xona xizmati!» Yashiring!", b: "Yashirindik!" },
            { k: "hush", x: "🔊 Qo'shni xonadan devorni taqillatishdi. Sekinroq!", b: "Sekinlashdik" }
          ] },
        { t: "Tong", x: "Tong. Uzuklar yana barmoqda. Bir-biringizga haqiqatni aytasizmi — yoki hech narsa bo'lmagandek ketasizmi?", s: ["b", "Sizga bir narsani aytishim kerak…"], m: 3,
          evs: [
            { k: "ask", x: "💍 {B} {A}ning barmog'idagi uzukni ko'rib qoldi: «Bu nima?!»", o: [["«Sen ham oilalisan-ku…»", 0], ["«Bu — onamning uzugi»", 15], ["Indamay chiqib ketish", 25]] },
            { k: "hide", x: "🧹 Farrosh eshikni ochmoqchi! Tezda kiyining!", b: "Kiyindik" }
          ] }
      ],
      end: {
        soft: "Kecha faqat gaplashib, raqsga tushib o'tdi. Tongda uzuklar yana barmoqlarda edi — va ikkalangiz ham kulib yubordingiz: «Demak, sen ham…» Bu sir endi ikkalangizniki.",
        hot: "Xona eshigi yopildi, telefonlar o'chirildi, uzuklar stol ustida qoldi. Bu kecha hech kim hech kimga bog'liq emas… Qolganini o'zingiz davom ettirasiz.",
        fail: "🚨 Eshik ochildi — ostonada {A}ning hamkasbi: «Men hammasini ko'rdim…» Ertaga butun ishxona biladi."
      }
    },
    ru: {
      t: "Новое знакомство", d: "Командировка. Чужой город, бар отеля. Вы оба в браке — но скрываете это друг от друга. Кольца в кармане…",
      ra: "мужчина в командировке — скрывает, что женат", rb: "женщина на конференции — скрывает, что замужем",
      set: "Снимите обручальные кольца и положите в карман — это важно! Поставьте на стол два бокала, приглушите свет, включите медленную музыку. {A} сидит «в баре», {B} входит позже и садится рядом.",
      rule: "Никто не признаётся, что в браке. Попались на кольце, телефоне или слове — подозрение растёт. Настоящие имена запрещены.",
      cards: {
        a: [
          { c: "Вы — Джахонгир, инженер. Дома жена и двое детей. Эта поездка — первый свободный вечер за пять лет.", g: "Скрывая, что женаты, будьте с ней близки этой ночью.", l: "Я ни от кого не завишу." },
          { c: "Вы — Баходир, руководитель. Жена звонит каждый вечер ровно в 23:00.", g: "До звонка жены приведите её в свой номер и будьте с ней близки.", l: "Сегодня я выключу телефон." },
          { c: "Вы — Тимур. Вы сразу её узнали: это подруга вашей жены! Но она вас не узнала.", g: "Пусть она вас так и не узнает — и будьте с ней близки.", l: "Мы раньше не встречались… уверен." }
        ],
        b: [
          { c: "Вы — Лола, врач. Муж вас любит — но вы давно не чувствовали себя женщиной.", g: "Скрыв, что замужем, соблазните его — пусть ночь закончится с ним.", l: "Я давно такого не чувствовала." },
          { c: "Вы — Диана. Вы забыли снять кольцо — оно всё ещё на пальце! Нужно незаметно его спрятать.", g: "Пусть он не заметит кольца — и будьте с ним близки этой ночью.", l: "Я свободная птица." },
          { c: "Вы — Камола. Вы сразу его узнали: это муж вашей подруги! Но он вас не узнал.", g: "Зная это, соблазните его — будьте с ним близки, но ничего не говорите.", l: "Вы напомнили мне одного знакомого…" }
        ]
      },
      st: [
        { t: "Бар", x: "{A} сидит в баре один. {B} входит и садится рядом. Назовите вымышленные имена. Следите за руками — чтобы не был виден след от кольца.", s: ["b", "Здесь свободно? Похоже, вы единственный, кто сидит в этом отеле один."], m: 2,
          evs: [
            { k: "hide", x: "💍 На пальце виден след от кольца! Быстро спрячьте руку!", b: "Спрятал(а)" }
          ] },
        { t: "Выдуманная жизнь", x: "Расскажите друг другу о себе — о свободной жизни без семьи. Пусть каждая ложь будет убедительной.", s: ["a", "Вы местная или тоже в командировке?"], m: 4,
          evs: [
            { k: "ask", x: "🤔 {B} вдруг спрашивает: «Вы женаты?»", o: [["«Нет, я весь в работе»", 0], ["«Я в разводе»", 10], ["Долгое молчание", 25]] },
            { k: "ask", x: "📸 {A}, на экране вашего телефона высветилось семейное фото! {B} его увидела…", o: [["«Это сестра с детьми»", 5], ["Быстро перевернуть телефон", 15], ["«Старое фото»", 20]] },
            { k: "hide", x: "📞 {B}, звонит ваш телефон — на экране «Муж ❤️»! Быстро сбросьте!", b: "Сбросила" }
          ] },
        { t: "Танец", x: "В баре медленная музыка. Вы танцуете — очень близко, очень медленно.", s: ["b", "Потанцуем? Всего одну песню."], m: 3,
          evs: [
            { k: "hide", x: "👔 {A}, в бар вошёл ваш коллега! Он вас знает — отвернитесь!", b: "Отвернулся" },
            { k: "hush", x: "📳 {A}, в кармане вибрирует телефон… Только бы она не заметила!", b: "Не заметила" },
            { k: "ask", x: "👀 Коллега подходит: «О, привет! Как жена?»", o: [["Отвести его в сторону: «Никому ни слова»", 0], ["«Хорошо, спасибо» — и быстро попрощаться", 10], ["«Какая жена? Вы ошиблись»", 15]] }
          ] },
        { t: "Номер", x: "Лифт, длинный коридор, дверь номера. Дверь закрылась. Пора добиться своей цели — но телефоны всё ещё включены.", s: ["a", "Я никому не говорил номер своей комнаты… кроме вас."], m: 6,
          evs: [
            { k: "ask", x: "📱 {A}, вам пишет жена: «Спишь? Позвони»", o: [["«Устал, уже сплю. Завтра»", 0], ["«Сейчас занят»", 15], ["Не отвечать", 20]] },
            { k: "hush", x: "📞 {B}, звонит муж! Отвечайте — {A}, ни звука!", b: "Молчим" },
            { k: "hide", x: "🔔 Стук в дверь: «Обслуживание номеров!» Прячьтесь!", b: "Спрятались!" },
            { k: "hush", x: "🔊 Из соседнего номера стучат в стену. Тише!", b: "Тише" }
          ] },
        { t: "Утро", x: "Утро. Кольца снова на пальцах. Скажете друг другу правду — или уйдёте, будто ничего не было?", s: ["b", "Мне нужно вам кое-что сказать…"], m: 3,
          evs: [
            { k: "ask", x: "💍 {B} заметила кольцо на пальце партнёра: «Это что?!»", o: [["«Ты ведь тоже замужем…»", 0], ["«Это мамино кольцо»", 15], ["Молча уйти", 25]] },
            { k: "hide", x: "🧹 Горничная пытается открыть дверь! Быстро одевайтесь!", b: "Оделись" }
          ] }
      ],
      end: {
        soft: "Ночь прошла в разговорах и танцах. Утром кольца снова были на пальцах — и вы оба рассмеялись: «Значит, ты тоже…» Теперь это ваша общая тайна.",
        hot: "Дверь номера закрылась, телефоны выключены, кольца остались на столе. Этой ночью никто ни от кого не зависит… Дальше продолжайте сами.",
        fail: "🚨 Дверь открылась — на пороге коллега: «Я всё видел…» Завтра узнает весь офис."
      }
    }
  },
  {
    id: "wedding", e: "💍", art: "pose", hidden: 1, sus: 1,
    uz: {
      t: "To'ydagi sir", d: "Katta to'y. Ikkalangiz ham shu yerdasiz — o'z turmush o'rtoqlaringiz bilan. Yillar oldin sevishgansiz va hech kim bu haqda bilmaydi. Bugun yana ko'rishdingiz…",
      ra: "uylangan erkak — xotini bilan to'yga kelgan", rb: "turmushdagi ayol — eri bilan to'yga kelgan",
      set: "Bayramona kiyining: {A} — ko'ylak, iloji bo'lsa galstuk; {B} — eng chiroyli ko'ylagi. To'y musiqasini qo'ying. Xonaning ikki chetida — ikki «stol». Turmush o'rtoqlar xayoliy: ularni telefon «jonlantiradi».",
      rule: "To'yda hamma hammani taniydi. Ochiqchasiga gaplashish — xavfli. Faqat nigoh, raqs va yashirin daqiqalar.",
      cards: {
        a: [
          { c: "Siz uni hali ham sevasiz. U turmushga chiqqandan beri bu haqda hech kimga gapirmagansiz.", g: "To'y tugaguncha u bilan yaqinlik qiling — lekin yashirin joyga uni o'zi chaqirsin.", l: "Sen hali ham o'sha atirni sepasan…" },
          { c: "Siz to'yga faqat uni ko'rish uchun keldingiz. Xotiningiz kelishni istamagan edi — siz ko'ndirdingiz.", g: "Xotiningiz shu to'yxonada bo'lsa ham, u bilan yaqinlik qiling.", l: "Bu yerga faqat seni deb keldim." },
          { c: "Uning eri — sizning eng yaqin do'stingiz. Bu sirni olib yurish og'ir, lekin to'xtay olmaysiz.", g: "Do'stingiz yonida turganda unga yashirin iltifot ayting — keyin u bilan yaqinlik qiling.", l: "Ba'zi to'ylar hech qachon tugamasligi kerak." }
        ],
        b: [
          { c: "Siz uni hech qachon unutmagansiz. Bugun eng chiroyli ko'ylagingizni u uchun kiydingiz.", g: "Uni sizni raqsga taklif qilishga majburlang — va to'y tugaguncha u bilan yaqinlik qiling.", l: "Bu ko'ylakni senga atab kiydim." },
          { c: "Eringiz bugun hammani kuzatib o'tiribdi. Siz esa yuragingiz bilan boshqa joydasiz.", g: "Eringizning nazari ostida uni yo'ldan ozdiring — keyin u bilan yashirincha yaqinlik qiling.", l: "U sezmaydi… u hech qachon sezmagan." },
          { c: "Unga yillar davomida aytolmagan gapingiz bor. Bugun aytasiz.", g: "Unga yuragingizdagini ayting — va bu kecha u bilan yaqinlik qiling.", l: "Men senga turmushga chiqishim kerak edi." }
        ]
      },
      st: [
        { t: "Nigohlar", x: "To'yxona. Siz turli stollardasiz, turmush o'rtoqlaringiz yoningizda. Zal bo'ylab nigohlar to'qnashadi — faqat bir soniyaga. Uzoqdan imo-ishora bilan «gaplashing».", s: ["a", "(faqat lab qimirlatib) Salom…"], m: 2,
          evs: [
            { k: "hide", x: "👀 {A}, xotiningiz nigohingiz qayoqqa ketayotganini kuzatyapti! Tezda boshqa tomonga qarang!", b: "Qaradim" }
          ] },
        { t: "Raqs", x: "Boshlovchi hammani raqsga chaqirdi. Juftlar almashadi — va siz bir-biringiz bilan qolasiz. Juda yaqin, juda sekin, hamma ko'z oldida.", s: ["b", "Hamma bizga qarayapti… sekinroq."], m: 4,
          evs: [
            { k: "hide", x: "🎥 Videochi kamerani aynan sizlarga to'g'riladi! Masofa saqlang!", b: "Uzoqlashdik" },
            { k: "hush", x: "🤵 Shivirlab gaplashyapsiz — yonginangizdan {A}ning xotini o'tib qoldi! Jim!", b: "Jim bo'ldik" },
            { k: "ask", x: "💃 {B}, eringiz raqs maydoniga keldi: «Endi men bilan raqs tushasanmi?»", o: [["«Albatta, jonim» — va tabassum", 0], ["«Charchadim»", 15], ["Javob bermay, {A}ga qarash", 30]] }
          ] },
        { t: "Yo'lak", x: "{B} «makiyajni to'g'rilash»ga chiqdi, {A} esa «havo olish»ga. Orqa yo'lak bo'm-bo'sh. Bir-ikki daqiqa bor…", s: ["a", "Shuncha yildan keyin… sen hech o'zgarmabsan."], m: 3,
          evs: [
            { k: "hide", x: "🚶 Yo'lakka ofitsiantlar kirdi! Bir-biringizdan uzoqlashing!", b: "Uzoqlashdik" },
            { k: "ask", x: "📱 {B}, eringiz yozdi: «Qayerda qolding? Tort olib kelishyapti»", o: [["«Hozir, makiyajimni to'g'rilayapman»", 0], ["«Dugonam bilan gaplashyapman»", 10], ["Javob bermaslik", 25]] },
            { k: "ask", x: "👵 Bir xola yo'lakka kirdi: «Iye, sizlar bu yerda nima qilyapsizlar?»", o: [["«Kelinga sovg'a olib chiqyapmiz»", 0], ["«Hojatxonani qidiryapmiz»", 10], ["«Shunchaki gaplashyapmiz»", 20]] }
          ] },
        { t: "Mashina", x: "To'y avjida. Siz to'yxona orqasidagi mashinadasiz. Qorong'i, oynalar terlab ketgan… Maqsadingizga erishish vaqti — lekin to'yxona eshigi yonginada.", s: ["b", "Bizda o'n daqiqa bor. Faqat o'n daqiqa."], m: 6,
          evs: [
            { k: "hide", x: "🔦 Qorovul fonar bilan mashinalarni aylanyapti! Pastga engashing!", b: "Engashdik" },
            { k: "ask", x: "📞 {A}, xotiningiz qo'ng'iroq qilyapti: «Qayerdasan? Hamma seni so'rayapti!»", o: [["«Mashinadan sovg'ani olyapman»", 0], ["«Tashqarida, havo olyapman»", 10], ["Qo'ng'iroqni rad etish", 30]] },
            { k: "hush", x: "🎆 Salyut boshlandi — hamma tashqariga chiqyapti! Qimirlamang, jim!", b: "Qimirlamadik" },
            { k: "hide", x: "🚗 Yondagi mashinaga kimdir o'tiryapti! Ko'rinmang!", b: "Ko'rinmadik" }
          ] },
        { t: "Qaytish", x: "Birma-bir zalga qayting. Kiyimni to'g'rilang, sochni tekislang — hech narsa bo'lmagandek. Turmush o'rtoqlar kutyapti.", s: ["a", "Sen birinchi kir. Men besh daqiqadan keyin."], m: 3,
          evs: [
            { k: "ask", x: "👔 {A}, xotiningiz so'radi: «Ko'ylaging nega g'ijim?»", o: [["«Raqsda g'ijimlanib ketdi»", 0], ["«Shamol…»", 15], ["«Bilmadim…»", 20]] },
            { k: "ask", x: "💄 {B}, eringiz so'radi: «Lab bo'yog'ing qayoqqa ketdi?»", o: [["«Tort yedim»", 0], ["Kulib qo'yish", 10], ["«Yo'q, joyida-ku»", 20]] },
            { k: "hide", x: "📸 Hammani umumiy suratga chaqirishyapti — bir-biringiz yonida turmang!", b: "Alohida turdik" }
          ] }
      ],
      end: {
        soft: "To'y tugadi. Siz faqat bitta raqs va bitta yashirin quchoqni bo'lishdingiz — lekin bu nigohlar yillar davomida yetadi. Mashinalar ikki tomonga yo'l oldi…",
        hot: "Salyut osmonni yoritdi, hamma yuqoriga qaradi — sizlar esa hech kim ko'rmaydigan joyda edingiz. Qolganini o'zingiz davom ettirasiz — bu to'y siz uchun hech qachon tugamaydi.",
        fail: "🚨 Mashina eshigi ochildi. Ostonada — {B}ning eri: «Men bilardim…» Musiqa to'xtadi, butun to'y sizga qarab qoldi."
      }
    },
    ru: {
      t: "Тайна на свадьбе", d: "Большая свадьба. Вы оба здесь — со своими супругами. Много лет назад вы любили друг друга, и никто об этом не знает. Сегодня вы снова встретились…",
      ra: "женатый мужчина — пришёл на свадьбу с женой", rb: "замужняя женщина — пришла на свадьбу с мужем",
      set: "Оденьтесь празднично: {A} — рубашка, можно галстук; {B} — самое красивое платье. Включите свадебную музыку. В двух концах комнаты — два «стола». Супруги воображаемые: их «оживляет» телефон.",
      rule: "На свадьбе все друг друга знают. Говорить открыто — опасно. Только взгляды, танец и тайные минуты.",
      cards: {
        a: [
          { c: "Вы до сих пор её любите. С тех пор как она вышла замуж, вы никому об этом не говорили.", g: "До конца свадьбы будьте с ней близки — но в укромное место пусть позовёт она.", l: "Ты всё ещё пользуешься теми духами…" },
          { c: "Вы пришли на свадьбу только ради неё. Жена не хотела идти — вы уговорили.", g: "Будьте с ней близки — даже если жена в этом же зале.", l: "Я пришёл сюда только ради тебя." },
          { c: "Её муж — ваш лучший друг. Носить эту тайну тяжело, но остановиться вы не можете.", g: "Когда друг стоит рядом, скажите ей тайный комплимент — а потом будьте с ней близки.", l: "Некоторые свадьбы не должны заканчиваться." }
        ],
        b: [
          { c: "Вы так и не смогли его забыть. Сегодня вы надели самое красивое платье — для него.", g: "Добейтесь, чтобы он пригласил вас на танец — и до конца свадьбы будьте с ним близки.", l: "Я надела это платье для тебя." },
          { c: "Муж сегодня следит за всеми. А ваше сердце совсем в другом месте.", g: "Прямо под взглядом мужа соблазните его — а потом тайком будьте с ним близки.", l: "Он не заметит… он никогда не замечал." },
          { c: "Есть слова, которые вы годами не могли ему сказать. Сегодня скажете.", g: "Скажите ему, что у вас на сердце — и будьте с ним близки этой ночью.", l: "Мне надо было выйти замуж за тебя." }
        ]
      },
      st: [
        { t: "Взгляды", x: "Свадебный зал. Вы за разными столами, рядом супруги. Через весь зал встречаются взгляды — всего на секунду. «Говорите» жестами издалека.", s: ["a", "(одними губами) Привет…"], m: 2,
          evs: [
            { k: "hide", x: "👀 {A}, жена следит, куда вы смотрите! Быстро отведите взгляд!", b: "Отвёл" }
          ] },
        { t: "Танец", x: "Ведущий зовёт всех танцевать. Пары меняются — и вы оказываетесь вместе. Очень близко, очень медленно, у всех на глазах.", s: ["b", "Все на нас смотрят… медленнее."], m: 4,
          evs: [
            { k: "hide", x: "🎥 Видеооператор навёл камеру прямо на вас! Держите дистанцию!", b: "Отстранились" },
            { k: "hush", x: "🤵 Вы шепчетесь — а мимо проходит жена партнёра! Тише!", b: "Притихли" },
            { k: "ask", x: "💃 {B}, на танцпол пришёл муж: «Теперь со мной потанцуешь?»", o: [["«Конечно, милый» — и улыбка", 0], ["«Я устала»", 15], ["Не ответить и посмотреть на партнёра", 30]] }
          ] },
        { t: "Коридор", x: "{B} вышла «поправить макияж», {A} — «подышать воздухом». Задний коридор пуст. Есть минута-две…", s: ["a", "Столько лет… а ты совсем не изменилась."], m: 3,
          evs: [
            { k: "hide", x: "🚶 В коридор зашли официанты! Отойдите друг от друга!", b: "Отошли" },
            { k: "ask", x: "📱 {B}, муж пишет: «Ты где? Торт выносят»", o: [["«Сейчас, поправляю макияж»", 0], ["«Болтаю с подругой»", 10], ["Не отвечать", 25]] },
            { k: "ask", x: "👵 В коридор заглянула тётушка: «Ой, а что вы тут делаете?»", o: [["«Несём подарок невесте»", 0], ["«Ищем уборную»", 10], ["«Просто разговариваем»", 20]] }
          ] },
        { t: "Машина", x: "Свадьба в разгаре. Вы в машине за банкетным залом. Темно, стёкла запотели… Пора добиться своей цели — но дверь зала совсем рядом.", s: ["b", "У нас десять минут. Всего десять."], m: 6,
          evs: [
            { k: "hide", x: "🔦 Охранник с фонарём обходит машины! Пригнитесь!", b: "Пригнулись" },
            { k: "ask", x: "📞 {A}, звонит жена: «Ты где? Тебя все ищут!»", o: [["«Забираю подарок из машины»", 0], ["«Вышел подышать»", 10], ["Сбросить звонок", 30]] },
            { k: "hush", x: "🎆 Начался салют — все выходят на улицу! Замрите, ни звука!", b: "Замерли" },
            { k: "hide", x: "🚗 Кто-то садится в соседнюю машину! Не высовывайтесь!", b: "Не видно" }
          ] },
        { t: "Возвращение", x: "Возвращайтесь в зал по одному. Поправьте одежду, пригладьте волосы — как будто ничего не было. Супруги ждут.", s: ["a", "Заходи первой. Я через пять минут."], m: 3,
          evs: [
            { k: "ask", x: "👔 {A}, жена спрашивает: «Почему рубашка мятая?»", o: [["«Помялась в танце»", 0], ["«Ветер…»", 15], ["«Не знаю…»", 20]] },
            { k: "ask", x: "💄 {B}, муж спрашивает: «А где твоя помада?»", o: [["«Ела торт»", 0], ["Отшутиться улыбкой", 10], ["«Как где? На месте»", 20]] },
            { k: "hide", x: "📸 Всех зовут на общее фото — не стойте рядом!", b: "Встали отдельно" }
          ] }
      ],
      end: {
        soft: "Свадьба закончилась. У вас был лишь один танец и одно тайное объятие — но этих взглядов хватит на годы. Машины разъехались в разные стороны…",
        hot: "Салют осветил небо, все смотрели вверх — а вы были там, где вас никто не видит. Дальше продолжайте сами — для вас эта свадьба никогда не закончится.",
        fail: "🚨 Дверь машины распахнулась. На пороге — муж: «Я так и знал…» Музыка смолкла, вся свадьба смотрит на вас."
      }
    }
  },
  {
    id: "resort", e: "🏖️", art: "act", hidden: 1, sus: 1,
    uz: {
      t: "Dam olish maskani", d: "Dengiz bo'yidagi kurort. Ikkalangiz ham oilangiz bilan dam olishga kelgansiz — bir mehmonxonada. Birinchi kuni plyajda nigohlar to'qnashdi… va bir hafta oldinda.",
      ra: "xotini bilan dam olayotgan erkak", rb: "eri bilan dam olayotgan ayol",
      set: "Yozgi kiyim, quyosh ko'zoynagi, sochiq va bir shisha krem yoki yog' tayyorlang. Dengiz to'lqinlari ovozini qo'ying. Polga ikki sochiq yoyib, «plyaj» qiling. Turmush o'rtoqlar xayoliy: ular yonginada quyoshda yotibdi.",
      rule: "Kurort kichik — hamma bir-birini ko'radi. Turmush o'rtoqlar har doim yaqin: faqat nigoh, «tasodifiy» uchrashuvlar va yashirin daqiqalar.",
      cards: {
        a: [
          { c: "Siz uni birinchi kuni plyajda ko'rdingiz va o'shandan beri boshqa narsani o'ylay olmaysiz.", g: "Bu hafta tugaguncha u bilan yaqinlik qiling — birinchi bo'lib u yozsin.", l: "Bu dengiz men uchun faqat bugun shunday chiroyli." },
          { c: "Xotiningiz bilan munosabatlaringiz sovib ketgan. Bu ta'til — oxirgi urinish edi… lekin siz boshqasini uchratdingiz.", g: "Uni tungi plyajga olib chiqing va u bilan yaqinlik qiling.", l: "Bu yerda men o'zimni yana tirik his qilyapman." },
          { c: "Siz uning erini taniysiz — ishxonangizdagi raqobatchi. Bu o'yin siz uchun ikki baravar shirin.", g: "Uning eri yaqin turganda unga yashirin belgi bering — keyin u bilan yaqinlik qiling.", l: "Kurortda hamma narsa boshqacha, shunday emasmi?" }
        ],
        b: [
          { c: "Siz bu ta'tilni bir yil kutdingiz. Lekin eringiz faqat telefoniga qarab yotibdi.", g: "Uni o'zingizga orqangizga krem surtishga ko'ndiring — va hafta tugaguncha u bilan yaqinlik qiling.", l: "Quyosh juda kuchli… orqamga yetolmayapman." },
          { c: "Siz uni yillar oldin talabalikda bilgansiz. U sizni tanimadi — yoki tanimaganga oldi.", g: "U sizni o'zi tanisin — va bu safar sizlar orasida hech narsa to'xtamasin.", l: "Sizni qayerdadir ko'rganman… talabalikdami?" },
          { c: "Bu — sizning oxirgi kechangiz. Ertaga samolyot va yana oddiy hayot.", g: "Oxirgi kechani unutilmas qiling — u bilan tong ottiring.", l: "Ertaga hammasi tush bo'lib qoladi." }
        ]
      },
      st: [
        { t: "Plyaj", x: "Issiq qum, to'lqinlar. Ikkalangiz yonma-yon sochiqlarda — turmush o'rtoqlaringiz bir necha qadam narida. Faqat ko'zoynak ostidan nigohlar.", s: ["b", "Kechirasiz, kremingiz bormi? Meniki tugab qolibdi."], m: 3,
          evs: [
            { k: "hide", x: "🕶️ {A}, xotiningiz ko'zoynagini yechib, sizga qarayapti! Tezda dengizga qarang!", b: "Qaradim" },
            { k: "ask", x: "🧴 {B}, eringiz so'radi: «Haligi erkak bilan nima gaplashding?»", o: [["«Krem so'radim, xolos»", 0], ["«Qaysi erkak?»", 20], ["«Ob-havo haqida»", 10]] }
          ] },
        { t: "Krem", x: "Turmush o'rtoqlar suzishga ketdi. Bir necha daqiqa bor: krem surtish — bahona, teginish — maqsad.", s: ["a", "Orqangizga surtib qo'yaymi? Quyosh juda kuchli."], m: 4,
          evs: [
            { k: "hide", x: "🌊 Turmush o'rtoqlar suvdan chiqib kelyapti! Tezda o'z sochig'ingizga!", b: "Joyimizdamiz!" },
            { k: "hush", x: "👀 Qo'shni sochiqdagi xola sizlarga qarab qoldi… Gaplashmang, jim!", b: "Jim bo'ldik" },
            { k: "ask", x: "📸 {A}, xotiningiz suvdan qo'l silkiyapti: «Meni rasmga ol!»", o: [["Tezda borib rasmga olish", 0], ["«Hozir, telefon qayerda…»", 10], ["Eshitmaganga olish", 25]] }
          ] },
        { t: "Kechki shou", x: "Mehmonxonaning kechki shousi. Hamma bir zalda, musiqa baland. Olomon ichida qo'llar «tasodifan» to'qnashadi.", s: ["b", "Kechasi plyaj butunlay bo'sh bo'ladi… bilasizmi?"], m: 3,
          evs: [
            { k: "hide", x: "🎤 Boshlovchi sizni sahnaga chaqirdi — hamma sizga qarayapti! Uzoqlashing!", b: "Uzoqlashdik" },
            { k: "hush", x: "💃 {A}, xotiningiz raqs tushyapti — sizdan atigi ikki qadam narida! Shivirlamang!", b: "Jim turdik" },
            { k: "ask", x: "🍹 {B}, eringiz so'radi: «Nega bunchalik qizarib ketding?»", o: [["«Kokteyl kuchli ekan»", 0], ["«Bu yer juda issiq»", 5], ["«Qizarganim yo'q!»", 25]] }
          ] },
        { t: "Tungi plyaj", x: "Yarim tun. Turmush o'rtoqlar uxlab qoldi. Siz bo'm-bo'sh plyajdasiz — oy, to'lqinlar va ikkalangiz. Maqsadingizga erishish vaqti.", s: ["a", "Keldingiz… men kelmaysiz deb o'ylagandim."], m: 6,
          evs: [
            { k: "hide", x: "🔦 Qorovul fonar bilan plyajni aylanyapti! Shezlong ortiga yashiring!", b: "Yashirindik!" },
            { k: "ask", x: "📱 {B}, eringiz uyg'onib yozdi: «Qayerdasan?»", o: [["«Uyqum kelmadi, balkondaman»", 0], ["«Dengizga qarab o'tiribman»", 10], ["Javob bermaslik", 30]] },
            { k: "hush", x: "👫 Yonginadan bir juftlik o'tib ketyapti! Qimirlamang!", b: "Qimirlamadik" },
            { k: "hide", x: "💡 {A}, xonangiz derazasida chiroq yondi — xotiningiz uyg'ondi! Ajraling!", b: "Ajraldik!" }
          ] },
        { t: "Nonushta", x: "Ertalab. Ikki oila bir restoranda, qo'shni stollarda. Hech narsa bo'lmagandek — lekin nigohlar hammasini aytib turibdi.", s: ["b", "(eriga) Bugun qanday yaxshi uxladim…"], m: 3,
          evs: [
            { k: "ask", x: "🏖️ {A}, xotiningiz so'radi: «Kecha tunda qayoqqa chiqding?»", o: [["«Uyqum kelmadi, yo'lakda yurdim»", 0], ["«Hech qayoqqa»", 20], ["«Sigaret chekdim»", 10]] },
            { k: "hide", x: "👋 Turmush o'rtoqlar bir-biri bilan tanishmoqchi: «Keling, bir stolga o'tiramiz!» Ko'zlaringizni olib qoching!", b: "Qochirdik" },
            { k: "ask", x: "🐚 {B}, eringiz sochingizdan qum topdi: «Bu nima?»", o: [["«Kecha suzgan edim-ku»", 0], ["Kulib qo'yish", 10], ["«Bilmadim…»", 25]] }
          ] }
      ],
      end: {
        soft: "Bu ta'til bir nechta nigoh, bitta krem va oy ostidagi uzun suhbat bilan qoldi. Samolyotlar turli shaharlarga uchdi — lekin dengiz sirni saqlaydi.",
        hot: "Oy to'lqinlar ustida yaltirardi, plyajda faqat ikkalangiz edingiz. Qolganini o'zingiz davom ettirasiz — bu kechani dengizdan boshqa hech kim bilmaydi 🌊",
        fail: "🚨 Fonar to'g'ri yuzingizga tushdi. Uning ortida — {A}ning xotini va {B}ning eri. Ta'til shu yerda tugadi…"
      }
    },
    ru: {
      t: "На отдыхе", d: "Морской курорт. Вы оба приехали отдыхать с семьями — в один отель. В первый же день на пляже встретились взгляды… а впереди целая неделя.",
      ra: "мужчина на отдыхе с женой", rb: "женщина на отдыхе с мужем",
      set: "Приготовьте летнюю одежду, солнечные очки, полотенце и крем или масло. Включите шум волн. Расстелите на полу два полотенца — это «пляж». Супруги воображаемые: они загорают где-то рядом.",
      rule: "Курорт маленький — все друг друга видят. Супруги всегда рядом: только взгляды, «случайные» встречи и тайные минуты.",
      cards: {
        a: [
          { c: "Вы увидели её в первый день на пляже и с тех пор не можете думать ни о чём другом.", g: "До конца недели будьте с ней близки — но первой написать должна она.", l: "Это море красиво только сегодня — для меня." },
          { c: "С женой давно всё остыло. Этот отпуск был последней попыткой… но вы встретили другую.", g: "Уведите её на ночной пляж и будьте с ней близки.", l: "Здесь я снова чувствую себя живым." },
          { c: "Вы знаете её мужа — ваш конкурент по работе. Для вас эта игра вдвойне сладкая.", g: "Когда её муж рядом, подайте ей тайный знак — а потом будьте с ней близки.", l: "На курорте всё по-другому, правда?" }
        ],
        b: [
          { c: "Вы ждали этот отпуск целый год. А муж только лежит и смотрит в телефон.", g: "Уговорите его намазать вам спину кремом — и до конца недели будьте с ним близки.", l: "Солнце такое сильное… не дотянусь до спины." },
          { c: "Вы знали его много лет назад, в студенчестве. Он вас не узнал — или сделал вид.", g: "Пусть он сам вас узнает — и в этот раз ничто вас не остановит.", l: "Мы где-то встречались… в студенчестве?" },
          { c: "Это ваш последний вечер. Завтра самолёт и снова обычная жизнь.", g: "Сделайте последнюю ночь незабываемой — встретьте с ним рассвет.", l: "Завтра всё это станет сном." }
        ]
      },
      st: [
        { t: "Пляж", x: "Горячий песок, волны. Вы на соседних полотенцах — супруги в нескольких шагах. Только взгляды из-под очков.", s: ["b", "Простите, у вас есть крем? Мой закончился."], m: 3,
          evs: [
            { k: "hide", x: "🕶️ {A}, жена сняла очки и смотрит на вас! Быстро смотрите на море!", b: "Смотрю" },
            { k: "ask", x: "🧴 {B}, муж спрашивает: «О чём ты говорила с тем мужчиной?»", o: [["«Попросила крем, и всё»", 0], ["«С каким мужчиной?»", 20], ["«О погоде»", 10]] }
          ] },
        { t: "Крем", x: "Супруги ушли купаться. Есть несколько минут: крем — повод, прикосновение — цель.", s: ["a", "Намазать вам спину? Солнце очень сильное."], m: 4,
          evs: [
            { k: "hide", x: "🌊 Супруги выходят из воды! Быстро на свои полотенца!", b: "Мы на местах!" },
            { k: "hush", x: "👀 Тётушка с соседнего полотенца уставилась на вас… Ни слова!", b: "Молчим" },
            { k: "ask", x: "📸 {A}, жена машет из воды: «Сфотографируй меня!»", o: [["Сразу пойти и сфотографировать", 0], ["«Сейчас, где телефон…»", 10], ["Сделать вид, что не слышите", 25]] }
          ] },
        { t: "Вечернее шоу", x: "Вечернее шоу в отеле. Все в одном зале, громкая музыка. В толпе руки «случайно» соприкасаются.", s: ["b", "Ночью пляж совсем пустой… вы знали?"], m: 3,
          evs: [
            { k: "hide", x: "🎤 Ведущий зовёт вас на сцену — все смотрят на вас! Отойдите друг от друга!", b: "Отошли" },
            { k: "hush", x: "💃 {A}, жена танцует в двух шагах от вас! Не шепчитесь!", b: "Молчим" },
            { k: "ask", x: "🍹 {B}, муж спрашивает: «Чего ты так раскраснелась?»", o: [["«Коктейль крепкий»", 0], ["«Здесь очень жарко»", 5], ["«Я не покраснела!»", 25]] }
          ] },
        { t: "Ночной пляж", x: "Полночь. Супруги уснули. Вы на пустом пляже — луна, волны и вы двое. Пора добиться своей цели.", s: ["a", "Вы пришли… я думал, не придёте."], m: 6,
          evs: [
            { k: "hide", x: "🔦 Охранник с фонарём обходит пляж! Прячьтесь за шезлонг!", b: "Спрятались!" },
            { k: "ask", x: "📱 {B}, муж проснулся и пишет: «Ты где?»", o: [["«Не спится, я на балконе»", 0], ["«Сижу, смотрю на море»", 10], ["Не отвечать", 30]] },
            { k: "hush", x: "👫 Совсем рядом проходит парочка! Замрите!", b: "Замерли" },
            { k: "hide", x: "💡 {A}, в окне вашего номера зажёгся свет — жена проснулась! Расходитесь!", b: "Разошлись!" }
          ] },
        { t: "Завтрак", x: "Утро. Две семьи в одном ресторане, за соседними столами. Будто ничего не было — но взгляды выдают всё.", s: ["b", "(мужу) Как же хорошо я сегодня спала…"], m: 3,
          evs: [
            { k: "ask", x: "🏖️ {A}, жена спрашивает: «Куда ты выходил ночью?»", o: [["«Не спалось, гулял по коридору»", 0], ["«Никуда»", 20], ["«Курил»", 10]] },
            { k: "hide", x: "👋 Супруги решили познакомиться: «Давайте сядем вместе!» Отведите глаза!", b: "Отвели" },
            { k: "ask", x: "🐚 {B}, муж нашёл песок у вас в волосах: «Это что?»", o: [["«Я же вчера купалась»", 0], ["Отшутиться", 10], ["«Не знаю…»", 25]] }
          ] }
      ],
      end: {
        soft: "Этот отпуск остался несколькими взглядами, одним кремом и долгим разговором под луной. Самолёты улетели в разные города — но море хранит тайну.",
        hot: "Луна блестела на волнах, на пляже были только вы. Дальше продолжайте сами — об этой ночи не узнает никто, кроме моря 🌊",
        fail: "🚨 Луч фонаря ударил прямо в лицо. За ним — ваши супруги. Отпуск закончился здесь…"
      }
    }
  },
  {
    id: "oldmsg", e: "💌", art: "lips", hidden: 1, sus: 1,
    uz: {
      t: "Eski yozishmalar", d: "Yillar o'tib, kechasi kutilmagan xabar keldi: «Salom… meni eslaysanmi?» Bir paytlar sevishgansiz. Endi ikkalangiz ham oilalisiz. Lekin yozishma to'xtamayapti…",
      ra: "uylangan erkak — birinchi muhabbatidan xabar oldi", rb: "turmushdagi ayol — yillar o'tib birinchi bo'lib yozgan",
      set: "Telefonlaringizni qo'lingizga oling — bu sahnada ular haqiqiy rekvizit! Avval turli xonalarda o'tirib, bir-biringizga haqiqatan yozishasiz. Keyin «uchrashasiz». Turmush o'rtoqlar xayoliy: ular yonginada televizor ko'ryapti.",
      rule: "Yozishmani hech kim ko'rmasligi kerak. Ekran, bildirishnoma ovozi, kulgi — hammasi sizni fosh qilishi mumkin.",
      cards: {
        a: [
          { c: "Siz uni hech qachon unutmagansiz. Uning xabarini ko'rib, qo'llaringiz titrab ketdi.", g: "Yozishmani uchrashuvga aylantiring — va u bilan yaqinlik qiling.", l: "Men seni har kuni eslaganman." },
          { c: "Siz uning eski rasmlarini hali ham yashirin papkada saqlaysiz.", g: "Yozishmada uni «uchrashaylik» deyishga majburlang — keyin u bilan yaqinlik qiling.", l: "Bilasanmi, men o'sha rasmlarni o'chirmaganman." },
          { c: "Ajralganingizda aybdor siz edingiz. Bugun buni tuzatmoqchisiz.", g: "Undan kechirim so'rang — va bu kecha u bilan yaqinlik qiling.", l: "O'shanda seni qo'yib yuborganim — eng katta xatoim." }
        ],
        b: [
          { c: "Siz birinchi bo'lib yozdingiz va darhol afsuslandingiz… lekin u javob berdi.", g: "U sizni uchrashuvga o'zi chaqirsin — va u bilan yaqinlik qiling.", l: "Yozmasligim kerak edi… lekin yozdim." },
          { c: "Eringiz telefoningizni tez-tez tekshiradi. Har bir xabar — xavf.", g: "Hech narsa topilmasin: yozishmani har safar o'chiring — va u bilan yaqinlik qiling.", l: "Har bir xabaringni o'qib, darhol o'chiraman." },
          { c: "Siz uning birinchi o'pichini hali ham eslaysiz — o'sha bog'da, yomg'ir ostida.", g: "U o'sha o'pichni eslasin — va bu kecha u bilan yaqinlik qiling.", l: "O'sha yomg'irni eslaysanmi?" }
        ]
      },
      st: [
        { t: "Kutilmagan xabar", x: "Ikkalangiz turli xonalarga o'ting. {B} telefonidan {A}ga haqiqatan yozadi: «Salom… meni eslaysanmi?» Yozishing — lekin turmush o'rtog'ingiz shu yerda!", s: ["b", "Salom… meni eslaysanmi?"], m: 3,
          evs: [
            { k: "hide", x: "🛋️ {B}, eringiz yoningizga o'tirib, ekraningizga qarayapti! Chatdan chiqing!", b: "Chiqdim" },
            { k: "ask", x: "🔔 {A}, bildirishnoma ovozi! Xotiningiz so'radi: «Kim yozyapti bu mahalda?»", o: [["«Ish guruhi, ertangi majlis»", 0], ["«Reklama»", 10], ["«Hech kim»", 25]] }
          ] },
        { t: "Ovozli xabar", x: "Yozish yetmay qoldi — ovozli xabar yuborasiz. Lekin uyda hammasi eshitiladi… Shivirlab yozib, shivirlab tinglang.", s: ["a", "(ovozli xabarda, shivirlab) Ovozingni eshitgim keldi…"], m: 3,
          evs: [
            { k: "hush", x: "🎧 {A}, xotiningiz qo'shni xonadan: «Kim bilan gaplashyapsan?» Jim!", b: "Jim bo'ldim" },
            { k: "ask", x: "📱 {B}, ovozli xabar baland ovozda o'ynab ketdi! Eringiz: «Bu kimning ovozi?»", o: [["«Blogerning videosi»", 0], ["«Dugonamning eri»", 15], ["Telefonni yashirish", 25]] },
            { k: "hide", x: "🚪 Eshik ochilyapti! Telefonni yuzini pastga qo'ying!", b: "Qo'ydik" }
          ] },
        { t: "Uchrashuv", x: "«Bir marta ko'rishaylik, xolos.» Eski kafe — yillar oldin uchrashgan joyingiz. Endi bir stolda, yuzma-yuz. Telefonlar stol ustida.", s: ["a", "Sen hech o'zgarmabsan…"], m: 4,
          evs: [
            { k: "hide", x: "👩 Kafega {A}ning xotinining dugonasi kirdi! Menyu ortiga yashiring!", b: "Yashirindik" },
            { k: "ask", x: "📞 {B}, eringiz qo'ng'iroq qilyapti: «Qayerdasan?»", o: [["«Dorixonadaman, navbat katta»", 0], ["«Dugonam bilan kafedaman»", 15], ["Qo'ng'iroqni rad etish", 30]] },
            { k: "hush", x: "🤫 Qo'shni stolda kimdir sizlarga quloq solyapti! Pichirlang!", b: "Pichirlayapmiz" }
          ] },
        { t: "Xotiralar", x: "Kafedan chiqib, uning mashinasiga o'tirdingiz. Eski qo'shiq yangradi — o'sha qo'shiq. Xotiralar, nigohlar… Maqsadingizga erishish vaqti.", s: ["b", "Bu qo'shiqni eslaysanmi? Biz shunga raqs tushgandik…"], m: 6,
          evs: [
            { k: "hush", x: "📳 Ikkala telefon ham bir vaqtda titray boshladi… Qimirlamang!", b: "Qimirlamadik" },
            { k: "hide", x: "🚓 Yonginada politsiya mashinasi to'xtadi! Pastga engashing!", b: "Engashdik" },
            { k: "ask", x: "📱 {A}, xotiningiz yozdi: «Qachon kelasan? Ovqat sovidi»", o: [["«Tirbandlikdaman, 20 daqiqa»", 0], ["«Ishdan chiqolmayapman»", 10], ["Javob bermaslik", 30]] },
            { k: "hide", x: "🔦 Kimdir mashina oynasini fonar bilan yoritdi! Yashiring!", b: "Yashirindik!" }
          ] },
        { t: "O'chirish", x: "Uyga qaytish vaqti. Yozishmalarni o'chirish, hidni yo'qotish, yuzni tinchlantirish. Oxirgi xabar…", s: ["a", "(oxirgi xabar) Bu oxirgisi… yoki yo'q?"], m: 3,
          evs: [
            { k: "ask", x: "🌸 {B}, eringiz: «Senda qandaydir begona atir hidi bor…»", o: [["«Do'konda sinab ko'rdim»", 0], ["«Dugonamniki»", 10], ["«Senga shunday tuyulyapti»", 25]] },
            { k: "hide", x: "📲 {A}, xotiningiz telefoningizni oldi: «Parolni ayt-chi»! Tezda chatni o'chiring!", b: "O'chirdim" },
            { k: "ask", x: "💌 {A}, yangi xabar keldi — xotiningiz yonida: «Kimdan?»", o: [["«Bankdan SMS»", 0], ["«Onamdan»", 5], ["«Hech kimdan»", 25]] }
          ] }
      ],
      end: {
        soft: "Bu kecha faqat xotiralar, eski qo'shiq va uzun suhbat bilan tugadi. Yozishmalar o'chirildi — lekin yurakdagisini o'chirib bo'lmaydi…",
        hot: "Telefonlar o'chirildi, eski qo'shiq qayta-qayta yangradi. Yillar oldin tugamagan narsa bugun davom etdi… Qolganini o'zingiz davom ettirasiz.",
        fail: "🚨 Telefon ekrani yonib turibdi — uni ushlab turgan {B}ning eri: «Bu yozishmalar nima?!» Yillar sirini bitta xabar fosh qildi…"
      }
    },
    ru: {
      t: "Старая переписка", d: "Спустя годы, поздно ночью приходит неожиданное сообщение: «Привет… помнишь меня?» Когда-то вы любили друг друга. Теперь вы оба в браке. Но переписка не прекращается…",
      ra: "женатый мужчина — получил сообщение от первой любви", rb: "замужняя женщина — спустя годы написала первой",
      set: "Возьмите телефоны — в этой сцене это настоящий реквизит! Сначала сядьте в разных комнатах и по-настоящему переписывайтесь. Потом «встретитесь». Супруги воображаемые: они рядом смотрят телевизор.",
      rule: "Переписку никто не должен увидеть. Экран, звук уведомления, смешок — всё может вас выдать.",
      cards: {
        a: [
          { c: "Вы так её и не забыли. Увидев её сообщение, вы почувствовали, как дрожат руки.", g: "Превратите переписку в свидание — и будьте с ней близки.", l: "Я вспоминал тебя каждый день." },
          { c: "Вы до сих пор храните её старые фото в скрытой папке.", g: "Добейтесь, чтобы она сама написала «давай встретимся» — а потом будьте с ней близки.", l: "Знаешь, я так и не удалил те фото." },
          { c: "Когда вы расстались, виноваты были вы. Сегодня вы хотите это исправить.", g: "Попросите у неё прощения — и будьте с ней близки этой ночью.", l: "Отпустить тебя тогда — моя самая большая ошибка." }
        ],
        b: [
          { c: "Вы написали первой и сразу пожалели… но он ответил.", g: "Пусть он сам позовёт вас на встречу — и будьте с ним близки.", l: "Мне не стоило писать… но я написала." },
          { c: "Муж часто проверяет ваш телефон. Каждое сообщение — риск.", g: "Чтобы ничего не нашли, каждый раз удаляйте переписку — и будьте с ним близки.", l: "Я читаю каждое твоё сообщение и сразу удаляю." },
          { c: "Вы до сих пор помните его первый поцелуй — в том парке, под дождём.", g: "Пусть он вспомнит тот поцелуй — и будьте с ним близки этой ночью.", l: "Помнишь тот дождь?" }
        ]
      },
      st: [
        { t: "Неожиданное сообщение", x: "Разойдитесь по разным комнатам. {B} по-настоящему пишет партнёру с телефона: «Привет… помнишь меня?» Переписывайтесь — но супруг рядом!", s: ["b", "Привет… помнишь меня?"], m: 3,
          evs: [
            { k: "hide", x: "🛋️ {B}, муж сел рядом и смотрит в ваш экран! Выйдите из чата!", b: "Вышла" },
            { k: "ask", x: "🔔 {A}, звук уведомления! Жена спрашивает: «Кто это пишет так поздно?»", o: [["«Рабочий чат, завтра совещание»", 0], ["«Реклама»", 10], ["«Никто»", 25]] }
          ] },
        { t: "Голосовое", x: "Переписки уже мало — вы отправляете голосовое. Но дома всё слышно… Записывайте шёпотом и слушайте тихо.", s: ["a", "(в голосовом, шёпотом) Захотелось услышать твой голос…"], m: 3,
          evs: [
            { k: "hush", x: "🎧 {A}, жена из соседней комнаты: «С кем ты разговариваешь?» Тихо!", b: "Затих" },
            { k: "ask", x: "📱 {B}, голосовое заиграло на всю громкость! Муж: «Чей это голос?»", o: [["«Видео блогера»", 0], ["«Муж подруги»", 15], ["Спрятать телефон", 25]] },
            { k: "hide", x: "🚪 Дверь открывается! Положите телефон экраном вниз!", b: "Положили" }
          ] },
        { t: "Встреча", x: "«Увидимся всего один раз.» Старое кафе — то самое, где вы встречались годы назад. Теперь за одним столом, лицом к лицу. Телефоны на столе.", s: ["a", "Ты совсем не изменилась…"], m: 4,
          evs: [
            { k: "hide", x: "👩 {A}, в кафе зашла подруга вашей жены! Спрячьтесь за меню!", b: "Спрятались" },
            { k: "ask", x: "📞 {B}, звонит муж: «Ты где?»", o: [["«В аптеке, большая очередь»", 0], ["«С подругой в кафе»", 15], ["Сбросить звонок", 30]] },
            { k: "hush", x: "🤫 За соседним столом кто-то прислушивается! Шёпотом!", b: "Шепчем" }
          ] },
        { t: "Воспоминания", x: "Из кафе вы пересели в его машину. Заиграла старая песня — та самая. Воспоминания, взгляды… Пора добиться своей цели.", s: ["b", "Помнишь эту песню? Мы под неё танцевали…"], m: 6,
          evs: [
            { k: "hush", x: "📳 Оба телефона завибрировали одновременно… Не двигайтесь!", b: "Не двигались" },
            { k: "hide", x: "🚓 Рядом остановилась полицейская машина! Пригнитесь!", b: "Пригнулись" },
            { k: "ask", x: "📱 {A}, жена пишет: «Когда придёшь? Ужин остыл»", o: [["«Стою в пробке, 20 минут»", 0], ["«Не могу уйти с работы»", 10], ["Не отвечать", 30]] },
            { k: "hide", x: "🔦 Кто-то светит фонариком в окно машины! Прячьтесь!", b: "Спрятались!" }
          ] },
        { t: "Удалить всё", x: "Пора домой. Удалить переписку, избавиться от запаха, успокоить лицо. Последнее сообщение…", s: ["a", "(последнее сообщение) Это последнее… или нет?"], m: 3,
          evs: [
            { k: "ask", x: "🌸 {B}, муж: «От тебя пахнет чужими духами…»", o: [["«Пробовала в магазине»", 0], ["«Это подругины»", 10], ["«Тебе кажется»", 25]] },
            { k: "hide", x: "📲 {A}, жена взяла ваш телефон: «Скажи-ка пароль»! Быстро удалите чат!", b: "Удалил" },
            { k: "ask", x: "💌 {A}, пришло новое сообщение — жена рядом: «От кого?»", o: [["«СМС из банка»", 0], ["«От мамы»", 5], ["«Ни от кого»", 25]] }
          ] }
      ],
      end: {
        soft: "Эта ночь закончилась воспоминаниями, старой песней и долгим разговором. Переписка удалена — но то, что в сердце, не удалить…",
        hot: "Телефоны выключены, старая песня звучит снова и снова. То, что не закончилось годы назад, продолжилось сегодня… Дальше продолжайте сами.",
        fail: "🚨 Экран телефона горит — его держит её муж: «Что это за переписка?!» Одно сообщение раскрыло тайну многих лет…"
      }
    }
  }
];

// Ro'yxatdagi barcha sahnalar (tayyorlari — SCENES ichida, qolganlari tez orada)
window.SCENE_LIST = {
  main: [["strangers", "☕", "Notanishlar", "Незнакомцы"], ["firstdate", "💐", "Birinchi uchrashuv — qaytadan", "Первое свидание — заново"], ["doctor", "🩺", "Doktor qabuli", "Приём у доктора"], ["hotel", "🏨", "Mehmonxona", "Отель"],
    ["forbidden", "🌹", "Taqiqlangan sevgi", "Запретная любовь"], ["exes", "💔", "Sobiq sevishganlar", "Бывшие"], ["office", "💼", "Kechki ofis", "Вечерний офис"], ["sultan", "👑", "Sulton va kanizak", "Султан и наложница"]],
  hidden: [["affair", "🤫", "Yashirin uchrashuv", "Тайное свидание"], ["newmeet", "💬", "Yangi tanish", "Новое знакомство"], ["wedding", "💍", "To'ydagi sir", "Тайна на свадьбе"],
    ["guest", "🏠", "Uyga kelgan mehmon", "Гость в доме"], ["resort", "🏖️", "Dam olish maskani", "На отдыхе"], ["oldmsg", "💌", "Eski yozishmalar", "Старая переписка"]]
};

// Jazolar (qo'lga tushganda yoki sahna o'xshamaganda) — yengil va yoqimli
window.PENALTY = [
  ["Jazo: bir-biringizga 5 daqiqadan massaj qiling.", "Наказание: сделайте друг другу массаж по 5 минут."],
  ["Jazo: ko'zlarga qarab, bir-biringizga uchtadan iltifot ayting.", "Наказание: глядя в глаза, скажите друг другу по три комплимента."],
  ["Jazo: ertaga shu sahnani qayta o'ynaysiz — lekin qiyinroq darajada 😈", "Наказание: завтра играете эту сцену снова — но на уровень сложнее 😈"],
  ["Jazo: ertangi nonushtani ikkalangiz birga tayyorlaysiz.", "Наказание: завтрашний завтрак готовите вместе."]
];
