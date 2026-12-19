// Ikkimiz — sahnalarning 2-qismlari. 1-qism «davomi keyingi uchrashuvda» bilan tugaganda ochiladi.
// Kartalar: qahramon (c) 1-qismdan qoladi, maqsad (g/gs) va jumla (l) yangilanadi — indekslar 1-qism bilan bir xil.
(function () {
  const add = (id, p2) => { const sc = window.SCENES.find(x => x.id === id); if (sc) sc.p2 = p2; };

  add("forbidden", {
    uz: {
      t: "Taqiqlangan sevgi — 2-qism", d: "Bir oy o'tdi. Ikkalangiz yashirincha nikoh o'qitdingiz — faqat bitta guvoh va eski domla biladi. Bugun — birinchi kechangiz, shahar chetidagi bo'sh bog' uyida. Oilalar hali hech narsani bilmaydi…",
      rec: "Tunda, bog'da, ota-onalardan yashirincha uchrashdingiz va bir-biringizga va'da berdingiz. O'sha va'da bajarildi.",
      set: "Xonani «bog' uyi»ga aylantiring: shamlar, yostiqlar, bitta ro'mol — «nikoh ro'moli». Telefonni ovozi bilan yoningizga qo'ying — u qarindoshlardan ogohlantiradi.",
      rule: "Hali hech kim bilmasligi kerak. Ertalab ikkalangiz ham uyingizda bo'lishingiz shart.",
      cards: {
        a: [
          { g: "Unga endi qo'rqmasligini isbotlang — va bu birinchi kechani u bilan to'liq o'tkazing.", gs: "Unga endi qo'rqmasligini isbotlang va tongni quchoqlashib kutib oling.", l: "Endi seni hech kimdan so'ramayman. Sen — meniki." },
          { g: "Yuborolmagan qolgan xatlaringizdan birini bugun unga o'qib bering — va kecha yaqinlikda tugasin.", gs: "Yuborolmagan xatlaringizdan yana birini o'qib bering.", l: "Bu xatni sen bilan birinchi kechamiz uchun yozgandim." },
          { g: "Qochish rejasi kerak bo'lmadi — endi unga yangi uyingiz haqida gapirib bering va kechani u bilan o'tkazing.", gs: "Unga kelajakdagi uyingizni tasvirlab bering.", l: "Bir kun kelib bu uy bizniki bo'ladi. Haqiqatan ham." }
        ],
        b: [
          { g: "Bu kecha birinchi qadamni o'zingiz qo'ying — endi hech nimadan qo'rqmaysiz.", gs: "Bu kecha birinchi o'pichni o'zingiz boshlang.", l: "Endi yashirinishimiz shart emas… hech bo'lmasa shu xonada." },
          { g: "Bir oylik ayriliqdan keyin uni shunday kutib olingki, u buni hech qachon unutmasin — yaqinlik bilan.", gs: "Bir oylik ayriliqdan keyin uni uzoq quchoqlang.", l: "Bir oy kutdim. Har kecha." },
          { g: "Uni ertaga oilangizga haqiqatni aytishga ko'ndiring — va bu kechani u bilan o'tkazing.", gs: "Uni ertaga oilangizga haqiqatni aytishga ko'ndiring.", l: "Ertaga hammaga aytamiz. Bugun esa — faqat biz." }
        ]
      },
      st: [
        { t: "Bog' uyi", x: "{A} shamlar yoqib kutyapti. {B} ro'mol o'rab, atrofga qarab kirib keladi. Bir-biringizni birinchi marta er-xotin sifatida ko'rasiz.", s: ["b", "Hech kim ortimdan kelmadi… shekilli."], m: 2,
          evs: [
            { k: "hide", x: "🚗 Darvoza oldidan mashina o'tdi, chiroqlari derazaga tushdi! Pastroq egiling!", b: "Egildik" }
          ] },
        { t: "Ro'mol", x: "{A} nikoh ro'molini sekin ochadi. Bu bir oy ichida nimalar bo'lganini bir-biringizga shivirlab aytib bering.", s: ["a", "Bu ro'molni ochishni bir oy kutdim."], m: 4,
          evs: [
            { k: "ask", x: "📱 {B}ning telefoniga onasi yozdi: «Dugonangnikida qolasanmi? Uning onasiga qo'ng'iroq qilaymi?»", o: [["«Yo'q, oyi, uxlab qoldilar. Ertalab boraman»", 0], ["«Ha, qo'ng'iroq qilavering»", 30], ["Javob bermaslik", 20]] }
          ] },
        { t: "Birinchi raqs", x: "To'y bo'lmadi — lekin raqs bo'ladi. Sekin musiqa qo'ying va faqat ikkovingiz uchun raqs tushing.", s: ["b", "To'yimizda shunday raqs tushardik… bo'lganida."], m: 4,
          evs: [
            { k: "hush", x: "🐕 Qo'riqchining iti hura boshladi — u bog'ni aylanyapti. Musiqani o'chiring, jim!", b: "Jim bo'ldik" }
          ] },
        { t: "Birinchi kecha", x: "Shamlar kamaydi. Endi hech qanday taqiq yo'q — faqat siz ikkovingiz. Bu kecha qanday o'tishini birga hal qilasiz.", s: ["a", "Endi hech kim bizni ajrata olmaydi."], m: 6,
          evs: [
            { k: "hush", x: "🚪 Kimdir darvozani taqilladi! Qimirlamang, ovoz chiqarmang — o'tib ketsin.", b: "Kutdik" },
            { k: "ask", x: "📱 {A}ning otasi yozdi: «Qayerdasan? Ertaga ertalab gaplashamiz»", o: [["«Do'stimnikidaman, ertalab boraman»", 0], ["«Muhim ish bor»", 10], ["Telefonni o'chirib qo'yish", 25]] }
          ] },
        { t: "Tong", x: "Tong otmoqda. Har kim o'z uyiga qaytishi kerak — lekin endi bu yashirin sevgi emas, yashirin nikoh. Ertaga hammasini aytasizmi?", s: ["b", "Bugun kechqurun yana shu yerda."], m: 3,
          evs: [
            { k: "hide", x: "🐓 Qo'shni bog'da kimdir uyg'ondi! Alohida chiqing — {B} birinchi!", b: "Alohida chiqdik" }
          ] }
      ],
      end: {
        soft: "Birinchi kecha quchoqlashib, shivirlab o'tdi. Tongda alohida-alohida chiqdingiz — qo'lingizdagi uzuklarni yashirib. Hikoya shu yerda yakunlandi: ular nihoyat birga. 🌹",
        hot: "Taqiq ortda qoldi. Shamlar o'chdi, ro'mol yostiqda qoldi — bu ularning birinchi kechasi va endi hech kim ularni ajrata olmaydi. Qolganini o'zingiz davom ettirasiz 🔥",
        fail: "🚨 Darvoza ochildi va ostonada ikkala ota turardi: «Bu nima degani?!» Yashirin nikoh fosh bo'ldi…"
      }
    },
    ru: {
      t: "Запретная любовь — часть 2", d: "Прошёл месяц. Вы тайно совершили никах — знают только один свидетель и старый домулла. Сегодня ваша первая ночь, в пустом садовом домике на окраине. Семьи пока ничего не знают…",
      rec: "Ночью, в саду, тайком от родителей вы встретились и дали друг другу обещание. Это обещание исполнено.",
      set: "Превратите комнату в «садовый домик»: свечи, подушки, один платок — «свадебный платок». Положите телефон рядом со звуком — он предупредит о родственниках.",
      rule: "Пока никто не должен знать. Утром оба должны быть дома.",
      cards: {
        a: [
          { g: "Докажите ей, что больше не боитесь, — и проведите с ней эту первую ночь полностью.", gs: "Докажите ей, что больше не боитесь, и встретьте рассвет в объятиях.", l: "Теперь я ни у кого тебя не прошу. Ты — моя." },
          { g: "Прочитайте ей сегодня ещё одно неотправленное письмо — и пусть ночь закончится близостью.", gs: "Прочитайте ей ещё одно неотправленное письмо.", l: "Это письмо я написал для нашей первой ночи." },
          { g: "Побег не понадобился — расскажите ей о вашем будущем доме и проведите с ней ночь.", gs: "Опишите ей ваш будущий дом.", l: "Однажды этот дом будет нашим. По-настоящему." }
        ],
        b: [
          { g: "Этой ночью первый шаг сделайте сами — вы больше ничего не боитесь.", gs: "Этой ночью первый поцелуй начните сами.", l: "Теперь нам не нужно прятаться… хотя бы в этой комнате." },
          { g: "После месяца разлуки встретьте его так, чтобы он никогда не забыл, — близостью.", gs: "После месяца разлуки долго обнимите его.", l: "Я ждала месяц. Каждую ночь." },
          { g: "Уговорите его завтра сказать правду вашим семьям — и проведите с ним эту ночь.", gs: "Уговорите его завтра сказать правду вашим семьям.", l: "Завтра скажем всем. А сегодня — только мы." }
        ]
      },
      st: [
        { t: "Садовый домик", x: "{A} зажёг свечи и ждёт. {B} входит, укутавшись в платок и оглядываясь. Вы впервые видите друг друга мужем и женой.", s: ["b", "Кажется… никто за мной не шёл."], m: 2,
          evs: [
            { k: "hide", x: "🚗 У ворот проехала машина, фары скользнули по окну! Пригнитесь!", b: "Пригнулись" }
          ] },
        { t: "Платок", x: "{A} медленно снимает свадебный платок. Шёпотом расскажите друг другу, что было за этот месяц.", s: ["a", "Я месяц ждал, чтобы снять этот платок."], m: 4,
          evs: [
            { k: "ask", x: "📱 Девушке пишет мама: «Остаёшься у подруги? Позвонить её маме?»", o: [["«Нет, мама, они уже спят. Утром приду»", 0], ["«Да, звони»", 30], ["Не отвечать", 20]] }
          ] },
        { t: "Первый танец", x: "Свадьбы не было — но танец будет. Включите медленную музыку и потанцуйте только друг для друга.", s: ["b", "Так бы мы танцевали на нашей свадьбе… если бы она была."], m: 4,
          evs: [
            { k: "hush", x: "🐕 Залаяла собака сторожа — он обходит сад. Выключите музыку, тихо!", b: "Тихо" }
          ] },
        { t: "Первая ночь", x: "Свечей стало меньше. Больше никаких запретов — только вы двое. Как пройдёт эта ночь, решаете вместе.", s: ["a", "Теперь нас никто не разлучит."], m: 6,
          evs: [
            { k: "hush", x: "🚪 Кто-то постучал в ворота! Не двигайтесь, ни звука — пусть пройдёт мимо.", b: "Переждали" },
            { k: "ask", x: "📱 Парню пишет отец: «Ты где? Завтра утром поговорим»", o: [["«У друга, утром приду»", 0], ["«Важное дело»", 10], ["Выключить телефон", 25]] }
          ] },
        { t: "Рассвет", x: "Светает. Каждый должен вернуться домой — но теперь это не тайная любовь, а тайный никах. Скажете всем завтра?", s: ["b", "Сегодня вечером — снова здесь."], m: 3,
          evs: [
            { k: "hide", x: "🐓 В соседнем саду кто-то проснулся! Выходите порознь — девушка первой!", b: "Вышли порознь" }
          ] }
      ],
      end: {
        soft: "Первая ночь прошла в объятиях и шёпоте. На рассвете вы вышли порознь — пряча кольца на руках. История завершена: они наконец вместе. 🌹",
        hot: "Запрет позади. Свечи погасли, платок остался на подушке — это их первая ночь, и теперь их никто не разлучит. Дальше продолжайте сами 🔥",
        fail: "🚨 Ворота открылись, и на пороге стояли оба отца: «Что это значит?!» Тайный никах раскрыт…"
      }
    }
  });

  add("exes", {
    uz: {
      t: "Sobiq sevishganlar — 2-qism", d: "Ertasi kun, soat oltida. U kelmasligi mumkin edi — lekin keldi. Endi kitob do'koni emas: uning mehmonxonadagi xonasi, deraza ortida yomg'ir va bitta savol — bu safar kim qoladi?",
      rec: "Yillar o'tib, yomg'irli kechada kitob do'konida tasodifan uchrashdingiz. Eski yaralar ochildi — va ertaga yana ko'rishishga kelishdingiz.",
      set: "Xonani «mehmonxona xonasi»ga aylantiring: xira chiroq, ikki piyola choy, deraza yonida stul. {B} eshikni taqillatadi, {A} ichkarida kutyapti.",
      rule: "O'tmishni endi ayblash yo'q — faqat haqiqat va bugungi kun.",
      cards: {
        a: [
          { g: "Bu safar va'da bermang — qoling. Uni bu kecha o'zingiznikiga aylantiring.", gs: "Bu safar va'da bermang — unga qolishingizni ayting.", l: "Bu safar chiptani bekor qildim." },
          { g: "Uning o'sha eski xatiga bugun javob yozing va o'qib bering — javob to'shakda tugasin.", gs: "Uning eski xatiga bugun javob yozib o'qib bering.", l: "Yillar kechikib bo'lsa ham — mana mening javobim." },
          { g: "Tasodifni endi o'zingiz yarating: uni ertalabgacha qoldiring.", gs: "Uni kechki ovqatga qoldiring va qo'lini qo'yib yubormang.", l: "Kecha tasodif edi. Bugun — tanlov." }
        ],
        b: [
          { g: "Unga oxirgi xatni bering — yoqmagan o'sha bittasini. Keyin esa uni o'zingizga torting.", gs: "Unga yoqmagan o'sha bitta xatni bering.", l: "Hamma xatlaringni yoqdim. Bittasidan boshqa." },
          { g: "O'sha so'zni qaytarib olganingizni isbotlang — so'z bilan emas, yaqinlik bilan.", gs: "O'sha so'zni qaytarib olganingizni yana bir bor ayting va uni quchoqlang.", l: "Men endi seni haydamayman. Hech qachon." },
          { g: "Do'stlaringiz nohaq ekanini o'zingizga isbotlang: bu kechani u bilan o'tkazing.", gs: "Undan bu safar ketmasligini va'da qilishini so'rang.", l: "Ular seni tanimaydi. Men taniyman." }
        ]
      },
      st: [
        { t: "Eshik", x: "Soat olti. {B} eshik oldida ikkilanib turibdi. Taqillatadi. {A} eshikni ochadi — va ikkovingiz ham jim qolasiz.", s: ["b", "Kelmayman deb o'ylagandim."], m: 2 },
        { t: "Choy", x: "Choy ichib o'tirasiz. Kechagi gaplardan keyin endi yengilroq: yillar davomida nima bo'lganini rost-rostini aytib bering.", s: ["a", "Kecha senga hammasini aytmadim."], m: 4,
          ch: { q: "{B} to'satdan so'radi: «Agar kecha uchrashib qolmaganimizda — meni izlarmiding?» {A} nima deydi?", o: [["«Allaqachon izlayotgandim»", "U jilmaydi — bu javobni yillar kutgan edi."], ["«Bilmayman. Lekin endi topdim»", "Rost javob uni ko'proq ishontirdi."], ["Javob o'rniga uning qo'lini ushlash", "Gap kerak bo'lmadi."]] } },
        { t: "Eski qo'shiq", x: "Telefondan o'sha yillardagi qo'shig'ingizni qo'ying. Deraza yonida sekin raqs — xuddi o'shandagidek, lekin endi kattaroq va dono.", s: ["b", "Bu qo'shiqni yillar davomida eshitolmasdim."], m: 4 },
        { t: "Qolish", x: "Yomg'ir kuchaydi. Ketish uchun bahona ham yo'q, xohish ham. Bu kecha qanday tugashini birga hal qilasiz.", s: ["a", "Qol. Bu safar — men so'rayapman."], m: 5 },
        { t: "Tong", x: "Deraza ortida tong. Endi savol bitta: bu yana xayrlashuvmi — yoki boshlanish?", s: ["b", "Endi qayerga ketsang ham — birga ketamiz."], m: 3 }
      ],
      tw: [
        { x: "Mehmonxona chirog'i o'chdi — faqat deraza ortidagi chiroqlar yorug'i qoldi." },
        { x: "Eshik ostidan xat kirib keldi: «Mehmonxona kechki ovqatga taklif qiladi». Rad eting — ketishni istamaysiz." },
        { x: "Javonda ikki piyola emas, ikki bokal paydo bo'ldi. Kim buyurdi? O'ylab toping." },
        { to: "a", x: "Unga yillar davomida saqlab yurgan kichik narsani bering (o'ylab toping) — va nega saqlaganingizni ayting." },
        { to: "b", x: "Uning qulog'iga shivirlang: «Men seni kechirgandim. Ancha oldin»." }
      ],
      end: {
        soft: "Tun suhbat va quchoqda o'tdi. Tongda u chiptasini bekor qildi. Yillar oldin uzilgan hikoya — yana boshlandi. ❤️",
        hot: "Yomg'ir to'xtamadi — ular ham. Yillar orasidagi masofa butunlay yo'qoldi, bu kecha endi faqat ularniki. Qolganini o'zingiz davom ettirasiz 🔥",
        fail: "Eski yaralar baribir kuchliroq chiqdi — choy sovidi, gaplar to'xtadi va u yana ketdi. Ba'zi hikoyalarga uchinchi imkoniyat kerak…"
      }
    },
    ru: {
      t: "Бывшие — часть 2", d: "Следующий день, шесть вечера. Она могла не прийти — но пришла. Теперь это не книжный магазин: его номер в гостинице, дождь за окном и один вопрос — кто на этот раз останется?",
      rec: "Спустя годы вы случайно встретились дождливым вечером в книжном магазине. Старые раны открылись — и вы договорились увидеться снова.",
      set: "Превратите комнату в «гостиничный номер»: приглушённый свет, две чашки чая, стул у окна. Она стучит в дверь, он ждёт внутри.",
      rule: "Больше никаких упрёков за прошлое — только правда и сегодняшний день.",
      cards: {
        a: [
          { g: "На этот раз не обещайте — останьтесь. Сделайте её своей этой ночью.", gs: "На этот раз не обещайте — скажите ей, что остаётесь.", l: "На этот раз я сдал билет." },
          { g: "Напишите сегодня ответ на её старое письмо и прочитайте его — пусть ответ закончится в постели.", gs: "Напишите сегодня ответ на её старое письмо и прочитайте.", l: "Пусть с опозданием в годы — вот мой ответ." },
          { g: "Теперь случай создайте сами: оставьте её до утра.", gs: "Оставьте её на ужин и не отпускайте её руку.", l: "Вчера был случай. Сегодня — выбор." }
        ],
        b: [
          { g: "Отдайте ему последнее письмо — то самое, несожжённое. А потом притяните его к себе.", gs: "Отдайте ему то самое несожжённое письмо.", l: "Я сожгла все твои письма. Кроме одного." },
          { g: "Докажите, что забрали то слово назад, — не словами, а близостью.", gs: "Ещё раз скажите, что забрали то слово назад, и обнимите его.", l: "Я больше тебя не прогоню. Никогда." },
          { g: "Докажите себе, что друзья ошибались: проведите с ним эту ночь.", gs: "Попросите его пообещать, что на этот раз он не уедет.", l: "Они тебя не знают. А я знаю." }
        ]
      },
      st: [
        { t: "Дверь", x: "Шесть вечера. {B} в нерешительности стоит у двери. Стучит. {A} открывает — и вы оба молчите.", s: ["b", "Я думала, что не приду."], m: 2 },
        { t: "Чай", x: "Пьёте чай. После вчерашнего стало легче: расскажите честно, что было все эти годы.", s: ["a", "Вчера я сказал тебе не всё."], m: 4,
          ch: { q: "{B} вдруг спросила: «Если бы мы вчера не встретились — ты бы меня искал?» Что ответит {A}?", o: [["«Я уже искал»", "Она улыбнулась — этого ответа она ждала годы."], ["«Не знаю. Но теперь я нашёл»", "Честный ответ убедил её больше."], ["Вместо ответа взять её за руку", "Слова не понадобились."]] } },
        { t: "Старая песня", x: "Включите с телефона вашу песню тех лет. Медленный танец у окна — как тогда, но теперь вы старше и мудрее.", s: ["b", "Я годами не могла слушать эту песню."], m: 4 },
        { t: "Остаться", x: "Дождь усилился. Нет ни повода уйти, ни желания. Как закончится эта ночь, решаете вместе.", s: ["a", "Останься. На этот раз прошу я."], m: 5 },
        { t: "Утро", x: "За окном рассвет. Остался один вопрос: это снова прощание — или начало?", s: ["b", "Куда бы ты ни поехал — теперь вместе."], m: 3 }
      ],
      tw: [
        { x: "В гостинице погас свет — остались только огни за окном." },
        { x: "Под дверь подсунули записку: «Отель приглашает на ужин». Откажитесь — уходить не хочется." },
        { x: "На полке вместо двух чашек появились два бокала. Кто заказал? Придумайте." },
        { to: "a", x: "Отдайте ей маленькую вещь, которую хранили все эти годы (придумайте), — и скажите, почему хранили." },
        { to: "b", x: "Шепните ему на ухо: «Я тебя простила. Давно»." }
      ],
      end: {
        soft: "Ночь прошла в разговорах и объятиях. Утром он сдал билет. История, оборвавшаяся годы назад, началась снова. ❤️",
        hot: "Дождь не прекращался — и они тоже. Расстояние в годы исчезло совсем, эта ночь теперь только их. Дальше продолжайте сами 🔥",
        fail: "Старые раны всё же оказались сильнее — чай остыл, разговор оборвался, и он снова уехал. Некоторым историям нужен третий шанс…"
      }
    }
  });
})();
