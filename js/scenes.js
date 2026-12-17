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
