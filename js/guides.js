// Ikkimiz — C guruhi: qadam-baqadam qo'llanmalar (ovozsiz: matn, taymer, kuy)
// t — sarlavha [uz, ru], x — matn [uz, ru], m — daqiqa (0 = taymersiz), z — massaj zonasi
// DIQQAT: "guide" (yaqinlik qo'llanmasi) matnlari mutaxassis (shifokor yoki oila psixologi)
// tekshiruvidan o'tishi kerak — pullik versiyaga qo'shishdan oldin albatta ko'rsating.
window.GUIDES = {
  massage: {
    intro: ["Massajni yengil boshlang va {b}dan bosim qanday ekanini so'rab turing. Og'riq bo'lsa — darhol to'xtang. Umurtqa suyagi ustiga bosmang. Yog'ni avval terining kichik joyida sinab ko'ring. Teri kasalligi, jarohat yoki tibbiy holat bo'lsa — massaj qilmang.",
      "Начинайте мягко и спрашивайте {b:его|её}, приятен ли нажим. При боли — сразу остановитесь. Не давите на позвоночник. Сначала проверьте масло на небольшом участке кожи. При кожных заболеваниях, травмах или медицинских состояниях массаж не делайте."],
    done: ["Massaj tugadi. Endi rollarni almashtirsangiz ham bo'ladi.", "Массаж окончен. Теперь можно поменяться ролями."],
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
    ]
  },
  guide: {
    intro: ["Bu qo'llanma — er-xotin yaqinligini shoshilmasdan, bir-biringizga e'tibor bilan o'tkazish uchun. Istalgan bosqichda to'xtashingiz mumkin. Og'riq, noqulaylik yoki tibbiy savol bo'lsa — to'xtang va shifokorga murojaat qiling. Homiladorlik, tug'ruqdan yoki operatsiyadan keyin avval shifokor bilan maslahatlashing. Bu tibbiy maslahat emas.",
      "Этот путеводитель — для неспешной близости супругов, с вниманием друг к другу. Остановиться можно на любом этапе. При боли, дискомфорте или медицинских вопросах — остановитесь и обратитесь к врачу. При беременности, после родов или операции сначала посоветуйтесь с врачом. Это не медицинская консультация."],
    done: ["Ajoyib kecha bo'lsin. Bir-biringizga yaxshi so'z aytishni unutmang.", "Чудесной ночи. Не забудьте сказать друг другу доброе слово."],
    steps: [
      { m: 5, t: ["Muhit", "Атмосфера"], x: ["Telefonlarni ovozsiz qiling, chiroqni xiralashtiring, sham yoki mayin musiqa yoqing (🎵 tugmasi). Xona iliq bo'lsin. Bugun shoshilmaysiz — vaqt faqat ikkingizniki.", "Выключите звук на телефонах, приглушите свет, зажгите свечи или включите мягкую музыку (кнопка 🎵). Пусть в комнате будет тепло. Сегодня вы не спешите — это время только для вас двоих."] },
      { m: 5, t: ["Suhbat", "Разговор"], x: ["Yonma-yon o'tirib, bir-biringizning ko'zlariga qarang. Navbat bilan ayting: bugun nima yoqdi, hozir nimani xohlaysiz va nimani xohlamaysiz. «Yo'q» deyish — me'yor, uni hurmat qiling.", "Сядьте рядом и посмотрите друг другу в глаза. По очереди скажите: что понравилось сегодня, чего хочется сейчас и чего не хочется. Сказать «нет» — нормально, уважайте это."] },
      { m: 5, t: ["Yaqinlashish", "Сближение"], x: ["Quchoqlashing va nafasingizni bir ritmga keltiring. Sekin o'pishlar bilan boshlang — yuz, peshona, bo'yin. Shoshilmang: maqsad — bir-biringizni his qilish.", "Обнимитесь и выровняйте дыхание. Начните с медленных поцелуев — лицо, лоб, шея. Не торопитесь: цель — почувствовать друг друга."] },
      { m: 10, t: ["Erkalash", "Ласки"], x: ["Navbat bilan erkalang: biri erkalaydi, ikkinchisi faqat his qiladi va nima yoqayotganini aytadi yoki ko'rsatadi. Keyin almashing. Butun tanaga e'tibor bering, nafaqat eng nozik joylarga.", "Ласкайте по очереди: один ласкает, другой только чувствует и говорит или показывает, что приятно. Потом поменяйтесь. Уделите внимание всему телу, а не только самым чувствительным местам."] },
      { m: 0, t: ["Yaqinlik", "Близость"], x: ["Ikkingiz ham tayyor bo'lganda yaqinlikka o'ting. Bir-biringizning nafasi va javobiga quloq soling, sur'atni birga tanlang. Biror narsa noqulay bo'lsa — to'xtab, gaplashing.", "Когда вы оба будете готовы, переходите к близости. Прислушивайтесь к дыханию и откликам друг друга, выбирайте темп вместе. Если что-то неудобно — остановитесь и поговорите."] },
      { m: 5, t: ["Keyin", "После"], x: ["Darhol tarqalib ketmang. Quchoqlashib yotib, bir-biringizga minnatdorchilik bildiring: nima ayniqsa yoqdi? Suv iching. Bu daqiqalar ham yaqinlikning bir qismi.", "Не расходитесь сразу. Полежите в обнимку и поблагодарите друг друга: что особенно понравилось? Выпейте воды. Эти минуты — тоже часть близости."] }
    ]
  }
};

// Massaj uchun tana chizmasi (orqa tomondan) va zonalar
window.BODY = {
  svg: '<path class="bd" d="M50 4a9 10 0 1 1 0 20a9 10 0 1 1 0-20zM45 24h10v5l15 4c4 1 6 4 7 8l6 34c1 3-3 4-4 1l-8-30-1 30 3 46-2 54c0 4-6 4-6 0l-4-52-1-20-1 20-4 52c0 4-6 4-6 0l-2-54 3-46-1-30-8 30c-1 3-5 2-4-1l6-34c1-4 3-7 7-8l15-4z"/>',
  zones: {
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
