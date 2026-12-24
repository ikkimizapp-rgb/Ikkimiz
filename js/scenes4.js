// Ikkimiz — «Tungi kapalak». h — {B} (xotin) uchun bosqich maslahatlari («💡 Maslahat» tugmasi).
window.SCENES.push({
  id: "moth", e: "🦋", art: "lips",
  uz: {
    t: "Tungi kapalak", d: "Kechasi soat 11. Erkak bir tanishidan manzil olgan va notanish ayolning eshigini taqillatyapti. Uni shaharda «tungi kapalak» deyishadi. Uy — uniki, qoidalar — uniki.",
    ra: "mijoz — bu uyga birinchi marta kelgan erkak", rb: "tungi kapalak — o'z qoidalari bor sirli ayol",
    set: "{B} uyni «o'z kvartirasi»ga aylantiradi: xira chiroq, sham, ikki qadah, musiqa. Qog'ozdan 10 ta «chek» yasang — pul o'rniga. {A} tashqariga chiqib, eshikni taqillatib kiradi.",
    rule: "Bu uyda hamma narsani {B} hal qiladi. {A} faqat so'rashi mumkin — ruxsatsiz hech narsa qilmaydi.",
    cards: {
      a: [
        { c: "Bir tanishingiz bu manzilni qog'ozga yozib bergan va: «Bu ayol hammani ham kiritmaydi», degan.", g: "Uni shunday maftun qilingki, oxirida cheklarni o'zi qaytarsin — va sizni qoldirsin.", gs: "Uni shunday maftun qilingki, oxirida bitta chekni qaytarib bersin.", l: "Menga siz hammani ham kiritmaysiz deyishgandi." },
        { c: "Siz bu ayolni bir marta ko'chada ko'rgansiz va o'sha kundan beri uni unuta olmaysiz.", g: "Uning haqiqiy ismini bilib oling — va tongni uning yonida kutib oling.", gs: "Uning haqiqiy ismini bilib oling.", l: "Men sizni oldin ko'rganman. Siz meni eslamaysiz." },
        { c: "Siz hayotingizda birinchi marta shunday joyga keldingiz. Buni hech kim bilmasligi kerak.", g: "Tajribali odamdek ko'rining — va uni o'z qoidalaridan birini buzishga ko'ndiring.", gs: "Tajribali odamdek ko'rining — u birinchi marta kelganingizni sezmasin.", l: "Men bunaqa joylarda ko'p bo'lganman." }
      ],
      b: [
        { c: "Kimni uyingizga kiritishni o'zingiz tanlaysiz. Bu odam esa birinchi qarashdayoq boshqacha ko'rindi.", g: "Uni shunday sehrlangki, o'zi ikki baravar to'lashni taklif qilsin.", gs: "Uni shunday sehrlangki, o'zi yana bitta chek taklif qilsin.", l: "Men har kimni ham kiritmayman. Siz omadlisiz." },
        { c: "Sizning bitta qat'iy qoidangiz bor: hech kim tongni bu uyda kutib olmaydi. Hech kim.", g: "Bugun birinchi marta qoidangizni o'zingiz buzing — uni qoldiring.", gs: "Qoidani buzmang, lekin u ketayotib qaytib kelishni xohlasin.", l: "Qoidalarim bor. Ammo bugun… ko'ramiz." },
        { c: "Hamma sizni «tungi kapalak» deydi, lekin haqiqiy ismingizni hech kim bilmaydi.", g: "Uni butunlay o'zingizga bo'ysundiring: bu kecha faqat siz aytgandek bo'lsin.", gs: "Kecha oxirigacha ismingizni aytmang — u qancha so'rasa ham.", l: "Ismimni bilmoqchimisiz? Bu juda qimmat turadi." }
      ]
    },
    st: [
      { t: "Eshik oldida", x: "{A} eshikni taqillatadi. {B} eshikni yarim ochib, uni ko'zdan kechiradi. Kiritadimi — o'zi hal qiladi.", s: ["a", "Menga manzilni bir tanishim berdi…"], m: 2,
        h: ["Eshikni sekin oching va 3 soniya jim qarab turing. Jimlik — kuchingiz.", "Ovozingizni odatdagidan pastroq va sekinroq qiling.", "Darrov kiritmang. So'rang: «Kim yubordi?»", "Kiritgach, orqangizni o'girib yuring — u ortingizdan keladi."] },
      { t: "Shartlar", x: "{B} qoidalarini aytadi: nima mumkin, nima yo'q, vaqt qancha, necha chek. {A} tinglaydi.", s: ["b", "Mening uyimda — mening qoidalarim."], m: 3,
        ch: { q: "{B} narxni aytdi. {A} nima deydi?", o: [["«Qimmat. Kelishamiz»", "{B} jilmaydi: «Kelishmaymiz. Lekin bitta chekni kechiraman.»"], ["«Roziman. Qancha desangiz»", "{B} uni yana bir bor ko'zdan kechirdi — bu safar qiziqish bilan."], ["«Narxni oxirida men baholayman»", "{B} kulib yubordi. Bunday mijoz hali kelmagan edi."]] },
        h: ["Uchta qoida o'ylang: «Men aytmagunimcha qo'llar orqada», «Soat 12 da — eshik».", "Narxni cheklarda ayting: «Suhbat — 1 chek, raqs — 2 chek…»", "Haqiqiy chegaralaringizni ham qo'shing — rolda aytish osonroq.", "Savdolashsa, oson rozi bo'lmang. «Yo'q» ham o'yinning bir qismi."] },
      { t: "Uning dunyosi", x: "Qadah, musiqa, suhbat. {A} uning kimligini bilmoqchi. {B} hech qachon to'g'ri javob bermaydi.", s: ["a", "Sen aslida kimsan?"], m: 4,
        h: ["O'zingizga yangi ism o'ylang va faqat shuni ayting.", "Savolga savol bilan javob bering: «Sizga nima farqi bor?»", "Unga yaqin o'tiring, lekin o'zingiz teginmang — kuting.", "Qadahdan sekin ichib, ko'zlariga qarang. Ko'p gapirmang."] },
      { t: "Qo'shimcha chek", x: "{A} yana chek taklif qilib, ko'proq so'raydi. {B} rozi bo'ladi, narxni oshiradi yoki shart qo'yadi.", s: ["a", "Agar yana ikki chek bersam-chi?"], m: 5,
        h: ["Chekni darrov olmang: stolga qo'ydiring yoki sekin oling.", "Har chekka faqat bitta narsaga ruxsat bering.", "Boshqaruvni qo'yib yubormang: «Hozir emas. Avval…»", "Noqulay bo'lsa — xavfsiz so'zni ayting. Rol darhol to'xtaydi."] },
      { t: "Tongga yaqin", x: "Soat 12. Qoida: hech kim tongni bu uyda kutib olmaydi. {B} uni kuzatadimi — yoki qoida buziladi?", s: ["b", "Vaqtingiz tugadi… deyarli."], m: 3,
        h: ["Qaror sizniki — qoldirish ham, kuzatish ham.", "Qoldirsangiz, shart bilan: «Faqat bugun.»", "Kuzatsangiz, eshik oldida bitta uzoq o'pich bering.", "Keyin bir-biringizga nima yoqqanini ayting."] }
    ],
    tw: [
      { x: "«Boshqa mijoz» qo'ng'iroq qildi. {B} telefonni o'chiradi." },
      { x: "Chiroq o'chdi! Faqat sham qoldi." },
      { x: "Qo'shni eshik taqillatdi! Bir daqiqa jim turing." },
      { to: "a", x: "Barcha cheklarni uning oldiga qo'ying: «Hammasi siz uchun.»" },
      { to: "b", x: "Bitta chekni yirtib tashlang va pichirlang: «Bunisi tekin.»" }
    ],
    end: {
      soft: "U ketdi. Uyga kelib, cho'ntagidan qog'oz topdi — uning qo'lyozmasi: «Payshanba. Shu soatda.»",
      hot: "Qoida buzildi. Cheklar stolda qoldi, sham erib tugadi… va tong ikkingizni bitta to'shakda kutib oldi. Qolganini o'zingiz davom ettirasiz.",
      fail: "U sizni eshikkacha kuzatib qo'ydi — qoida yutdi. Lekin uyda sizni baribir eng qimmat va eng yaqin ayol kutyapti 💞"
    }
  },
  ru: {
    t: "Ночная бабочка", d: "Одиннадцать вечера. Мужчина получил адрес от знакомого и стучит в дверь незнакомки. В городе её называют «ночной бабочкой». Дом — её, правила — её.",
    ra: "клиент — мужчина, впервые пришедший в этот дом", rb: "ночная бабочка — загадочная женщина со своими правилами",
    set: "{B} превращает дом в «свою квартиру»: приглушённый свет, свечи, два бокала, музыка. Сделайте из бумаги 10 «чеков» — вместо денег. {A} выходит за дверь и входит, постучав.",
    rule: "В этом доме всё решает {B}. {A} может только просить — без разрешения он ничего не делает.",
    cards: {
      a: [
        { c: "Знакомый написал вам этот адрес на бумажке и сказал: «Эта женщина пускает не всех».", g: "Очаруйте её так, чтобы в конце она сама вернула чеки — и оставила вас.", gs: "Очаруйте её так, чтобы в конце она вернула вам один чек.", l: "Мне говорили, что вы пускаете не всех." },
        { c: "Однажды вы видели эту женщину на улице и с тех пор не можете её забыть.", g: "Узнайте её настоящее имя — и встретьте рассвет рядом с ней.", gs: "Узнайте её настоящее имя.", l: "Я видел вас раньше. Вы меня не помните." },
        { c: "Вы впервые в жизни пришли в такое место. Никто не должен об этом узнать.", g: "Держитесь как опытный — и уговорите её нарушить одно из своих правил.", gs: "Держитесь как опытный — пусть она не заметит, что вы здесь впервые.", l: "Я часто бывал в таких местах." }
      ],
      b: [
        { c: "Кого впускать в свой дом, решаете только вы. А этот мужчина с первого взгляда показался другим.", g: "Околдуйте его так, чтобы он сам предложил заплатить вдвое.", gs: "Околдуйте его так, чтобы он сам предложил ещё один чек.", l: "Я пускаю не каждого. Вам повезло." },
        { c: "У вас одно строгое правило: никто не встречает рассвет в этом доме. Никто.", g: "Сегодня впервые нарушьте своё правило сами — оставьте его.", gs: "Не нарушайте правило, но пусть, уходя, он захочет вернуться.", l: "У меня есть правила. Но сегодня… посмотрим." },
        { c: "Все называют вас «ночной бабочкой», но вашего настоящего имени не знает никто.", g: "Подчините его полностью: этой ночью всё будет только так, как скажете вы.", gs: "До конца вечера не называйте своего имени — как бы он ни просил.", l: "Хотите знать моё имя? Это стоит очень дорого." }
      ]
    },
    st: [
      { t: "У двери", x: "{A} стучит. {B} приоткрывает дверь и оглядывает его. Впустить или нет — решает она.", s: ["a", "Адрес мне дал один знакомый…"], m: 2,
        h: ["Откройте дверь медленно и 3 секунды молча смотрите. Молчание — ваша сила.", "Говорите ниже и медленнее, чем обычно.", "Не впускайте сразу. Спросите: «Кто вас прислал?»", "Впустив, повернитесь спиной и идите — он пойдёт за вами."] },
      { t: "Условия", x: "{B} называет правила: что можно, что нельзя, сколько времени и чеков. {A} слушает.", s: ["b", "В моём доме — мои правила."], m: 3,
        ch: { q: "{B} назвала цену. Что скажет {A}?", o: [["«Дорого. Договоримся»", "{B} улыбается: «Не договоримся. Но один чек прощу»."], ["«Согласен. Сколько скажете»", "{B} снова оглядела его — на этот раз с интересом."], ["«Цену я назначу в конце»", "{B} рассмеялась. Таких клиентов у неё ещё не было."]] },
        h: ["Придумайте три правила: «Руки за спиной, пока не скажу», «В полночь — дверь».", "Назовите цену в чеках: «Разговор — 1 чек, танец — 2…»", "Добавьте и свои настоящие границы — в роли сказать проще.", "Торгуется — не соглашайтесь легко. «Нет» — тоже часть игры."] },
      { t: "Её мир", x: "Бокал, музыка, разговор. {A} хочет знать, кто она. {B} никогда не отвечает прямо.", s: ["a", "Кто ты на самом деле?"], m: 4,
        h: ["Придумайте себе новое имя и называйте только его.", "Отвечайте вопросом на вопрос: «А вам какая разница?»", "Сядьте близко, но сами не прикасайтесь — ждите.", "Медленно пейте и смотрите ему в глаза. Говорите мало."] },
      { t: "Ещё один чек", x: "{A} предлагает ещё чеки и просит большего. {B} соглашается, поднимает цену или ставит условие.", s: ["a", "А если я дам ещё два чека?"], m: 5,
        h: ["Не берите чек сразу: пусть положит на стол.", "За каждый чек — только одно разрешение.", "Не отпускайте управление: «Не сейчас. Сначала…»", "Если неловко — скажите стоп-слово. Роль сразу закончится."] },
      { t: "Ближе к рассвету", x: "Полночь. Правило: никто не встречает рассвет в этом доме. {B} проводит его — или правило нарушится?", s: ["b", "Ваше время вышло… почти."], m: 3,
        h: ["Решение за вами — оставить или проводить.", "Оставляете — с условием: «Только сегодня»."
, "Провожаете — подарите у двери долгий поцелуй.", "Потом расскажите друг другу, что понравилось."] }
    ],
    tw: [
      { x: "Звонит «другой клиент». {B} выключает телефон." },
      { x: "Погас свет! Остались только свечи." },
      { x: "В дверь стучит сосед! Минуту — полная тишина." },
      { to: "a", x: "Положите перед ней все свои чеки: «Сегодня всё — для вас»." },
      { to: "b", x: "Порвите один чек и шепните: «Этот — бесплатно»." }
    ],
    end: {
      soft: "Он ушёл. Дома нашёл в кармане записку её почерком: «Четверг. В это же время».",
      hot: "Правило нарушено. Чеки остались на столе, свеча догорела… и рассвет встретил вас в одной постели. Дальше продолжайте сами.",
      fail: "Она проводила вас до двери — правило победило. Но дома вас всё равно ждёт самая дорогая и самая близкая женщина 💞"
    }
  }
});
window.SCENE_LIST.main.push(["moth", "🦋", "Tungi kapalak", "Ночная бабочка"]);
