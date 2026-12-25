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

## Boshqaruv paneli (admin)

Manzil: `/boshqaruv/` (ilovada havolasi yo'q). Himoya — Firestore qoidalarida (`firestore.rules`).

Birinchi sozlash (bir marta, Firebase Console'da):
1. **Firestore → Rules**: `firestore.rules` faylini to'liq nusxalab qo'ying → **Publish**.
2. **Authentication → Users → Add user**: admin uchun alohida e-mail va kuchli parol.
3. Shu foydalanuvchining **User UID**'ini nusxalang.
4. **Firestore → Data → Start collection**: nomi `admins`, Document ID = UID, maydon `role` (string) = `admin`.
   Mutaxassis uchun ham xuddi shunday, faqat `role` = `spec` (u faqat savollarni ko'radi).

Admin ko'radi: akkaunt e-maili, ro'yxatdan o'tgan va oxirgi kirgan kun, juftlik holati, hikoyalar, mutaxassisga savollar.
Admin ko'rmaydi: xatlar, kuponlar, sanalar, baholar (shifrlangan), hikoya va savol muallifi kimligi.
Hisobni butunlay o'chirishda kirish akkauntining o'zi Authentication bo'limida qo'lda o'chiriladi.

### Kartalar va e'lonlar (admin panel)
- **Kartalar:** yangi karta qo'shish, ilovadagi kartani tahrirlash yoki yashirish. «Chiqarish» bosilganda `pub/app` hujjati qayta yig'iladi.
- **E'lonlar:** «Bugun» sahifasining tepasida chiqadi, muddat qo'yish mumkin.
- Ilova har ochilganda (1 daqiqada bir martadan ko'p emas) kichik `pub/ver` hujjatini o'qiydi, versiya o'zgargandagina `pub/app` ni yuklab, darhol qo'llaydi va telefonda saqlaydi (internetsiz ham ishlaydi). Foydalanuvchi haqida hech narsa yuborilmaydi.
- **Rolli o'yinlar:** senariyni tahrirlash, yashirish, nusxa olish yoki yangisini yozish (asosiy yoki yashirin ro'yxatga). Qoralama chiqqan nusxani buzmaydi; yozilayotgan matn brauzerda avtomatik saqlanadi.
- **Mavzuli kechalar, maqolalar, massaj va qo'llanmalar:** tahrirlash, yashirish, nusxa yoki yangisini yozish (`content` to'plami). Nom va tavsifda `{ }` ishlatilmaydi; kecha vazifalarida `{a}`/`{b}` ishlaydi.
- **Kuponlar:** matnni tahrirlash, yashirish, yangi kupon qo'shish (`content/coupons`).
- **Mutaxassislar:** psixolog yoki shifokorni e-mail orqali qo'shish/olib tashlash. Qoidalar faqat `spec` rolini berishga ruxsat beradi; bosh admin faqat Console'da qo'shiladi.
- **Kirish:** «Bu telefonda eslab qolish» belgilansa, keyin faqat 4 xonali PIN so'raladi (PIN shu qurilmada, xesh ko'rinishida). 5 marta xato yoki 30 kun kirilmasa — qaytadan parol. Fonda 5 daqiqadan keyin PIN qayta so'raladi.
- **Ruscha ixtiyoriy:** ruscha maydon bo'sh qolsa, saqlashda o'zbekcha matn qo'yiladi. «🌐 Ruschaga tarjima» tugmasi matnni Google Tarjimonda ochadi.
- **Zaxira** («Boshqa» → «Zaxira»): kontent to'plamlari (cards, ann, scenes, content) bitta JSON faylga yuklab olinadi va undan tiklanadi. Foydalanuvchi ma'lumotlari faylga kirmaydi. Kamida 2 haftada bir marta olish tavsiya etiladi.
- Telefonda panel pastki tugmalar bilan ishlaydi, uni «Bosh ekranga qo'shish» mumkin.
- `firestore.rules` yangilanganda uni Firebase Console → Firestore → Rules ga qayta qo'yib, Publish bosish kerak.
