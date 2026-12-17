# Ikkimiz

Er-xotin uchun romantik kecha o'yini. Veb-ilova (PWA): bosh ekranga qo'shiladi, internetsiz ishlaydi.

## Tuzilishi

| Fayl | Nima |
|---|---|
| `index.html` | Asosiy sahifa |
| `privacy.html` | Maxfiylik sahifasi (o'zbek, kirill, rus) |
| `css/app.css` | Dizayn |
| `css/fonts.css`, `fonts/` | Shriftlar (ilova ichida, internetsiz ishlashi uchun) |
| `js/cards.js` | **Barcha kartalar** — o'zbekcha va ruscha matn |
| `js/i18n.js` | Tugma va yozuvlar matni, lotin → kirill o'girgich |
| `js/art.js` | Karta fonlari |
| `js/app.js` | O'yin mantiqi |
| `manifest.webmanifest`, `icons/` | Ilova nomi va ikonkalari |
| `sw.js` | Internetsiz ishlash |

## Karta qo'shish yoki o'zgartirish

`js/cards.js` dagi har bir karta:

```js
{"id":"c098","s":"rom","l":3,"uz":"...","ru":"..."}
```

- `id` — takrorlanmas raqam (kalendar xotirasi shunga bog'liq, eskisini o'zgartirmang)
- `s` — bo'lim (fon rasmi uchun): rom, mas, blind, ice, boss, talk, strip, wall, oral, pose
- `l` — 3 yumshoqroq, 4 qizg'inroq
- `g` — faqat Ko'z bog'lash uchun: `"w"` ayol bajaradi, `"m"` er bajaradi
- `{a}` — bajaruvchi ismi, `{b}` — sherik ismi
- Ruscha matnda `{b:его|её}` — sherik erkak bo'lsa birinchisi, ayol bo'lsa ikkinchisi

Kirillcha matn avtomatik o'giriladi.

## Yangi versiya chiqarganda

`sw.js` dagi `VERSION` ni o'zgartiring (masalan `ikkimiz-v2`), shunda telefonlardagi eski nusxa yangilanadi.

## Mutaxassis tekshiruvi kerak
`js/guides.js` dagi "Yaqinlik qo'llanmasi" va massaj ogohlantirishlari matnlari pullik versiyaga
qo'shilishidan oldin shifokor yoki oila psixologi tomonidan tekshirilishi kerak.
