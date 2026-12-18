// Ikkimiz — oddiy sahnalar (2-qism): Sobiq sevishganlar, Kechki ofis, Sulton va kanizak.
window.SCENES.push(
  {
    id: "exes", e: "💔", art: "lips",
    uz: {
      t: "Sobiq sevishganlar", d: "Yillar oldin ajrashib ketgan ikki sevishgan. Bugun — kutilmagan uchrashuv: yomg'irli kech, kichik kitob do'koni. Ikkalangiz ham hozir yolg'izsiz. Eski yaralar… va eski olov.",
      ra: "yillar oldin ketib qolgan yigit — endi boshqa shaharda yashaydi", rb: "uni kutib-kutib, oxiri unutishga qaror qilgan qiz",
      set: "Bir burchakni «kitob do'koni»ga aylantiring: javon yoki stolda bir necha kitob, xira chiroq, sekin musiqa. {A}: ho'l palto yoki kurtka. {B}: qo'lida kitob. Uchrashuv tasodifiy — ikkovingiz ham bir kitobga qo'l uzatasiz.",
      rule: "O'tmishdagi ayriliqni o'ylab toping — lekin hech kim to'liq aybdor emas. Rost gapirish qiyin, yolg'on gapirish undan ham qiyin.",
      cards: {
        a: [
          { c: "Siz o'shanda ishga, boshqa shaharga ketib qolgansiz va qaytishga va'da bergansiz. Qaytmadingiz.", g: "Nega qaytmaganingizni tushuntiring va undan kechirim oling — keyingi uchrashuvga rozilik bilan.", gs: "Nega qaytmaganingizni tushuntiring va undan kechirim oling.", l: "Men qaytgandim. Faqat sen allaqachon boshqa ko'chada yashar eding." },
          { c: "Siz hali ham uning eski xatini hamyoningizda olib yurasiz.", g: "Xatni unga ko'rsating — va u sizni o'zi o'psin.", gs: "Xatni unga ko'rsating va uning ko'zlarida yosh ko'ring.", l: "Ba'zi narsalarni tashlab bo'lmaydi." },
          { c: "Siz bu shaharga faqat ikki kunga keldingiz — va uni izlab keldingiz, garchi buni tan olmasangiz ham.", g: "Ikki kun ichida yana ko'rishishga uni ko'ndiring — ertaga, sizning mehmonxonangizda.", gs: "Ertaga yana ko'rishishga uni ko'ndiring.", l: "Tasodifni ham ba'zan o'zing yaratasan." }
        ],
        b: [
          { c: "Siz uni uch yil kutgansiz. Keyin hamma xatlarini yoqib yuborgansiz — bittasidan tashqari.", g: "Unga achchiq haqiqatni ayting — keyin esa birinchi bo'lib uni quchoqlang.", gs: "Unga achchiq haqiqatni ayting — va baribir jilmaying.", l: "Men seni kutdim. Keyin kutmaslikni o'rgandim." },
          { c: "Siz o'shanda ketishiga o'zingiz sabab bo'lgansiz — bir so'z bilan. Buni hech kimga aytmagansiz.", g: "O'sha so'zni bugun qaytarib oling — va uni yana o'zingizga bog'lang: keyingi uchrashuv sanasi siz aytgandek bo'lsin.", gs: "O'sha so'zni bugun qaytarib oling.", l: "O'shanda aytgan gapim… men uni aytmoqchi emasdim." },
          { c: "Do'stlaringiz uni «yaramas» deyishadi. Lekin yuragingiz boshqacha deydi.", g: "Uning hali ham sizni sevishini tan oldiring — so'z bilan emas, o'pich bilan.", gs: "Uning hali ham sizni sevishini so'z bilan tan oldiring.", l: "Ko'zlaring hali ham o'sha-o'sha." }
        ]
      },
      st: [
        { t: "Tasodif", x: "Ikkovingiz bir kitobga qo'l uzatdingiz — va bir-biringizni tanidingiz. Bir lahza hech kim gapira olmaydi.", s: ["a", "…Sen? Shu shaharda hali ham yashaysanmi?"], m: 2 },
        { t: "Eski yaralar", x: "Kafeda yoki do'kon burchagida o'tiring. Yillar haqida gapiring: kim qayerda, kim bilan, nega yolg'iz. Har bir javob — yarim haqiqat.", s: ["b", "Yaxshi ko'rinasan. Baxtlimisan?"], m: 4,
          ch: { q: "{B} to'satdan so'radi: «Nega o'shanda hatto xayrlashmading?» {A} nima deydi?", o: [["«Chunki xayrlashsam, keta olmasdim»", "Uning ko'zlari namlandi — lekin nigohi yumshadi."], ["«Men xat yozgandim. Olmadingmi?»", "U qotib qoldi — bu sir uni butunlay larzaga soldi."], ["«Kechir. Aqlsiz edim»", "U uzoq jim qoldi va oxiri sekin bosh irg'adi."]] } },
        { t: "Xotiralar", x: "Navbat bilan eng yaxshi bitta xotirani ayting: birinchi o'pich, birinchi janjal, eng bema'ni sovg'a… Kulgi va sukunat almashinadi.", s: ["a", "Esingdami, o'sha kuni yomg'irda…"], m: 5 },
        { t: "Yaqinlik", x: "Masofa qisqaradi. Eski odatlar o'z-o'zidan qaytadi: qo'lni ushlash usuli, sochni to'g'rilash… Lekin bir qadam qolganda — to'xtaysizmi?", s: ["b", "Biz buni yana qilmasligimiz kerak…"], m: 4 },
        { t: "Do'kon yopilmoqda", x: "Sotuvchi chiroqlarni o'chiryapti. Tashqarida yomg'ir. Bu kecha nima bilan tugaydi — va keyingi uchrashuv bo'ladimi?", s: ["a", "Ertaga ham shu yerda bo'lasanmi?"], m: 3 }
      ],
      tw: [
        { x: "Do'konda o'sha yillardagi «sizning qo'shig'ingiz» yangray boshladi. Bir-biringizga qaramaslikka harakat qiling." },
        { x: "Javondan tushgan kitob ichidan eski rasm chiqdi — xuddi ikkovingizning yoshligingizdagidek." },
        { x: "Sotuvchi kulib: «Siz er-xotinmisiz?» deb so'radi. Ikkalangiz bir vaqtda javob bering." },
        { to: "a", x: "Unga hech qachon aytmagan gapingizni ayting: «Men sendan keyin hech kimni sevmadim»." },
        { to: "b", x: "Hozir unga qo'lingizdagi uzukni ko'rsating — lekin bu uzuk aslida uning o'zi sovg'a qilgan uzuk ekanini ayting." }
      ],
      end: {
        soft: "Yomg'ir ostida bir soyabonda xayrlashdingiz. Qo'llar uzoq ajralmadi. «Ertaga, soat oltida, shu yerda.» Eski hikoya tugamadi — davomi keyingi uchrashuvda… 💔➡️❤️",
        hot: "Do'kon eshigi yopildi, yomg'ir esa kuchaydi. Yillar orasidagi masofa bir o'pichda yo'qoldi. Hikoya shu yerda to'xtaydi — davomi keyingi uchrashuvda. Rollar tugadi, kecha esa — sizniki 🔥",
        fail: "Eski yaralar bugun ochilmadi — gaplar sovuq, nigohlar uzoq qoldi. Har kim o'z yo'liga ketdi… Lekin shahar kichik, ertaga yana uchrashib qolishingiz mumkin."
      }
    },
    ru: {
      t: "Бывшие", d: "Двое влюблённых расстались много лет назад. Сегодня — неожиданная встреча: дождливый вечер, маленький книжный магазин. Оба сейчас одиноки. Старые раны… и старый огонь.",
      ra: "парень, уехавший много лет назад, — теперь живёт в другом городе", rb: "девушка, которая долго ждала, а потом решила забыть",
      set: "Превратите угол в «книжный магазин»: несколько книг на полке или столе, приглушённый свет, медленная музыка. У него — мокрое пальто или куртка, у неё — книга в руках. Встреча случайна — вы оба тянетесь к одной книге.",
      rule: "Придумайте прошлое расставание — но никто не виноват полностью. Говорить правду трудно, лгать — ещё труднее.",
      cards: {
        a: [
          { c: "Тогда вы уехали работать в другой город и обещали вернуться. Не вернулись.", g: "Объясните, почему не вернулись, и получите прощение — вместе с согласием на следующую встречу.", gs: "Объясните, почему не вернулись, и получите прощение.", l: "Я возвращался. Только ты уже жила на другой улице." },
          { c: "Вы до сих пор носите в кошельке её старое письмо.", g: "Покажите ей письмо — и пусть она сама вас поцелует.", gs: "Покажите ей письмо и увидьте слёзы в её глазах.", l: "Некоторые вещи невозможно выбросить." },
          { c: "Вы приехали в этот город всего на два дня — и приехали искать её, хоть и не признаётесь.", g: "Уговорите её встретиться снова за эти два дня — завтра, в вашей гостинице.", gs: "Уговорите её встретиться снова завтра.", l: "Иногда случай создаёшь сам." }
        ],
        b: [
          { c: "Вы ждали его три года. Потом сожгли все его письма — кроме одного.", g: "Скажите ему горькую правду — а потом первой его обнимите.", gs: "Скажите ему горькую правду — и всё равно улыбнитесь.", l: "Я тебя ждала. Потом научилась не ждать." },
          { c: "Тогда он уехал из-за вас — из-за одного слова. Вы никому этого не говорили.", g: "Заберите сегодня то слово назад — и снова привяжите его к себе: дату следующей встречи назначите вы.", gs: "Заберите сегодня то слово назад.", l: "То, что я тогда сказала… я не хотела этого говорить." },
          { c: "Друзья называют его «негодяем». Но сердце говорит иное.", g: "Заставьте его признать, что он всё ещё вас любит, — не словами, а поцелуем.", gs: "Заставьте его признать словами, что он всё ещё вас любит.", l: "Глаза у тебя всё те же." }
        ]
      },
      st: [
        { t: "Случайность", x: "Вы оба потянулись к одной книге — и узнали друг друга. На миг никто не может вымолвить ни слова.", s: ["a", "…Ты? Ты всё ещё живёшь в этом городе?"], m: 2 },
        { t: "Старые раны", x: "Сядьте в кафе или в углу магазина. Поговорите о прошедших годах: кто где, с кем, почему один. Каждый ответ — полуправда.", s: ["b", "Хорошо выглядишь. Ты счастлив?"], m: 4,
          ch: { q: "{B} вдруг спросила: «Почему ты тогда даже не попрощался?» Что ответит {A}?", o: [["«Потому что, попрощавшись, я бы не смог уехать»", "Её глаза наполнились слезами — но взгляд смягчился."], ["«Я писал письмо. Ты не получила?»", "Она застыла — эта тайна потрясла её."], ["«Прости. Я был глупцом»", "Она долго молчала и наконец медленно кивнула."]] } },
        { t: "Воспоминания", x: "По очереди расскажите одно лучшее воспоминание: первый поцелуй, первая ссора, самый нелепый подарок… Смех сменяется тишиной.", s: ["a", "Помнишь, в тот день под дождём…"], m: 5 },
        { t: "Близость", x: "Расстояние сокращается. Старые привычки возвращаются сами: как он берёт за руку, как она поправляет волосы… Но когда остаётся один шаг — остановитесь?", s: ["b", "Нам не стоит снова это делать…"], m: 4 },
        { t: "Магазин закрывается", x: "Продавец гасит свет. На улице дождь. Чем закончится этот вечер — и будет ли следующая встреча?", s: ["a", "Завтра ты тоже будешь здесь?"], m: 3 }
      ],
      tw: [
        { x: "В магазине заиграла «ваша песня» из тех лет. Постарайтесь не смотреть друг на друга." },
        { x: "Из упавшей с полки книги выпала старая фотография — совсем как вы в юности." },
        { x: "Продавец с улыбкой спросил: «Вы муж и жена?» Ответьте одновременно." },
        { to: "a", x: "Скажите ей то, что никогда не говорили: «После тебя я никого не любил»." },
        { to: "b", x: "Покажите ему кольцо на руке — и признайтесь, что это кольцо подарил когда-то он сам." }
      ],
      end: {
        soft: "Вы прощались под одним зонтом. Руки долго не расставались. «Завтра, в шесть, здесь же». Старая история не закончилась — продолжение на следующей встрече… 💔➡️❤️",
        hot: "Дверь магазина закрылась, а дождь усилился. Расстояние в годы исчезло в одном поцелуе. История здесь прерывается — продолжение на следующей встрече. Роли окончены, а ночь — ваша 🔥",
        fail: "Старые раны сегодня не открылись — слова холодные, взгляды далёкие. Каждый ушёл своей дорогой… Но город маленький, завтра вы снова можете встретиться."
      }
    }
  },
  {
    id: "office", e: "💼", art: "act", sus: 1,
    uz: {
      t: "Kechki ofis", d: "Ish kuni allaqachon tugagan. Ofis bo'sh — faqat ikki hamkasb muhim loyihani tugatish uchun qoldi. Qorovul qavatlarni aylanyapti, boshliq esa telefonda…",
      ra: "loyiha rahbari — qattiqqo'l va har doim jiddiy", rb: "yangi, dadil hamkasb",
      set: "Stolni «ish stoli»ga aylantiring: noutbuk yoki daftarlar, stol chirog'i, ikki stul. {A}: ko'ylak va galstuk (yoki shunchaki ko'ylak), {B}: rasmiy kiyim. Telefonni ovozi bilan yoningizga qo'ying — u ofisdagi xavflardan ogohlantiradi.",
      rule: "Ofisda ishqiy munosabat qat'iyan taqiqlangan. Agar sizni ko'rib qolishsa — ikkalangiz ham ishdan ketasiz.",
      cards: {
        a: [
          { c: "Siz uch yildan beri hech kimga «yo'q» demagan rahbarsiz. Lekin bu hamkasb sizni har kuni chalg'itadi.", g: "Jiddiyligingizni oxirigacha saqlang — birinchi qadamni u qo'ysin, kecha esa shu ofisda tugasin.", gs: "Jiddiyligingizni oxirigacha saqlang — birinchi qadamni u qo'ysin.", l: "Bu loyiha bugun tugashi kerak. Siz ham, men ham ketmaymiz." },
          { c: "Ertaga sizni boshqa filialga ko'chirishadi. Bugun u bilan oxirgi kechangiz.", g: "Ketishdan oldin unga his-tuyg'ularingizni tan oling — va u bilan yaqinlik qiling.", gs: "Ketishdan oldin unga his-tuyg'ularingizni tan oling.", l: "Ertadan boshlab bu stolda boshqa odam o'tiradi." },
          { c: "Siz uni ataylab bugun qoldirgansiz — loyiha aslida tayyor.", g: "U buni sezmasin — toki o'zi sizni o'pmaguncha. Keyin esa to'xtamang.", gs: "U buni sezmasin — toki o'zi sizni quchoqlamaguncha.", l: "Bu hisobotni yana bir marta tekshirib chiqaylik… boshidan." }
        ],
        b: [
          { c: "Siz bu ishga birinchi kundanoq rahbaringizga yoqib qolgansiz. Bugun buni bilib olishga qaror qildingiz.", g: "Uni jiddiyligidan chiqaring — kecha uning stolida tugasin.", gs: "Uni bir marta bo'lsa ham kuldiring va «sen» deb gapirishga majbur qiling.", l: "Siz har doim shunchalik jiddiymisiz… yoki faqat men bilan?" },
          { c: "Siz uning eski xatini ko'rib qolgansiz: u sizni oshkora maqtagan, lekin buni yashiradi.", g: "Buni unga aytmasdan, uni tan olishga majbur qiling — va keyin uni o'zingizga torting.", gs: "Buni unga aytmasdan, uni tan olishga majbur qiling.", l: "Menimcha, siz menga nimadir aytmayapsiz." },
          { c: "Siz ertaga boshqa kompaniyaga ishga o'tyapsiz — hali hech kim bilmaydi.", g: "Oxirgi ish kuningizni unutilmas qiling: u bilan yaqinlik qiling.", gs: "Oxirgi ish kuningizni unutilmas qiling: uni o'ping.", l: "Ertaga hammasi o'zgaradi. Bugun esa… men erkinman." }
        ]
      },
      st: [
        { t: "Ish vaqti tugadi", x: "Hamma ketdi. {A} stolda hujjatlarga ko'milgan. {B} ikki piyola choy olib keldi va yoniga o'tirdi. Rasmiy gaplar — lekin piyola tutqichida barmoqlar tegishib ketadi.", s: ["b", "Hamma ketdi. Faqat biz qoldik."], m: 2,
          evs: [
            { k: "hide", x: "🧹 Farrosh ayol ichkariga kirdi! Darrov masofani oshiring va ishga «sho'ng'ing»!", b: "Ishlayapmiz" }
          ] },
        { t: "Loyiha", x: "Hisobot ustida «ishlaysiz». Bir-biringizga yaqin egilasiz, ekranga birga qaraysiz. Gaplar asta-sekin ishdan uzoqlashadi.", s: ["a", "Bu yerda xato bor… yaqinroq keling, ko'rsataman."], m: 4,
          evs: [
            { k: "ask", x: "📞 Boshliq qo'ng'iroq qildi: «Hali ofisdamisiz? Kim bilan?»", o: [["«Yolg'izman, hisobotni tugatyapman»", 0], ["«Hamkasbim bilan, loyiha bo'yicha»", 10], ["«Nega so'rayapsiz?»", 25]] },
            { k: "hush", x: "🚶 Yo'lakda qorovulning qadamlari. Jim — chiroq yonib turibdi, lekin ovoz bo'lmasin!", b: "Jim turdik" }
          ] },
        { t: "Tanaffus", x: "Charchadingiz. Kreslolarda dam olasiz, galstuk bo'shatiladi, tufli yechiladi. Ish haqida emas — o'zingiz haqingizda gapiring.", s: ["b", "Ishdan tashqarida qanday odamsiz?"], m: 4,
          evs: [
            { k: "hide", x: "🔦 Qorovul eshikka fonar tutdi! Ikkalangiz ham stol ortiga!", b: "Yashirindik" },
            { k: "ask", x: "💬 Ishxona chatida hamkasb yozdi: «Ofisda chiroq yonyapti, kim qoldi?»", o: [["«Men, hisobot tugamadi»", 0], ["Javob bermaslik", 15], ["«Bilmadim, men uydaman»", 25]] }
          ] },
        { t: "Chegarani buzish", x: "Hisobot unutildi. Masofa yo'qoldi. Ofis qoidalari — eshik ortida.", s: ["a", "Biz buni qilmasligimiz kerak…"], m: 5,
          evs: [
            { k: "hush", x: "🛗 Lift shu qavatda to'xtadi! Ovozsiz — kim chiqarkan?", b: "Ovozsizmiz" },
            { k: "ask", x: "📱 Boshliq yozdi: «Ertalab 8 da hisobot stolimda bo'lsin. Kamera yozuvlarini ham ko'raman»", o: [["Kamera burchagidan uzoqlashish", 0], ["«Albatta, bo'ladi»", 10], ["E'tibor bermaslik", 30]] }
          ] },
        { t: "Izlarni yo'qotish", x: "Tun yarmi. Ofisni xuddi hech narsa bo'lmagandek qoldirib ketish kerak: hujjatlar joyida, kreslolar o'rnida, galstuk bo'ynida.", s: ["b", "Ertaga bir-birimizga qanday qaraymiz?"], m: 3,
          evs: [
            { k: "ask", x: "🧾 Qorovul pastda to'xtatdi: «Nega ikkovingiz birga chiqyapsiz?»", o: [["«Loyiha tugadi, taksi kutyapmiz»", 0], ["«Tasodifan»", 15], ["Indamay o'tib ketish", 30]] }
          ] }
      ],
      end: {
        soft: "Ofisdan alohida-alohida chiqdingiz. Pastda, taksi kutayotganda, u sekin qo'lingizni siqdi. «Ertaga ishda ko'rishamiz… va undan keyin ham.»",
        hot: "Jalyuzilar yopildi, ofis chirog'i o'chdi — faqat stol chirog'i qoldi. Hisobot ertaga ham tugashi mumkin. Qolganini o'zingiz davom ettirasiz.",
        fail: "🚨 Eshik ochildi — ostonada boshliq: «Bu nima?!» Ofisdagi sir fosh bo'ldi…"
      }
    },
    ru: {
      t: "Вечерний офис", d: "Рабочий день давно закончился. Офис пуст — остались только двое коллег, чтобы закончить важный проект. Охранник обходит этажи, а начальник на телефоне…",
      ra: "руководитель проекта — строгий и всегда серьёзный", rb: "новая, смелая коллега",
      set: "Превратите стол в «рабочий»: ноутбук или тетради, настольная лампа, два стула. У руководителя — рубашка с галстуком (или просто рубашка), у коллеги — деловая одежда. Положите телефон рядом со звуком — он предупредит об опасностях в офисе.",
      rule: "Служебные романы строго запрещены. Если вас застанут — уволят обоих.",
      cards: {
        a: [
          { c: "Вы руководитель, который три года никому не говорил «нет». Но эта коллега отвлекает вас каждый день.", g: "Сохраняйте серьёзность до конца — пусть первый шаг сделает она, а вечер закончится в этом офисе.", gs: "Сохраняйте серьёзность до конца — пусть первый шаг сделает она.", l: "Этот проект должен быть закончен сегодня. Ни вы, ни я не уйдём." },
          { c: "Завтра вас переводят в другой филиал. Сегодня — последний вечер с ней.", g: "Перед уходом признайтесь ей в чувствах — и будьте с ней.", gs: "Перед уходом признайтесь ей в чувствах.", l: "С завтрашнего дня за этим столом будет сидеть другой человек." },
          { c: "Вы нарочно оставили её сегодня — проект на самом деле готов.", g: "Пусть она этого не заметит — пока сама вас не поцелует. А потом не останавливайтесь.", gs: "Пусть она этого не заметит — пока сама вас не обнимет.", l: "Давайте ещё раз проверим этот отчёт… с самого начала." }
        ],
        b: [
          { c: "Вы понравились руководителю с первого дня. Сегодня решили в этом убедиться.", g: "Выведите его из серьёзности — пусть вечер закончится на его столе.", gs: "Хоть раз рассмешите его и заставьте перейти на «ты».", l: "Вы всегда такой серьёзный… или только со мной?" },
          { c: "Вы случайно увидели его старое письмо: он открыто хвалил вас, но скрывает это.", g: "Не говоря об этом, заставьте его признаться — а потом притяните его к себе.", gs: "Не говоря об этом, заставьте его признаться.", l: "По-моему, вы мне чего-то не договариваете." },
          { c: "Завтра вы переходите в другую компанию — пока никто не знает.", g: "Сделайте последний рабочий день незабываемым: будьте с ним.", gs: "Сделайте последний рабочий день незабываемым: поцелуйте его.", l: "Завтра всё изменится. А сегодня… я свободна." }
        ]
      },
      st: [
        { t: "Рабочий день окончен", x: "Все ушли. {A} утонул в документах. {B} принесла две чашки чая и села рядом. Официальные слова — но пальцы соприкасаются на ручке чашки.", s: ["b", "Все ушли. Остались только мы."], m: 2,
          evs: [
            { k: "hide", x: "🧹 Вошла уборщица! Быстро отодвиньтесь и «погрузитесь» в работу!", b: "Работаем" }
          ] },
        { t: "Проект", x: "Вы «работаете» над отчётом. Наклоняетесь друг к другу, вместе смотрите в экран. Разговор постепенно уходит от работы.", s: ["a", "Здесь ошибка… подойдите ближе, покажу."], m: 4,
          evs: [
            { k: "ask", x: "📞 Звонит начальник: «Ещё в офисе? С кем?»", o: [["«Один, заканчиваю отчёт»", 0], ["«С коллегой, по проекту»", 10], ["«А почему вы спрашиваете?»", 25]] },
            { k: "hush", x: "🚶 В коридоре шаги охранника. Тихо — свет горит, но ни звука!", b: "Молчим" }
          ] },
        { t: "Перерыв", x: "Вы устали. Отдыхаете в креслах, галстук ослаблен, туфли сняты. Говорите не о работе — о себе.", s: ["b", "Какой вы человек вне работы?"], m: 4,
          evs: [
            { k: "hide", x: "🔦 Охранник посветил фонарём в дверь! Оба за стол!", b: "Спрятались" },
            { k: "ask", x: "💬 Коллега пишет в рабочий чат: «В офисе горит свет, кто остался?»", o: [["«Я, отчёт не закончен»", 0], ["Не отвечать", 15], ["«Не знаю, я дома»", 25]] }
          ] },
        { t: "Нарушить границу", x: "Отчёт забыт. Расстояния больше нет. Правила офиса — за дверью.", s: ["a", "Нам не стоит этого делать…"], m: 5,
          evs: [
            { k: "hush", x: "🛗 Лифт остановился на этом этаже! Ни звука — кто выйдет?", b: "Ни звука" },
            { k: "ask", x: "📱 Начальник пишет: «Отчёт к 8 утра мне на стол. Записи камер тоже посмотрю»", o: [["Отойти из поля камеры", 0], ["«Конечно, будет»", 10], ["Не обращать внимания", 30]] }
          ] },
        { t: "Замести следы", x: "Полночь. Офис надо оставить так, будто ничего не было: документы на месте, кресла на местах, галстук на шее.", s: ["b", "Как мы завтра будем смотреть друг на друга?"], m: 3,
          evs: [
            { k: "ask", x: "🧾 Охранник внизу остановил: «Почему вы выходите вдвоём?»", o: [["«Проект закончен, ждём такси»", 0], ["«Случайно»", 15], ["Молча пройти мимо", 30]] }
          ] }
      ],
      end: {
        soft: "Вы вышли из офиса порознь. Внизу, в ожидании такси, он тихо сжал вашу руку. «Увидимся завтра на работе… и после неё тоже».",
        hot: "Жалюзи опущены, свет в офисе погашен — осталась только настольная лампа. Отчёт может подождать до завтра. Дальше продолжайте сами.",
        fail: "🚨 Дверь открылась — на пороге начальник: «Это что такое?!» Офисная тайна раскрыта…"
      }
    }
  },
  {
    id: "sultan", e: "👑", art: "pose",
    uz: {
      t: "Sulton va kanizak", d: "Qadimiy saroy. Sulton hamma narsaga ega — faqat bitta qalbdan tashqari. Yangi kanizak buyruqqa bo'ysunmaydi: uni faqat yutish mumkin.",
      ra: "qudratli, lekin yolg'iz sulton", rb: "saroyga yangi kelgan mag'rur kanizak — o'z tanlovi bor",
      set: "Xonani «saroy»ga aylantiring: yostiqlar, gilam yoki adyol, shamlar, mevalar. {A}: chopon yoki yelkasiga mato, «toj» (o'ylab toping). {B}: ro'mol yoki yupqa parda, bilaguzuk. Sekin sharqona musiqa yoqing.",
      rule: "Sulton buyruq bera olmaydi — faqat so'raydi. Kanizak istagan paytda «yo'q» deya oladi va bu qabul qilinadi.",
      cards: {
        a: [
          { c: "Siz eng qudratli sultonsiz. Hamma sizga bosh egadi — faqat u boshqacha qaraydi.", g: "Uni buyruq bilan emas, so'z bilan yuting — u o'zi sizning yoningizga kelsin va tun shu yerda o'tsin.", gs: "Uni buyruq bilan emas, so'z bilan yuting — u o'zi yoningizga kelib o'tirsin.", l: "Menga hamma narsa beriladi. Sen esa — faqat o'zing xohlasang." },
          { c: "Siz sulton bo'lishdan oldin oddiy askar edingiz. Buni hech kim bilmaydi — u birinchi bo'lib bilsin.", g: "Unga haqiqiy o'zingizni oching — va u bilan tongni kutib oling.", gs: "Unga haqiqiy o'zingizni oching va u sizni quchoqlasin.", l: "Bu tojni yechsam, men ham oddiy odamman." },
          { c: "Siz uni bozorda birinchi ko'rganingizda uning ozodligini sotib olgansiz — lekin buni unga aytmagansiz.", g: "Unga ozod ekanini ayting — va baribir qolishni u o'zi tanlasin: shu kecha.", gs: "Unga ozod ekanini ayting — va u bir kecha qolishni o'zi tanlasin.", l: "Sen bu saroyda asir emassan. Hech qachon bo'lmagansan." }
        ],
        b: [
          { c: "Siz uzoq o'lkadan kelgansiz va hech kimga bosh egmaysiz. Hatto sultonga ham.", g: "Sultonni tiz cho'ktiring — so'z bilan yoki nigoh bilan. Keyin esa uni o'zingiz tanlang.", gs: "Sultonni bir marta bo'lsa ham o'zi sizga xizmat qilishga majbur qiling: masalan, choy quyib bersin.", l: "Toj sizni sulton qiladi. Lekin meni sizniki qilmaydi." },
          { c: "Siz raqsingiz bilan mashhursiz. Bu raqsni hech qaysi sultonga ko'rsatmagansiz.", g: "Unga faqat bir marta raqs tushib bering — va raqs uning quchog'ida tugasin.", gs: "Unga raqs tushib bering — va u sizdan nimani istashini so'z bilan aytsin.", l: "Bu raqsni hech kim ko'rmagan. Siz birinchisiz." },
          { c: "Siz saroyga sultonni sinash uchun yuborilgansiz — lekin uni sevib qoldingiz.", g: "Sirni oching — va u sizni kechirsin. Kechirim to'shakda bo'lsin.", gs: "Sirni oching — va u sizni kechirsin.", l: "Men bu yerga boshqa maqsadda kelgandim…" }
        ]
      },
      st: [
        { t: "Taxt zali", x: "{A} taxtda (yostiqlar ustida) o'tiribdi. {B} kiradi — lekin hammadan farqli, bosh egmaydi. Saroy sukunatga cho'madi.", s: ["a", "Hamma menga ta'zim qiladi. Sen esa nega to'g'ri qarab turibsan?"], m: 2 },
        { t: "Suhbat", x: "Sulton uni yoniga taklif qiladi — buyurmaydi. Kanizak o'tiradimi-yo'qmi, o'zi hal qiladi. Uzoq o'lkalar, saroy sirlari, orzular haqida gapiring.", s: ["b", "Sultonlar ham yolg'izlikni his qiladimi?"], m: 4,
          ch: { q: "{B} kulib dedi: «Menga nima bera olasiz? Oltin bor, saroy bor — bular menga kerak emas.» {A} nima deydi?", o: [["«Ozodlik»", "Uning nigohida birinchi marta qiziqish uchqunladi."], ["«Mening yuragimni. Uni hali hech kimga bermaganman»", "U jim qoldi — sultonning so'zi uni chuqur ta'sirlantirdi."], ["«Sen so'ragan istalgan narsani — faqat so'ra»", "U jilmaydi: «Unda… taxtdan tushing.»"]] } },
        { t: "Ziyofat", x: "Mevalar va sharbat. Bir-biringizni mehmon qiling: uzum doni, bir qultum sharbat. Har bir harakat — sinov.", s: ["a", "Bu uzumni o'z qo'lingdan olsam bo'ladimi?"], m: 4 },
        { t: "Raqs", x: "Musiqa kuchayadi. Kanizak raqs tushadimi — buni o'zi hal qiladi. Sulton faqat kutadi… va taklif qiladi.", s: ["b", "Agar raqs tushsam — siz nima berasiz?"], m: 5 },
        { t: "Tun", x: "Saroy uxlayapti. Shamlar kamaydi. Tun qanday davom etishini faqat kanizak hal qiladi.", s: ["a", "Bu tunni qanday o'tkazishni sen tanla."], m: 3 }
      ],
      tw: [
        { x: "Vazir eshikni taqillatdi: «Hukmdorim, shoshilinch xat!» Sulton uni ketkazishi kerak — kanizakning ko'z oldida." },
        { x: "Shamlarning yarmi o'chdi. Faqat oy nuri qoldi." },
        { x: "Sulton tojini yechib, kanizakning boshiga kiydirdi. Endi bu kecha — u hukmdor." },
        { to: "a", x: "Uning oyog'i oldiga tiz cho'king va qo'lini o'ping — bu kecha sulton u." },
        { to: "b", x: "Uning qulog'iga shivirlang: «Bir shartim bor…» — shartni o'zingiz o'ylab toping." }
      ],
      end: {
        soft: "Tun oy nuri ostida suhbatda o'tdi. Tongda kanizak ketmadi — sultonning yelkasida uxlab qoldi. Saroyda birinchi marta haqiqiy tinchlik.",
        hot: "Kanizak o'zi tanladi — va sultonning qo'lidan tutib, uni shamlar orasiga olib ketdi. Saroyning eng uzun tuni boshlandi. Qolganini o'zingiz davom ettirasiz.",
        fail: "Bugun sulton kanizakning qalbini yuta olmadi — u mag'rur qolib, o'z xonasiga ketdi. Lekin ertaga yana bir kun bor…"
      }
    },
    ru: {
      t: "Султан и наложница", d: "Древний дворец. У султана есть всё — кроме одного сердца. Новая наложница не подчиняется приказам: её можно только завоевать.",
      ra: "могущественный, но одинокий султан", rb: "гордая наложница, недавно попавшая во дворец, — у неё есть свой выбор",
      set: "Превратите комнату во «дворец»: подушки, ковёр или плед, свечи, фрукты. У султана — халат или ткань на плечах, «корона» (придумайте). У наложницы — платок или лёгкая вуаль, браслет. Включите медленную восточную музыку.",
      rule: "Султан не может приказывать — только просить. Наложница в любой момент может сказать «нет», и это принимается.",
      cards: {
        a: [
          { c: "Вы самый могущественный султан. Все склоняют перед вами голову — только она смотрит иначе.", g: "Завоюйте её не приказом, а словом — пусть она сама подойдёт к вам, и ночь пройдёт здесь.", gs: "Завоюйте её не приказом, а словом — пусть она сама сядет рядом.", l: "Мне дают всё. А ты — только если сама захочешь." },
          { c: "До того как стать султаном, вы были простым воином. Никто не знает — пусть она узнает первой.", g: "Откройте ей своё настоящее «я» — и встретьте с ней рассвет.", gs: "Откройте ей своё настоящее «я», и пусть она вас обнимет.", l: "Сниму эту корону — и я обычный человек." },
          { c: "Когда вы впервые увидели её на базаре, вы выкупили её свободу — но не сказали ей.", g: "Скажите ей, что она свободна, — и пусть она сама выберет остаться: на эту ночь.", gs: "Скажите ей, что она свободна, — и пусть она сама выберет остаться на вечер.", l: "Ты не пленница в этом дворце. И никогда не была." }
        ],
        b: [
          { c: "Вы прибыли из далёкой страны и ни перед кем не склоняете головы. Даже перед султаном.", g: "Поставьте султана на колени — словом или взглядом. А потом выберите его сами.", gs: "Хоть раз заставьте султана самому вам услужить: например, налить вам чаю.", l: "Корона делает вас султаном. Но не делает меня вашей." },
          { c: "Вы славитесь своим танцем. Этот танец вы не показывали ни одному султану.", g: "Станцуйте для него один-единственный раз — и пусть танец закончится в его объятиях.", gs: "Станцуйте для него — и пусть он скажет словами, чего от вас хочет.", l: "Этот танец никто не видел. Вы — первый." },
          { c: "Вас прислали во дворец, чтобы испытать султана, — но вы в него влюбились.", g: "Откройте тайну — и пусть он вас простит. Прощение — в постели.", gs: "Откройте тайну — и пусть он вас простит.", l: "Я пришла сюда с другой целью…" }
        ]
      },
      st: [
        { t: "Тронный зал", x: "{A} сидит на троне (на подушках). Входит {B} — но, в отличие от всех, не кланяется. Дворец замирает.", s: ["a", "Все мне кланяются. А ты почему смотришь прямо?"], m: 2 },
        { t: "Беседа", x: "Султан приглашает её сесть рядом — не приказывает. Сядет ли наложница, решает она сама. Говорите о далёких странах, тайнах дворца, мечтах.", s: ["b", "А султаны тоже чувствуют одиночество?"], m: 4,
          ch: { q: "{B} со смехом сказала: «Что вы можете мне дать? Золото, дворец — мне это не нужно». Что ответит {A}?", o: [["«Свободу»", "В её взгляде впервые блеснул интерес."], ["«Своё сердце. Я ещё никому его не отдавал»", "Она замолчала — слова султана глубоко её тронули."], ["«Всё, что попросишь, — только попроси»", "Она улыбнулась: «Тогда… сойдите с трона»."]] } },
        { t: "Пир", x: "Фрукты и шербет. Угощайте друг друга: виноградинка, глоток шербета. Каждое движение — испытание.", s: ["a", "Можно мне взять этот виноград из твоих рук?"], m: 4 },
        { t: "Танец", x: "Музыка становится громче. Будет ли наложница танцевать — решает она сама. Султан только ждёт… и предлагает.", s: ["b", "Если я станцую — что вы дадите?"], m: 5 },
        { t: "Ночь", x: "Дворец спит. Свечей стало меньше. Как продолжится ночь, решает только наложница.", s: ["a", "Как провести эту ночь — выбирай ты."], m: 3 }
      ],
      tw: [
        { x: "Визирь стучит в дверь: «Повелитель, срочное письмо!» Султан должен его отослать — на глазах у наложницы." },
        { x: "Половина свечей погасла. Остался только лунный свет." },
        { x: "Султан снял корону и надел её на наложницу. Этой ночью правит она." },
        { to: "a", x: "Встаньте перед ней на колени и поцелуйте её руку — этой ночью султан она." },
        { to: "b", x: "Шепните ему на ухо: «У меня есть одно условие…» — условие придумайте сами." }
      ],
      end: {
        soft: "Ночь прошла в беседе под лунным светом. Утром наложница не ушла — уснула на плече султана. Впервые во дворце настоящий покой.",
        hot: "Наложница сделала выбор сама — взяла султана за руку и увела его к свечам. Началась самая долгая ночь дворца. Дальше продолжайте сами.",
        fail: "Сегодня султан не смог завоевать сердце наложницы — она осталась гордой и ушла в свои покои. Но завтра будет новый день…"
      }
    }
  }
);
