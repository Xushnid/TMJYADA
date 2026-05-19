// YADA - Mashinasozlik texnologiyasi testlari
const test1Data = [
  {
    "id": 1,
    "question": "Mashinasozlik fanini izohlang",
    "options": [
      "Mashinalarni talab etilgan sifat va sonda, ma’lum vaqt oralig’ida, kam xarj qilib tayyorlash to’grisidagi fan",
      "Cho’yan va po’lat eritish, ularni sinflarga ajratish va quyma metallarni bosim bilan ishlashni o’rgatuvchi fan",
      "Tayyor maxsulot yoki mashinilarni tayyorlashda kesuvchi asboblarni tanlashni hamda almashtirishni o’rgatuvchi fan",
      "Cho’yan va po’lat eritish, ularni sinflarga ajratish hamda texnologik jarayonlarni tuzishni o’rgatuvchi fan"
    ],
    "answer": "Mashinalarni talab etilgan sifat va sonda, ma’lum vaqt oralig’ida, kam xarj qilib tayyorlash to’grisidagi fan"
  },
  {
    "id": 2,
    "question": "Ish joyi deb",
    "options": [
      "Ma`lum ishni jarayonga kerakli bo’lgan uskunalar bilan jihozlangan ishlab chiqarish maydonining bir qismiga aytiladi",
      "Ma`lum ishni bajarishga tayyor mahsulotlarni saqlash uchun mo’ljallangan ishlab chiqarish maydoniga aytiladi",
      "Mexanik ishlov berish uchun jihozlangan hamda tayyor mahsulotlarni saqlash uchun mo’ljallangan ishlab chiqarish maydonining bir qismiga aytiladi",
      "Ma`lum ishni bajarishga kerakli bo’lgan metal qirqish dastgohlari bilan jihozlangan ishlab chiqarish maydonining bir qismiga aytiladi"
    ],
    "answer": "Ma`lum ishni jarayonga kerakli bo’lgan uskunalar bilan jihozlangan ishlab chiqarish maydonining bir qismiga aytiladi"
  },
  {
    "id": 3,
    "question": "Texnologik operatsiya deb……….. aytiladi",
    "options": [
      "Bajariladigan texnologik xizmatning tugallangan qismiga",
      "Bajariladigan ma`lum ishni bajarishga kerakli jihozlarga",
      "Bajariladigan ishlab chiqarishga kerakli asbob-anjomlarga",
      "Bajariladigan mexanik ishlov berish tartiblariga"
    ],
    "answer": "Bajariladigan texnologik xizmatning tugallangan qismiga"
  },
  {
    "id": 4,
    "question": "Ishni bajarishga keraklik bo’lgan uskunalar bilan jihozlangan ishlab chiqarish maydonining bir qismi nima deb ataladi?",
    "options": [
      "Ish joyi nomeriga aytiladi",
      "Ishlab chiqarish maydoni deyiladi",
      "Korxona deb ataladi",
      "Mexanika sexi deb ataladi"
    ],
    "answer": "Ish joyi nomeriga aytiladi"
  },
  {
    "id": 5,
    "question": "Texnologik jarayon bu……..",
    "options": [
      "berilgan texnik hujjatlarga asosan detal yoki maxsulot olish uchun material yoki yarim tayyor xom-ashyolarning xossa, o’lcham yoki shakllarini ma’lum ketma-ketlikda o’zgartirishga aytiladi",
      "normativ xujjatlarda berilgan texnik talablarga asosan detal yoki maxsulot olish uchun material yoki yarim tayyor xom-ashyolardan faqat shakllarini o’zgartirishga aytiladi",
      "material va yarim tayyor xom-ashyolardan  tayyor mashina (maxsulot ) olish uchun qilingan barcha jarayonlarning yig’indisiga aytiladi",
      "bir ish joyida bajarilgan ishlab chiqarish jarayonining tugallangan qismi aytiladi"
    ],
    "answer": "berilgan texnik hujjatlarga asosan detal yoki maxsulot olish uchun material yoki yarim tayyor xom-ashyolarning xossa, o’lcham yoki shakllarini ma’lum ketma-ketlikda o’zgartirishga aytiladi"
  },
  {
    "id": 6,
    "question": "O’tish tushunchasini izohlang?",
    "options": [
      "Bir yuzaga ikki yoki bir vaqtda ta’sir qiluvchi bir nechta asboblarda ishlov beriladigan operatsiyaning bir qismi",
      "Bir yuzaga uzoq vaqtda ta’sir qiluvchi bir nechta asboblarda ishlov beriladigan operatsiyalar ketma-ketligi",
      "Ma`lum ishni bajarishga material va yarimtayyor xomashyolardan maxsulotni tayyorlash jarayonining bir qismi",
      "Ma`lum ishni bajarishga material va yarimtayyor xomashyolardan tayyor mashina olish uchun jarayonining bir qismi"
    ],
    "answer": "Bir yuzaga ikki yoki bir vaqtda ta’sir qiluvchi bir nechta asboblarda ishlov beriladigan operatsiyaning bir qismi"
  },
  {
    "id": 7,
    "question": "Texnologik jarayon tuzishda mexanik ishlov berishni:",
    "options": [
      "keyingi operatsiyada xarakatli qilib olinadigan yuzadan boshlash kerak",
      "geometrik o’lchamlari eng katta bo’lgan yuzadan boshlash kerak",
      "mexanik ishlov berish qulay bo’lgah texnologik yuzadan boshlash  kerak",
      "eng katta o’lchamli, qiyin ishlov beriladigan yuzadan boshlash kerak"
    ],
    "answer": "keyingi operatsiyada xarakatli qilib olinadigan yuzadan boshlash kerak"
  },
  {
    "id": 8,
    "question": "Texnologik jarayonni qaysi ishlab chiqarish turiga tuzish kerak",
    "options": [
      "Ishlab chiqarish xizmat turiga tuzish kerak",
      "Seriyali ishlab chiqarish turiga tuzsh shart emas",
      "Bazida shart, bazi paytda shart emas",
      "Ommaviy ishlab chiqarish turiga tuzish kerak"
    ],
    "answer": "Ishlab chiqarish xizmat turiga tuzish kerak"
  },
  {
    "id": 9,
    "question": "Ishlab chiqarishni tashkil etishda qo’llaniladigan asosiy ko’rsatkich:",
    "options": [
      "Ishlab chiqarish liniyasi xajmi",
      "Texnologik operatsiyalar tartibi",
      "Texnologik o’tishlar soni",
      "Mahsulotni tayyorlash muddati"
    ],
    "answer": "Ishlab chiqarish liniyasi xajmi"
  },
  {
    "id": 10,
    "question": "Mashinasozlikdagi ishlab chiqarish turlari….",
    "options": [
      "Donali, ommaviy, seriyali",
      "Kichik va katta seriyali",
      "Donali va o’rta seriyali",
      "Ommaviy va partiyali"
    ],
    "answer": "Donali, ommaviy, seriyali"
  },
  {
    "id": 11,
    "question": "Ommaviy ishlab chiqarishda qanday dastgoh moslamalaridan foydalaniladi?",
    "options": [
      "Moslanuvchan maxsuslashtirilgan moslamalar",
      "Mexanik qisish uzatmali maxsus moslamalar",
      "Dastgohni o’zida mavjud bo’lgan moslamalar",
      "Universal-yig’ma moslamalar"
    ],
    "answer": "Moslanuvchan maxsuslashtirilgan moslamalar"
  },
  {
    "id": 12,
    "question": "Operatsiyaning biriktirish koeffisienti K=2 bo’lsa, u qanday ishlab chiqish turiga kiradi",
    "options": [
      "Katta seriyali ishlab chiqish turiga",
      "Donalab ishlab chiqish turiga",
      "Ishlab chiqish turi aniqlanmaydi",
      "Ommaviy ishlab chiqish turiga"
    ],
    "answer": "Katta seriyali ishlab chiqish turiga"
  },
  {
    "id": 13,
    "question": "Tayyorlamaga ishlov berishda  mahkamlashni o‘zgartirmasdan bajariladigan operatsiya qismi, bu:",
    "options": [
      "yurish",
      "o‘tish",
      "o‘rnatish",
      "kesish"
    ],
    "answer": "yurish"
  },
  {
    "id": 14,
    "question": "Operatsiyaning biriktirish koeffisiyenti K=3 bo’lsa, u qanday ishlab chiqish turiga kiradi",
    "options": [
      "Katta seriyali ishlab chiqish turiga",
      "Donali ishlab chiqish turiga",
      "Kichik seriyali ishlab chiqish turiga",
      "O’rta seriyali ishlab chiqish turiga"
    ],
    "answer": "Katta seriyali ishlab chiqish turiga"
  },
  {
    "id": 15,
    "question": "Operatsiyaning biriktirish koeffisiyenti K=1 bo’lsa, u qanday ishlab chiqish turiga kiradi",
    "options": [
      "Ommaviy ishlab chiqish turiga",
      "Donali ishlab chiqish turiga",
      "Kichik seriyali ishlab chiqish turiga",
      "Katta seriyali ishlab chiqish turiga"
    ],
    "answer": "Ommaviy ishlab chiqish turiga"
  },
  {
    "id": 16,
    "question": "Operatsiyani biriktirish koeffisiyenti K=30 bo’lsa u qanday ishlab chiqarish turi bo’ladi?",
    "options": [
      "Kichk seriyali ishlab chiqish turiga",
      "Katta seriyali ishlab chiqish turiga",
      "Donalab ishlab chiqish turiga",
      "Ommaviy ishlab chiqish turiga"
    ],
    "answer": "Kichk seriyali ishlab chiqish turiga"
  },
  {
    "id": 17,
    "question": "Operatsiyani biriktirish koeffisiyenti K=13 bulsa , u qanday ishlov turi buladi?",
    "options": [
      "O’rta seriyali ishlab chiqish turiga",
      "Ommaviy ishlab chiqish turiga",
      "Katta seriyali ishlab chiqish turiga",
      "Kichik seriyali ishlab chiqish turiga"
    ],
    "answer": "O’rta seriyali ishlab chiqish turiga"
  },
  {
    "id": 18,
    "question": "Ommaviy ishlab chiqarish deb",
    "options": [
      "Mahsulotni tor menklatura va katta hajmda uzoq muddat uzluksiz ishlab chiqarishga aytiladi",
      "Mahsulotni tor nomenklaturada va partiyalarga ajratib, ketma-ket uzluksiz tayyorlashga aytiladi",
      "Mahsulotni keng nomenklaturada va partiyalarga ajratib, uzluksiz tayyorlashga aytiladi",
      "Mahsulotni kichik hajmda, keng nomenklaturada uzoq muddat uzluksiz tayyorlashga aytiladi"
    ],
    "answer": "Mahsulotni tor menklatura va katta hajmda uzoq muddat uzluksiz ishlab chiqarishga aytiladi"
  },
  {
    "id": 19,
    "question": "Qaysi kesuvchi asboblarni aniqligi to’g’ridan-to’g’ri detal aniqligiga ta’sir qiladi?",
    "options": [
      "O’tuvchi, kengaytiruvchi, yo’nish keskichlari",
      "Sirtga ishlov beruvchi turli shakldor frezalar",
      "Abraziv aylanma toshlar",
      "Tish qirqish asboblari"
    ],
    "answer": "O’tuvchi, kengaytiruvchi, yo’nish keskichlari"
  },
  {
    "id": 20,
    "question": "Operatsiyani biriktirish koeffisiyenti K=33 bulsa u qanday ishlab chiqarish turi bo’ladi?",
    "options": [
      "Kichik seriyali ishlab chiqish turiga",
      "Ommaviy ishlab chiqish turiga",
      "Katta seriyali ishlab chiqish turiga",
      "O’rta seriyali ishlab chiqish turiga"
    ],
    "answer": "Kichik seriyali ishlab chiqish turiga"
  },
  {
    "id": 21,
    "question": "Operatsiyani biriktirish koeffisiyenti K=14 bulsa , u qanday ishlov turi buladi?",
    "options": [
      "O’rta seriyali ishlab chiqish turiga",
      "Ommaviy ishlab chiqish turiga",
      "Katta seriyali ishlab chiqish turiga",
      "Kichik seriyali ishlab chiqish turiga"
    ],
    "answer": "O’rta seriyali ishlab chiqish turiga"
  },
  {
    "id": 22,
    "question": "Operatsiyani biriktirish koeffisiyenti K=21 bulsa , u qanday ishlov turi buladi?",
    "options": [
      "O‘rta seriyali ishlab chiqish turiga",
      "Ommaviy ishlab chiqish turiga",
      "Katta seriyali ishlab chiqish turiga",
      "Kichik seriyali ishlab chiqish turiga"
    ],
    "answer": "O‘rta seriyali ishlab chiqish turiga"
  },
  {
    "id": 23,
    "question": "Operatsiyani biriktirish koeffisiyenti  K=11 bo’lsa , u qanday ishlov turi buladi?",
    "options": [
      "Katta seriyali ishlab chiqish turiga",
      "Ommaviy ishlab chiqish turiga",
      "Kichik seriyali ishlab chiqish turiga",
      "O‘rta seriyali ishlab chiqish turiga"
    ],
    "answer": "Katta seriyali ishlab chiqish turiga"
  },
  {
    "id": 24,
    "question": "Operatsiyani biriktirish koeffisiyenti K=45 bo’lsa , u qanday ishlov turi buladi?",
    "options": [
      "Donali ishlab chiqish turiga",
      "Ommaviy ishlab chiqish turiga",
      "Katta seriyali ishlab chiqish turiga",
      "O‘rta seriyali ishlab chiqish turiga"
    ],
    "answer": "Donali ishlab chiqish turiga"
  },
  {
    "id": 25,
    "question": "Seriyali ishlab chiqarishning asosiy belgisi",
    "options": [
      "Detallarga individual ravishda ishlov berish",
      "Detallarga partiya-partiya qilib ishlov berish",
      "Detallarni takt tarzda ishlov berish",
      "Detallarni oqim tarzda ishlov berish"
    ],
    "answer": "Detallarga individual ravishda ishlov berish"
  },
  {
    "id": 26,
    "question": "Qora yo’nish, frezerlash, randalash va parmalashda qaysi kvalitet aniqlikni olish mumkin?",
    "options": [
      "12-14 kvalitet aniqlik",
      "14-16 kvalitet aniqlik",
      "16-18 kvalitet aniqlik",
      "7-8 kvalitet aniqlik"
    ],
    "answer": "12-14 kvalitet aniqlik"
  },
  {
    "id": 27,
    "question": "Ishlab chiqarish jarayoni nima bu ......",
    "options": [
      "xom-ashyodan lozim bo’lgan maxsulot olish uchun bajariladigan barcha jarayonlar yig’indisi",
      "berilgan texnik talablarga ko’ra bir ish joyida detal yoki maxsulot ishlab chiqarish jarayoni",
      "bir ish joyida bajarilgan, maxsulot ishlab chiqarish bajaradigan barcha texnologik jarayonlar",
      "ishlab chiqarish korxonasida bir necha ish joyida bajarilgan texnologik jarayonlar ketma-ketligi"
    ],
    "answer": "xom-ashyodan lozim bo’lgan maxsulot olish uchun bajariladigan barcha jarayonlar yig’indisi"
  },
  {
    "id": 28,
    "question": "Maxsulot ishlab chiqarishni texnik jihatdan tayyorlashning eng mas’uliyatli va ish xajmi ko’p qismi qaysi?",
    "options": [
      "texnologik tayyorgarligi xolati",
      "Konstruktorlik-texnik tayyorgarligi",
      "Rejali ishlab chiqarish tayyorgarligi",
      "kalendar rejalash"
    ],
    "answer": "texnologik tayyorgarligi xolati"
  },
  {
    "id": 29,
    "question": "Mos mahsulot tor nomenklaturasi chegaralangan, davriy ravishda takrorlanib turadigan partiyalarda va nisbatan ko’p miqdorda mahsulotni tayyorlaydigan ishlab chiqarish:",
    "options": [
      "Ishlab chiqish seriyali turiga kiradi",
      "Ommaviy ishlab chiqish turiga kiradi",
      "Donali ishlab chiqish turiga kiradi",
      "Rejali ishlab chiqish turiga kiradi"
    ],
    "answer": "Ishlab chiqish seriyali turiga kiradi"
  },
  {
    "id": 30,
    "question": "Maxsulot ishlab chiqarishni rejalashtirishda qo’llaniladigan asosiy birlik nima",
    "options": [
      "ishlab chiqarish xajmi",
      "Texnologik operatsiya",
      "Texnologik o’tish",
      "Ishchilar soni"
    ],
    "answer": "ishlab chiqarish xajmi"
  },
  {
    "id": 31,
    "question": "Maxsulot ishlab chiqarishda ommaviy, seriyali va donali ishlab chiqarish turini bir-biridan farqlaydigan asosiy ko’rsatkichlarga nimalar kiradi",
    "options": [
      "Ishlab chiqarish xajmi, maxsulotning turi, ishlab chiqarishning doimiyligi",
      "Ishlab chiqaradigan mahsulot sifati, maxsulot ishlab chiqarishning doimiyligi",
      "Korxonada ishlaydigan ishchilar soni, korxonadagi dastgohlar, moslamalar soni",
      "Korxonadagi dastgohlar, moslamalar soni, ishlab chiqarish hajmi"
    ],
    "answer": "Ishlab chiqarish xajmi, maxsulotning turi, ishlab chiqarishning doimiyligi"
  },
  {
    "id": 32,
    "question": "Texnologik jarayonni kontsentratsiyalash nima?",
    "options": [
      "Bir necha xil yuzalarga bitta dastgohda ishlov berish",
      "Detallarga universal kesuvchi asboblarda ishlov berish",
      "Detalga oddiy amallar yordamida dastgohda ishlov berish",
      "Detallarga kam vaqt sarflab frezalarda ishlov berish"
    ],
    "answer": "Bir necha xil yuzalarga bitta dastgohda ishlov berish"
  },
  {
    "id": 33,
    "question": "Texnologik jarayon loyihalash uchun boshlang’ich ma’lumot bo’lib quyidagilar xizmat qiladi",
    "options": [
      "Texnik-meyoriy hujjat, ishchi cizma",
      "Ishchi chizma va ishchining malakasi",
      "Yillik dastur, dastgohlarning soni",
      "Detall o‘lchamlari va yillik dastur"
    ],
    "answer": "Texnik-meyoriy hujjat, ishchi cizma"
  },
  {
    "id": 34,
    "question": "Detallarni ishlab chiqarish turlari qanday belgilarga qarab aniqlanadi",
    "options": [
      "Ishlab chiqarishni tashkil etishga ko’ra",
      "Korxonadagi turli dastgohlar soniga ko’ra",
      "Ishlab chiqarishdagi maxsulot turlariga ko’ra",
      "Korxonadagi maxsus ishchilar soniga ko’ra"
    ],
    "answer": "Ishlab chiqarishni tashkil etishga ko’ra"
  },
  {
    "id": 35,
    "question": "Mexanik ishlov berishdagi «aniqlik»:",
    "options": [
      "Tayyorlangan detalning haqiqiy o’lchamlarini ishchi chizmadagi o’lchamlariga mos kelish darajasi",
      "Kerakli maxsulotlarni belgilangan vaqtda tayyorlash va haqiqiy o’lchamlarini nazorat qilish darajasi",
      "Detalnlaring kerakli o‘lchamlarini olish uchun o’lchov asboblarining moslik darajasi",
      "Detallarning kerakli shakllarini olish uchun o’lchov asboblarining moslik darajasi"
    ],
    "answer": "Tayyorlangan detalning haqiqiy o’lchamlarini ishchi chizmadagi o’lchamlariga mos kelish darajasi"
  },
  {
    "id": 36,
    "question": "Detalning aniqligi:",
    "options": [
      "O’z vazifasiga to’liq mos keladigan texnik talablarni bajarishga yaroqlilik xususiyati",
      "Detalni sinab ko’rish davrida o’z vazifasini o’zgartirmay saqlab qolishi xususiyatlari",
      "Har xil uzellarda ishlashi davrida o’z vazifasini o’zgartirmay bajarish xususiyati",
      "Yaroqsiz holga kelgunga qadar o’z vazifasini to’liq saqlab qolishi xususiyatlari"
    ],
    "answer": "O’z vazifasiga to’liq mos keladigan texnik talablarni bajarishga yaroqlilik xususiyati"
  },
  {
    "id": 37,
    "question": "Qayishqoq tizimning bikrligi deb:",
    "options": [
      "Deformatsiyalovchi kuchga yoppasiga qarshilik qilish qobiliyatiga aytiladi",
      "Deformatsiyalovchi kuch ta’siridagi qayishqoq tizimni qattiqligiga aytiladi",
      "Deformatsiyalovchi kuch ta’siridagi beriluvchanligiga aytiladi",
      "Deformatsiyalovchi kuch ta’siridagi mustahkamligiga aytiladi"
    ],
    "answer": "Deformatsiyalovchi kuchga yoppasiga qarshilik qilish qobiliyatiga aytiladi"
  },
  {
    "id": 38,
    "question": "Maxkamlash xatoligi nimani hisobiga hosil bo’ladi?",
    "options": [
      "Barcha keltirilgan xatoliklar natijasida",
      "Kuch ta’sirida detalni siljishi natijasida",
      "Qisish kuchi momenti hisobiga  detalni surilishi",
      "Qisish kuchi ta’sirida detalni burilishini hisobiga"
    ],
    "answer": "Barcha keltirilgan xatoliklar natijasida"
  },
  {
    "id": 39,
    "question": "DMAD tizimi bikrligi past bo’lsa yuza g’adr-budirlik sinfi",
    "options": [
      "Yuza g’adir-budirligi past bo’ladi",
      "Yuza g’adir-budirligi yuqori bo’ladi",
      "Yuza g’adir-budirlikka ta’sir etmaydi",
      "G’adir-budirlik o’zgaruvchan bo’ladi"
    ],
    "answer": "Yuza g’adir-budirligi past bo’ladi"
  },
  {
    "id": 40,
    "question": "Detal aniqligi ommaviy ishlab chiqarishda qanday usulda olinadi?",
    "options": [
      "Tajriba o‘tish usulida",
      "Sozlash usulda olinadi",
      "Sinash usulda olinadi",
      "Avtomatik usulda olinadi"
    ],
    "answer": "Tajriba o‘tish usulida"
  },
  {
    "id": 41,
    "question": "O’lchamli kesuvchi asbobni tayyorlash sifatini aniqlikka ta’siri",
    "options": [
      "Ba’zan doimiy ta’sir etadi",
      "Doimiy ta’sir etmaydi",
      "Uzluksiz tizimli bo’ladi",
      "Doimiy tasodifiy bo’ladi"
    ],
    "answer": "Ba’zan doimiy ta’sir etadi"
  },
  {
    "id": 42,
    "question": "Tayyorlamani olish usulini tanlashda asosiy iqtisodiy ko’rsatkich",
    "options": [
      "Tayyorlama va detal og’irliklari nisbati",
      "Tayyorlama og’irligi va materiali",
      "Tayyorlama materiali va shakli",
      "Tayyorlama konfiguratsiyasi va detal og’irligi"
    ],
    "answer": "Tayyorlama va detal og’irliklari nisbati"
  },
  {
    "id": 43,
    "question": "Aniqlikka erishishni qanday usullarini bilasiz?",
    "options": [
      "Tayyorlamaga sinov ishlov berish, o’lchashni avtomatik usuli",
      "Doimiy va vaqtinchalik o’lchash usuli, uzluksis o’lchash usuli",
      "Guruxli o’zaro almashtirish usuli, o’lchashni avtomatik  usuli",
      "Tajriba va keltirish usullari, uzluksis va uzlukli o’lchash usuli"
    ],
    "answer": "Tayyorlamaga sinov ishlov berish, o’lchashni avtomatik usuli"
  },
  {
    "id": 44,
    "question": "Metall qirqish dastgohining geometrik xatoligi aniqlikka qanday ta’sir etadi",
    "options": [
      "Doimiy tizimli ta’sir etadi",
      "Tasodifiy va vaqtincha",
      "Qonuniy o’zgaruvchan",
      "Aniqlikka ta’sir etmaydi"
    ],
    "answer": "Doimiy tizimli ta’sir etadi"
  },
  {
    "id": 45,
    "question": "Bikrlikni aniqlashni qanday usullaridan foydalaniladi?",
    "options": [
      "Ko’pincha dinamik va statik",
      "Statik va asosan kinematik",
      "Dinamik va o’lchash",
      "Faqat ishlab chiqarish"
    ],
    "answer": "Ko’pincha dinamik va statik"
  },
  {
    "id": 46,
    "question": "Dastgoh bikrligi qanday aniqlanadi",
    "options": [
      "Dinamik va statik usulda",
      "O’lchash va kinematik usulda",
      "Ishlab chiqarish usulida",
      "O’lchashga qirindi olish usulida"
    ],
    "answer": "Dinamik va statik usulda"
  },
  {
    "id": 47,
    "question": "Mexanik ishlov berishda shakl va tayyorlama xatoligini kamayishi koeffitsienti",
    "options": [
      "Detal shakli xatoliklari nisbati",
      "Tayyorlama shakli xatoliklari nisbati",
      "Detallararo shakl xatoliklari nisbati",
      "Bunday koeffitsientlar yo‘q"
    ],
    "answer": "Detal shakli xatoliklari nisbati"
  },
  {
    "id": 48,
    "question": "Detalga ishlov berish aniqligini oshirish uchun tayyorlamani",
    "options": [
      "aniqligini to‘g‘ri ta’minlash kerak",
      "tayyorlama og‘irligi oshirish kerak",
      "dastgoh samaradorligini oshirish",
      "universal moslamadan foydalanish"
    ],
    "answer": "aniqligini to‘g‘ri ta’minlash kerak"
  },
  {
    "id": 49,
    "question": "Detalni kesish jarayonida uzatishlarni sezilarli darajada orttirilsa qaysi xatolik hosil bo’ladi?",
    "options": [
      "To’lqinsimonlik",
      "O’lchash va kinematik usulda",
      "Notekislilik",
      "Konussimonlik",
      "Yuza g’adir-budirligini ortishi"
    ],
    "answer": "To’lqinsimonlik"
  },
  {
    "id": 50,
    "question": "Shakl xatoliklarini qanday turlari mavjud?",
    "options": [
      "Egarsimonlik, bochkasimonlik, konussimonlik",
      "Paralelsimonlik, ellipssimonlik, doirasimonlik",
      "Egarsimonlik, konussimonlik, to’gri chiziqli",
      "Paralelsimonlik, konussimonlik, bochkasimonlik"
    ],
    "answer": "Egarsimonlik, bochkasimonlik, konussimonlik"
  },
  {
    "id": 51,
    "question": "DMAD tizimida tizimli xatoliklarni keltirib chiqaruvchi asosiy sabablarga nimalar kiradi",
    "options": [
      "Dastgoh, kesuvchi asboblar, moslamalarning noaniqliklari, eyilishlari",
      "Ishlov berilayotgan material qattiqligi, dastgoh va moslama nosozligi",
      "Bikrlikning pastligi, dastgoh nosozligi, kesuvchi asbobning noaniqligi",
      "Moylash-sovitish suyuqligini to’xtab qolishi"
    ],
    "answer": "Dastgoh, kesuvchi asboblar, moslamalarning noaniqliklari, eyilishlari"
  },
  {
    "id": 52,
    "question": "Tizimli xatolik nima",
    "options": [
      "Partiyadagi barcha zarur detallar uchun bir xil bo’lgan yoki biridan ikkinchisiga o’tganda ma’lum bir qonuniyat bo’yicha o’zgarib boradigan xatolik",
      "Ishchining aybi bilan sodir bo’ladigan xatolik, ishlov berilayotgan partiyadagi barcha detallar uchun bir xil bo’lgan yoki o’zgarib boradigan xatolik",
      "Kesish kuchlarini katta bo’lib ketishidan sodir bo’lgan xatolik, tayyorlama materiallarini qattiqligidan sodir bo’ladigan xatoliklar",
      "Tayyorlama materialini qattiqligidan sodir bo’ladigan, ishlov berilayotgan partiyadagi barcha detallar uchun bir xil bo’lgan xatolik"
    ],
    "answer": "Partiyadagi barcha zarur detallar uchun bir xil bo’lgan yoki biridan ikkinchisiga o’tganda ma’lum bir qonuniyat bo’yicha o’zgarib boradigan xatolik"
  },
  {
    "id": 53,
    "question": "Mexanik ishlov berishda DMAD tizimini qayishqoqlik deformasiyalanishdan qanday turdagi xatolik kelib chiqadi",
    "options": [
      "Faqat tasodifiy xatolik kelib chiqadi",
      "Umuman xatoliklar kelib chiqmaydi",
      "Qonuniy o’zgaruvchan bo’ladi",
      "Doimiy xatoliklar kelib chiqadi"
    ],
    "answer": "Faqat tasodifiy xatolik kelib chiqadi"
  },
  {
    "id": 54,
    "question": "Bikrligi 3 ta qismda bir xil bo’lgan dastgohda valga ishlov berishda qanday shakl hosil bo’ladi?",
    "options": [
      "Silindrsimon shaklli ko’rinishdagi sirt hosil bo’ladi",
      "Egarsimon va to’lqinsimon shaklli sirt kelib chiqadi",
      "G’ovaksimon shaklli hosil bo’ladi",
      "Bochkasimon shaklli hosil bo’ladi"
    ],
    "answer": "Silindrsimon shaklli ko’rinishdagi sirt hosil bo’ladi"
  },
  {
    "id": 55,
    "question": "Ishga yaroqli dastgohlar bikrligi qanday bo´lishi kerak",
    "options": [
      "20000-40000 N/mm",
      "50000-60000 N/mm",
      "10000-20000 N/mm",
      "60000-90000 N/mm"
    ],
    "answer": "20000-40000 N/mm"
  },
  {
    "id": 56,
    "question": "Bikrlikni o’lchov birligi",
    "options": [
      "N/mm",
      "Kg/m",
      "Sm/kg",
      "M/kg"
    ],
    "answer": "N/mm"
  },
  {
    "id": 57,
    "question": "Beriluvchanlikni o’lchov birligi",
    "options": [
      "mm/N",
      "Kg/m",
      "Sm/kg",
      "N/mm"
    ],
    "answer": "mm/N"
  },
  {
    "id": 58,
    "question": "Tokarlik dastgohni ketingi babkasining shpindelga nisbatan o’qdosh emasligi oqibatida qaysi xatolik hosil bo’ladi?",
    "options": [
      "Konussimonlik",
      "Notekislilik",
      "To’lqinsimonlik",
      "Yuza g’adir-budirligini ortishi"
    ],
    "answer": "Konussimonlik"
  },
  {
    "id": 59,
    "question": "Tokarli dastgohi oldingi babkasidan orqa babkasigacha dastgoh bikrligini kamayib borishi qanday shakl xatoligini keltirib chiqaradi",
    "options": [
      "Konussimonlik",
      "Bochkasimonlik",
      "Egarsimonlik",
      "Yuza g’adir-budirligini ortishi"
    ],
    "answer": "Konussimonlik"
  },
  {
    "id": 60,
    "question": "Tokarli dastgohi oldingi babkasida bikrlik yuqori, ortasida past, orqa babkada bikrlik yuqori bo’lsa qanday shakl xatoligi kelib chiqadi",
    "options": [
      "Bochkasimonlik xatoligi kelib chiqadi",
      "Faqat egarsimonlik xatoligi kelib chiqadi",
      "Faqat konussimonlik xatoligi kelib chiqadi",
      "Yuza g’adir-budirligini ortishi"
    ],
    "answer": "Bochkasimonlik xatoligi kelib chiqadi"
  },
  {
    "id": 61,
    "question": "Tokarli dastgohi oldingi babkasida bikrlik past, ortasida yuqori, orqa babkada bikrlik past qanday shakl xatoligi kelib chiqadi",
    "options": [
      "Egarsimonlik xatoligi kelib chiqadi",
      "Bochkasimonlik xatoligi kelib chiqadi",
      "Faqat konussimonlik xatoligi kelib chiqadi",
      "Yuza g’adir-budirligini ortishi"
    ],
    "answer": "Egarsimonlik xatoligi kelib chiqadi"
  },
  {
    "id": 62,
    "question": "Dastgoh geometrik xatoligi aniklikka",
    "options": [
      "Doimiy tizimli salbiy tasir etadi",
      "Doimiy o’zgaruvchan tasir etadi",
      "Tasir etmaydi.",
      "Tasodifiy ta’sir etadi"
    ],
    "answer": "Doimiy tizimli salbiy tasir etadi"
  },
  {
    "id": 63,
    "question": "Dastgoh bikrligi kattaligi qanday bo’lsa ishlov berilgan detal aniqligi yuqori bo’ladi?",
    "options": [
      "Yuqori bo’lsa sirti ishlov berilgan detal aniqligi yuqori bo’ladi",
      "Kichik bo’lsa ishlov berilgan tayyorlama aniqligi yuqori bo’ladi",
      "O’rta bo’lsa ishlov berilgan tayyorlamani aniqligi yuqori bo’ladi",
      "Detal aniqligiga tasir etmaydi"
    ],
    "answer": "Yuqori bo’lsa sirti ishlov berilgan detal aniqligi yuqori bo’ladi"
  },
  {
    "id": 64,
    "question": "Dastgoh geometrik aniqligi yuqori bo’lsa:",
    "options": [
      "Detalning barcha sirtlariga ishlov berish aniqligi ortadi",
      "Detalga ishlov berishda dastgohni samaradorligi ortadi",
      "Boshida kamayadi, so‘ng ortadi",
      "Muntazam ravishda o‘zgarmaydi"
    ],
    "answer": "Detalning barcha sirtlariga ishlov berish aniqligi ortadi"
  },
  {
    "id": 65,
    "question": "Dastgoh aniqlik sinfini yuqori bo’lishi geometrik noaniqligidan kelib chiqadigan xatoliklarni",
    "options": [
      "Xatoliklarni kamayishiga sabab bo’ladi",
      "Xatoliklarni oshishiga sabab bo’ladi",
      "Boshida oshiradi, so’ngra kamaytiradi",
      "Boshida kamaytiradi, so’ngra oshiradi"
    ],
    "answer": "Xatoliklarni kamayishiga sabab bo’ladi"
  },
  {
    "id": 66,
    "question": "Jilvirlash, yupqa qatlamni yo’nish, frezerlash, razvertkalashda qaysi kvalitet aniqlik olinadi?",
    "options": [
      "7-8 kvalitet aniqlik",
      "8-9 kvalitet aniqlik",
      "5-7 kvalitet aniqlik",
      "3-4 kvalitet aniqlik"
    ],
    "answer": "7-8 kvalitet aniqlik"
  },
  {
    "id": 67,
    "question": "Kesuvchi asbob yeyilishiga quyidagilar ta’sir qiladi",
    "options": [
      "Tayyorlama materiali sirti, kesuvchi asbob va kesish tartiblari",
      "Kesuvchi asbob materiali, vaqt meyori, kesish operatsiyalari tartiblari",
      "Texnologik jarayon loyihasi, vaqt meyori,kesish operatsiyasi tartiblari",
      "Kesish tartiblari belgilanishi va kesuvchi asbobning noaniq o’rnatilishi"
    ],
    "answer": "Tayyorlama materiali sirti, kesuvchi asbob va kesish tartiblari"
  },
  {
    "id": 68,
    "question": "Detalga ishlov berishda kesuvchi asbob yeyilishiga quyidagilar ta’sir qiladi",
    "options": [
      "Kesuvchi asbob, tayyorlama materiali, kesish tartiblari",
      "Kesuvchi asbob materiali va kesish operatsiyalari tartiblari",
      "Tayyorlama materiali va kesish operatsiyalari tartiblari",
      "Kesish tartiblari va kesuvchi asbobning noaniq o’rnatilishi"
    ],
    "answer": "Kesuvchi asbob, tayyorlama materiali, kesish tartiblari"
  },
  {
    "id": 69,
    "question": "Kesuvchi asbob ustivorligi nima",
    "options": [
      "Kesuvchi asbobni charxlashgacha ishlashi vaqti",
      "Kesuvchi asboblarni singungacha ishlashi vaqti",
      "Kesuvchi asbobni bir marta o’rnatilganda ishlash vaqti",
      "Kesuvchi asbobni buzilmasligi vaqti"
    ],
    "answer": "Kesuvchi asbobni charxlashgacha ishlashi vaqti"
  },
  {
    "id": 70,
    "question": "Kesuvchi asbobni qattiqligi ishlov berilayotgan detall qattiqligidan qanchaga katta bo’lishi kerak",
    "options": [
      "Minimum 20% katta bo’lishi kerak",
      "Maximum 25% katta bo’lishi kerak",
      "Maximum 10% gacha katta bo’lishi kerak",
      "Minimum 50% gacha katta bo’lishi kerak"
    ],
    "answer": "Minimum 20% katta bo’lishi kerak"
  },
  {
    "id": 71,
    "question": "Kesib ishlash jarayonida yuza g’adir-budirligini kamaytirish uchun qaysi ishlarni bajarish kerak?",
    "options": [
      "Surish harakati sekinlashtiriladi",
      "Surish harakatini tezlashtiriladi",
      "Kesish chuqurligini kamaytiriladi",
      "Uzatishlar sonini kamaytiriladi"
    ],
    "answer": "Surish harakati sekinlashtiriladi"
  },
  {
    "id": 72,
    "question": "Nima uchun kesuvchi asbobni yeyilishini toza ishlov berishda hisobga olinadi",
    "options": [
      "O’lchamni joizligi minimal bo’lganligi uchun",
      "Yeyilishni aniqlikka ijobiy ta’siri qilishi uchun",
      "O’lchamni joizligi katta bo’lganligi uchun",
      "Yeyilishni aniqlikka umuman ta’siri yo’q"
    ],
    "answer": "O’lchamni joizligi minimal bo’lganligi uchun"
  },
  {
    "id": 73,
    "question": "Detallarning yordamchi teshiklariga qaysi dastgohlarda ishlov beriladi?",
    "options": [
      "Vertikal parmalash, tokarlik dastgohlarida",
      "Gorizontal yo’nib kengaytirish dastgohlarida",
      "Jilvirlash, gorizontal frezalash dastgohlarida",
      "Rezba qirqish, agregatli parmalash dastgohida"
    ],
    "answer": "Vertikal parmalash, tokarlik dastgohlarida"
  },
  {
    "id": 74,
    "question": "EN=E2/L2   formula nimani ifodalaydi",
    "options": [
      "Asbobni nisbiy eyilishi",
      "Kesish yo’li uzunligini",
      "Supportni harakat tezligi",
      "Kesish tezligini"
    ],
    "answer": "Asbobni nisbiy eyilishi"
  },
  {
    "id": 75,
    "question": "Kesuvchi asbobni eyilishini partiyadagi detallarga ishlov berishda kamaytirish uchun tavsiya bering",
    "options": [
      "Avtomatik usulda sozlash kerak",
      "Kesuvchi asbobni almashtirish kerak",
      "Kesuvchi asbobni charxlash kerak",
      "Eyilishni ta’sirini kamaytirib bo’lmaydi"
    ],
    "answer": "Avtomatik usulda sozlash kerak"
  },
  {
    "id": 76,
    "question": "Detallarni (asosiy teshiklariga ishlov berishda) o’rnatishda moslamalarni qaysi elementlaridan foydalaniladi?",
    "options": [
      "Silindrik barmoqli tekis o’rnatish elementlari",
      "Silindrik barmoqli qiyshiq o’rnatish elementlar",
      "Konusli tekis o’rnatish elementlari",
      "Konusli qiyshiq o’rnatish elementlari"
    ],
    "answer": "Silindrik barmoqli tekis o’rnatish elementlari"
  },
  {
    "id": 77,
    "question": "Detalga ishlov berishda asosiy texnologik baza bo’lib nima xizmat qiladi?",
    "options": [
      "Asos tekisligi, teshiklar",
      "Yon yuza va o’q chizig’i",
      "Asosiy teshiklar",
      "Asos tekisligi"
    ],
    "answer": "Asos tekisligi, teshiklar"
  },
  {
    "id": 78,
    "question": "Texnologik tizimning deformatsiyalovchi kuchga qarshilik ko’rsata olish qobilyati nima deb ataladi",
    "options": [
      "Bikrlik",
      "Beriluvchanlik",
      "Mustaxkamlik",
      "Qattiqlik"
    ],
    "answer": "Bikrlik"
  },
  {
    "id": 79,
    "question": "Texnologik tizimning tashqi kuchlar ta’sirida qayishqoq deformasiyalana olish qobilyati nima deb ataladi",
    "options": [
      "Beriluvchanlik",
      "Bikrlik",
      "Mustaxkamlik",
      "Qattiqlik"
    ],
    "answer": "Beriluvchanlik"
  },
  {
    "id": 80,
    "question": "Texnologik tizimning bikrligi tizimdagi qismlarning umumiy sonini kamaytirish texnologik tizimning bikrligiga qanday ta’sir qiladi",
    "options": [
      "Tizimning bikrlik xolati ortadi",
      "Tizimni bikrligiga ta’siri yo’q",
      "Ta’sir qilmaydi",
      "Bikrlik kamayadi"
    ],
    "answer": "Tizimning bikrlik xolati ortadi"
  },
  {
    "id": 81,
    "question": "Texnologik tizimning yig’ish sifatini oshirilganda",
    "options": [
      "Tizimning bikrlik xolati ortadi",
      "Tizimni bikrligiga ta’siri yo’q",
      "Ta’sir qilmaydi",
      "Bikrlik kamayadi"
    ],
    "answer": "Tizimning bikrlik xolati ortadi"
  },
  {
    "id": 82,
    "question": "DMAD tizimini bikrligini quyidagicha oshirish mumkin",
    "options": [
      "Texnologik tizimni asosiy tashkil etuvchilarini bikrligini oshirish",
      "Texnologik tizimni tashkil etuvchilarini avtomatik qayta sozlash",
      "birikmalar tirqishini kattalashtirish",
      "tizimni tashkil etuvchilari sonini ko’paytirish"
    ],
    "answer": "Texnologik tizimni asosiy tashkil etuvchilarini bikrligini oshirish"
  },
  {
    "id": 83,
    "question": "Dastgoh bikrligi kattaligi qanday bo’lsa aniqlikka oshadi?",
    "options": [
      "Dastgoh bikrligi yuqori bo‘lsa",
      "Dastgoh bikrligi kichik bol‘sa",
      "Bikrlik o’rta bol‘sa",
      "Aniqlikka ta’sir etmaydi"
    ],
    "answer": "Dastgoh bikrligi yuqori bo‘lsa"
  },
  {
    "id": 84,
    "question": "Moslamaga tayyorlamani o’rnatishdagi xatolikni qanday tashkil etuvchilari bor",
    "options": [
      "Moslama xatoligi, siqish xatoligi, asoslash xatoligi",
      "Moslama xatoligi, o’lchash xatoligi, asoslash xatoligi",
      "Dastgoh xatoligi va asoslash xatoligi",
      "Moslama xatoligi va o’lchash xatoligi"
    ],
    "answer": "Moslama xatoligi, siqish xatoligi, asoslash xatoligi"
  },
  {
    "id": 85,
    "question": "Tayyorlamani siqish xatoligiga qanday omillar ta’sir ko’rsatadi",
    "options": [
      "qo’yilgan kuchning yo’nalishi va doimiyligi, yuza sifati",
      "qo’yilgan kuchning doimiyligi, moslamaning xatoligi",
      "qo’yilgan kuchning kattaligi, kesuvchi asbobni xatoligi",
      "o’lchash xatoligi va qo’yilgan kuchning yo’nalishi"
    ],
    "answer": "qo’yilgan kuchning yo’nalishi va doimiyligi, yuza sifati"
  },
  {
    "id": 86,
    "question": "Tayyorlamaga mexanik ishlov berish aniqligi",
    "options": [
      "kamayishida mashina yaxshi ishlaydi",
      "boshida yomon, so‘ng yaxshi ishlaydi",
      "oshishida mashina zo’riqib ishlaydi",
      "mashina qismlari tez yeyiladi"
    ],
    "answer": "kamayishida mashina yaxshi ishlaydi"
  },
  {
    "id": 87,
    "question": "Metall qirquvchi dastgohni o’lchamga sozlashda qanday turdagi xatolik kelib chiqadi",
    "options": [
      "Tasodifiy xatolik kelib chiqadi",
      "Doimiy xatolik kelib chiqadi",
      "Doimiy qonuniy o’zgaruvchan",
      "Ham doimiy, ham tasodifiy"
    ],
    "answer": "Tasodifiy xatolik kelib chiqadi"
  },
  {
    "id": 88,
    "question": "Kesuvchi asbobni noto’g’ri tayyorlashdan qanday turdagi xatolik kelib chiqadi",
    "options": [
      "siklli va doimiy tizimli",
      "Doimiy xatolik kelib chiqadi",
      "Doimiy qonuniy o’zgaruvchan",
      "ham doimiy, ham tasodifiy"
    ],
    "answer": "siklli va doimiy tizimli"
  },
  {
    "id": 89,
    "question": "Harakatlanmayotgan dastgohda kesuvchi asbobni turli xil kalibrlar va etalonlar yordamida o’rnatish nima deb ataladi",
    "options": [
      "Statik usulda rostlash va sozlash",
      "Ishchi kalibr yordamida tekshirish",
      "Universal o’lchov asbobida tekshirish",
      "Dinanik va static usulda o’rnatish"
    ],
    "answer": "Statik usulda rostlash va sozlash"
  },
  {
    "id": 90,
    "question": "Detalga mexanik ishlov berishdagi aniqlikka DMAD texnologik tizimining issiqlik deformatsiyasini ta’sirini kamaytirish uchun",
    "options": [
      "Dastgohni birlamchi to’liq qizdirish kerak",
      "Dastgohni birlamchi qizdirish shart emas",
      "Dastgoh aniqlikka ta’sir etmaydi",
      "Aniqlik va issiqlik orasida bog’liqlik yo’q"
    ],
    "answer": "Dastgohni birlamchi to’liq qizdirish kerak"
  },
  {
    "id": 91,
    "question": "O’rnatish asosi nechta erkinlik darajasini cheklaydi?",
    "options": [
      "3",
      "4",
      "8",
      "5"
    ],
    "answer": "3"
  },
  {
    "id": 92,
    "question": "Asoslash xatoligi qachon kelib chiqadi",
    "options": [
      "Texnologik va o’lchov asoslari mos kelmaganda",
      "Texnologik va konstruktiv asoslar mos kelmaganda",
      "Texnologik asos mos kelmaganda",
      "Konstruktiv asoslar mos kelganda"
    ],
    "answer": "Texnologik va o’lchov asoslari mos kelmaganda"
  },
  {
    "id": 93,
    "question": "O’lchov asosi nima?",
    "options": [
      "Tayyorlama va o’lchov qurilmasini nisbiy holatini aniqlovchi asos",
      "Loyihalash jarayonida detalning nisbiy holatini aniqlaydigan asos",
      "Tayyorlamani holatini belgilovchi asos",
      "Moslamani tayyorlamaga tegib turadigan yuzalari"
    ],
    "answer": "Tayyorlama va o’lchov qurilmasini nisbiy holatini aniqlovchi asos"
  },
  {
    "id": 94,
    "question": "O’lchov qurilmasi va tayyorlamaning nisbiy holatini aniqlovchi asos nima?",
    "options": [
      "O’lchov asosi",
      "Texnologik asos",
      "Konstruktiv asos",
      "Tayyorlamani holatini belgilovchi asos"
    ],
    "answer": "O’lchov asosi"
  },
  {
    "id": 95,
    "question": "Asoslashdan maqsad",
    "options": [
      "ish unumdorligini oshirish",
      "ishlov berish turini tanlash",
      "moslamani to’g’ri tanlash",
      "ishlov berish aniqligini ta’minlash"
    ],
    "answer": "ish unumdorligini oshirish"
  },
  {
    "id": 96,
    "question": "Asoslash nima?",
    "options": [
      "Tayyorlamaga tanlab olingan koordinata tizimiga nisbatan talab etilgan holatni berish",
      "Tayyorlamani mexanik ishlov berish jarayonida kerakli erkinlik darajalarini cheklash",
      "Tayyorlamani mexanik ishlov berish uchun moslamaga siqib mahkamlash",
      "Tayyorlamaga koordinata o’qiga nisbatan talab etilgan holatini belgilash"
    ],
    "answer": "Tayyorlamaga tanlab olingan koordinata tizimiga nisbatan talab etilgan holatni berish"
  },
  {
    "id": 97,
    "question": "Moslamaga tayyorlamani o’rnatishda qanday masalalar xal qilinadi",
    "options": [
      "Erkinlik darajasiga cheklov qo’yish, mahkamlash, o’rnatish, asoslash",
      "Mahkamlash, o’rnatish, o’lchov ishlarini bajarish, qirindi qirqish",
      "O’lchov ishlarini bajarish, qirindi qirqish, o’rnatish va mahkamlash",
      "Dastgohni yurgizishga tayyorlash, asoslash, o’rnatish"
    ],
    "answer": "Erkinlik darajasiga cheklov qo’yish, mahkamlash, o’rnatish, asoslash"
  },
  {
    "id": 98,
    "question": "Fazoda jism nechta erkinlik darajasiga ega",
    "options": [
      "6",
      "9",
      "8",
      "15"
    ],
    "answer": "6"
  },
  {
    "id": 99,
    "question": "Fazoda jism nechta ilgarilanma va aylanma harakatlarga ega bo’ladi",
    "options": [
      "3 va 3",
      "6 va 8",
      "2 va 4",
      "5 va 5"
    ],
    "answer": "3 va 3"
  },
  {
    "id": 100,
    "question": "Asos nima?",
    "options": [
      "Tayyorlamaga tegishli omil bo‘lgan va asoslash uchun qo’llaniladigan yuza yoki shunday funksiyani bajaruvchi o’q va nuqtalar",
      "Tanlab olinadigan moslamaning o’rnatish elementlarining unga detalni mahkamlash uchun xizmat qiladigan sirtlari va yuzalari",
      "Tayyorlamaga tegishli bo’lmagan yuza yoki shunday funksiyani bajaruvchi o’q, tushiniladi",
      "Metall qirquvchi dastgohning tayyorlamani mahkamlash uchun xizmat qiladigan moslamasining yuzalari, sirtlari va nuqtalari"
    ],
    "answer": "Tayyorlamaga tegishli omil bo‘lgan va asoslash uchun qo’llaniladigan yuza yoki shunday funksiyani bajaruvchi o’q va nuqtalar"
  },
  {
    "id": 101,
    "question": "Qanday elementlar asos bo’lib xizmat qiladi",
    "options": [
      "O’q, yuza, nuqta",
      "Val, teshik, yuza",
      "Sirt, shponka",
      "Nuqta, teshik, vint"
    ],
    "answer": "O’q, yuza, nuqta"
  },
  {
    "id": 102,
    "question": "Texnologik asos-",
    "options": [
      "Bu tayyorlamaga xatosiz ishlov berish uchun uning kesuvchi asbobga nisbatan holatini aniqlaydigan asosdir",
      "Bu mexanik ishlov berishda detalning dastgoh shpindeliga nisbatan joylashish holatini aniqlaydigan asosdir",
      "Bu tayyorlama yoki tayyorlangan maxsulot sifatini baholashga xizmat qiladigan asosiy asosdir",
      "Bu mexanik ishlov berishda detalning dastgoh moslamasiga nisbatan holatini aniqlaydigan asosdir"
    ],
    "answer": "Bu tayyorlamaga xatosiz ishlov berish uchun uning kesuvchi asbobga nisbatan holatini aniqlaydigan asosdir"
  },
  {
    "id": 103,
    "question": "Loyiha asos bu-",
    "options": [
      "Bu detal yoki uzellarning mashinadagi holatini aniqlaydigan asosdir",
      "Bu ishlov berish jarayoni uchun detalni holatini aniqlaydigan asosdir",
      "Bu tayyorlama va maxsulot sifatini baholaydi",
      "Bu tayyorlamaning holatini aniqlaydigan asos"
    ],
    "answer": "Bu detal yoki uzellarning mashinadagi holatini aniqlaydigan asosdir"
  },
  {
    "id": 104,
    "question": "Olti nuqta qoidasini izohlang",
    "options": [
      "Har bir jismning fazodagi 6 ta erkinlik darajasiga cheklov qo’yiladi",
      "Har bir jism koordinata tizimidagi 3ta qo’zg’almas nuqtaga asoslanadi",
      "Erkinlik darajasini yo’qotish uchun nuqtalarga asoslanadi",
      "Har bir jism erkinlik darajasidan faqat 4 ta cheklanish kerak"
    ],
    "answer": "Har bir jismning fazodagi 6 ta erkinlik darajasiga cheklov qo’yiladi"
  },
  {
    "id": 105,
    "question": "Yo’naltiruvchi asos nechta erkinlik darajasini cheklaydi",
    "options": [
      "3ta",
      "2ta",
      "8ta",
      "4ta"
    ],
    "answer": "3ta"
  },
  {
    "id": 106,
    "question": "Detallarning erkinlik darajasini cheklanishi bo’yicha texnologik asos nechaga bo’linadi",
    "options": [
      "3",
      "6",
      "9",
      "5"
    ],
    "answer": "3"
  },
  {
    "id": 107,
    "question": "Detalning erkinlik darajasini cheklashga ko’ra qanday asoslar bor",
    "options": [
      "O’rnatish, yo’naltiruvchi, tayanch asoslar",
      "O’rnatish, yo’naltiruvchi, o’lchov asoslar",
      "Yo’naltiruvchi, tayanch asoslar",
      "Tayanch asos, o’rnatish asoslar"
    ],
    "answer": "O’rnatish, yo’naltiruvchi, tayanch asoslar"
  },
  {
    "id": 108,
    "question": "Yordamchi asos nima",
    "options": [
      "Asoslashda qo’shimcha ravishda kiritiladigan asos",
      "Asoslashda moslama holatini aniqlaydigan asosdir",
      "Detalni maxkamlash sifatini baholaydi",
      "Detalning holatini aniqlaydigan asosdir"
    ],
    "answer": "Asoslashda qo’shimcha ravishda kiritiladigan asos"
  },
  {
    "id": 109,
    "question": "Yashirin asos nima",
    "options": [
      "Tassavvurdagi, fikran sinash uchun o’tkaziladigan asos",
      "Ishlov berish uchun detal holatini fikran aniqlaydigan asos",
      "Asoslashda qo’shimcha ravishda kiritiladigan asos",
      "Asoslashda moslama holatini aniqlaydigan asosdir"
    ],
    "answer": "Tassavvurdagi, fikran sinash uchun o’tkaziladigan asos"
  },
  {
    "id": 110,
    "question": "Detalga mexanik ishlov berishda, o’lchov ishlarini bajarish uchun hisob boshi bo’lgan sirt, chiziq yoki nuqta?",
    "options": [
      "O’lchash asosiga tegishli",
      "Yordamchi sozlovchi asos",
      "Kontakt asos",
      "Yordamchi asos"
    ],
    "answer": "O’lchash asosiga tegishli"
  },
  {
    "id": 111,
    "question": "Sozlovchi asosga nisbatan o’lcham olishda tayyorlamani mahkamlash xatoligi o’lcham aniqligiga ta’sir qiladimi?",
    "options": [
      "Ta’sir qiladi",
      "Ta’siri yo’q",
      "Sozlovchi asosga nisbatan o’lcham hisobga olinmaydi",
      "Mahkamlash xatoligi olcham aniqligiga bog’liq emas"
    ],
    "answer": "Ta’sir qiladi"
  },
  {
    "id": 112,
    "question": "ΔE ≤ TD sharti bajarilsa, ishlov berish aniqligi",
    "options": [
      "Ta’minlanmaydi",
      "Ortadi",
      "O‘zgarmaydi",
      "Pasayadi"
    ],
    "answer": "Ta’minlanmaydi"
  },
  {
    "id": 113,
    "question": "Dastgohning yeyilishidan kelib chiqadigan xatoliklar",
    "options": [
      "Xatolik tizimli strukturaviy bo’ladi",
      "Doimiy xatolik bo’ladi",
      "Tizimli va tasodifiy xatolik bo’ladi",
      "Tasodifiy xatolik bo’ladi"
    ],
    "answer": "Xatolik tizimli strukturaviy bo’ladi"
  },
  {
    "id": 114,
    "question": "Biror detal aniqligini tekshirishni statistika usulida qanday qonunlardan foydalaniladi",
    "options": [
      "Gauss, Simpson, Rele",
      "Rokvell, Rele, Brinell",
      "Simson, Gnidenko",
      "Rokvell, Poldi"
    ],
    "answer": "Gauss, Simpson, Rele"
  },
  {
    "id": 115,
    "question": "Mexanik ishlov berishda aniqlikka ta’sir ko’rsatadigan omillarni ko’rsating",
    "options": [
      "DMAD tizimining xaqiqiy qayishqoq deformasiyasi, DMAD tizimining issiqlik deformasiyasi, kesuvchi asbobning yeyilishi",
      "DMAD tizimi issiqlik deformasiyasi, tsexda dastgohlarning o’rnatilish tartibi, metall qirqish dastgohlarining kinematikasi",
      "Kesuvchi asbob yeyilishi, DMAD tizimini sozlash xatoligi, ishchining malakasi",
      "Kesuvchi asbob noto’g’ri charxlanishi, DMAD tizimini qayishqoq deformasiyasi"
    ],
    "answer": "DMAD tizimining xaqiqiy qayishqoq deformasiyasi, DMAD tizimining issiqlik deformasiyasi, kesuvchi asbobning yeyilishi"
  },
  {
    "id": 116,
    "question": "Bugungi zamonaviy sozlangan dastgohlarda tayyorlamaga mexanik ishlov berishda (7-8 kvalitet) o’lchamlarning eyilishi qaysi qonunga to’g’ri keladi",
    "options": [
      "Gauss qonuni",
      "Simson qonuni",
      "Fisher qonuni",
      "Matalin qonuni"
    ],
    "answer": "Gauss qonuni"
  },
  {
    "id": 117,
    "question": "Qanday ko’rsatkichlar bilan ishlov berilgan yuza notekisliklari baholanadi",
    "options": [
      "To´lqinsimonlik, makrogeometrik notekisliklar, mikrogeometirik notekisliklar",
      "Notekisliklar, mexanik qirqish dastgohi tezligi, tizimni issiqlik deformatsiyasi",
      "Mikrogeometirik notekisliklar, kesuvchi asbobni o’rnatish aniqligi",
      "To´lqinsimonlik , konussimonlik, bochkasimonlik, egarsimonlik"
    ],
    "answer": "To´lqinsimonlik, makrogeometrik notekisliklar, mikrogeometirik notekisliklar"
  },
  {
    "id": 118,
    "question": "Mexanik ishlov berilgan yuza sifati qanday ko’rsatkichlar bilan baholanadi",
    "options": [
      "Yuzaning mexanik xossalari hamga yuzaning g’adir-budirligi xususiyati bilan",
      "Yuza g’adir-budirligi va kesuvchi asbobni  o’rnatish aniqligi bilan baholanadi",
      "Yuzalarni texnologik  jihatlarii va ishlov berish aniqligi bo’yicha",
      "Yuzani kimyoviy strukturasi va yuzani texnologik xossalari bilan"
    ],
    "answer": "Yuzaning mexanik xossalari hamga yuzaning g’adir-budirligi xususiyati bilan"
  },
  {
    "id": 119,
    "question": "Dastgohlarning aniqligi mexanik ishlov berishning qaysi sifatlariga ta’sir etadi?",
    "options": [
      "Detalning sirt sifati va ishlov berish aniqligiga",
      "Detal yuzasining fizik-mexanik xususiyatlariga",
      "Yuzalarni texnologik  jihatlarii va ishlov berish aniqligi bo’yicha",
      "Yuzani kimyoviy strukturasi va yuzani texnologik xossalari bilan"
    ],
    "answer": "Detalning sirt sifati va ishlov berish aniqligiga"
  },
  {
    "id": 120,
    "question": "Quyidagilardan qaysilar yuza sifatiga ta’sir etadi",
    "options": [
      "Tayyorlama materiali, yo’nish usuli va kesish tartiblari",
      "Yuzaning kimyoviy xossalari va o’lchov asbobi aniqligi",
      "Yuzaning texnologik xossalari, kesish chuqurligi, tezligi",
      "Kesish tartiblari va o’lchov asbobining aniqligi"
    ],
    "answer": "Tayyorlama materiali, yo’nish usuli va kesish tartiblari"
  },
  {
    "id": 121,
    "question": "Kesish tezligini ortirish yuza gadir-budirligini",
    "options": [
      "sezilarli kamaytiradi",
      "anchaga oshiradi",
      "ta’sir etmaydi",
      "bog’liqlik yo’q"
    ],
    "answer": "sezilarli kamaytiradi"
  },
  {
    "id": 122,
    "question": "Bikrlik DMAD tizimida kamaysa yuza g’adir-budirligi",
    "options": [
      "Ko’payadi",
      "Susayadi",
      "Ta’sir etmaydi",
      "Bog’liqlik yo’q"
    ],
    "answer": "Ko’payadi"
  },
  {
    "id": 123,
    "question": "Detal yuzasi g’adir-budurligini kamaytiruvchi omil",
    "options": [
      "Moylash -sovutuvchi tizimni ishlatilishi",
      "Yuzaning texnologik xossasini yaxshilash",
      "Yuzaning kimyoviy xossalari yaxshilash",
      "Issiqik va deformasiyalar ta’sirini kamaytirish"
    ],
    "answer": "Moylash -sovutuvchi tizimni ishlatilishi"
  },
  {
    "id": 124,
    "question": "Nechta g’adir budurlik sinfi mavjud",
    "options": [
      "14",
      "15",
      "20",
      "12"
    ],
    "answer": "14"
  },
  {
    "id": 125,
    "question": "Tokarlik ishlov berishda surish  kattaligini  oshirish  yuza g’adir-budurligini",
    "options": [
      "Ko’paytiradi",
      "Susaytiradi",
      "Ta’sir etmaydi",
      "Oshirmaydi"
    ],
    "answer": "Ko’paytiradi"
  },
  {
    "id": 126,
    "question": "Eng silliq yuza nechanchi g’adir-budurlik sinfiga kiradi",
    "options": [
      "14",
      "34",
      "91",
      "11"
    ],
    "answer": "14"
  },
  {
    "id": 127,
    "question": "Detalning ishlov berilgan yuzasi fizik-mexanik xossasini belgilovchi asosiy ko’rsatkich",
    "options": [
      "Qoldiq kuchlanishni to’planishi",
      "Yuzani g’adir budurlik darajasi",
      "O’lcham aniqligi",
      "Hech qanday ko’rsatkich yo’q"
    ],
    "answer": "Qoldiq kuchlanishni to’planishi"
  },
  {
    "id": 128,
    "question": "G’adir-budurlikni kamaytirish uchun tokarli ishlov berishda",
    "options": [
      "Surishni kamaytirish, dastgoh tezligini oshirish kerak",
      "Surishni oshirish yoki support tezligini oshirish kerak",
      "Surishni kamaytirish, tezlikni kamaytirish kerak",
      "Surishni oshirish yoki tezlikni kamaytirish kerak"
    ],
    "answer": "Surishni kamaytirish, dastgoh tezligini oshirish kerak"
  },
  {
    "id": 129,
    "question": "Aniqlikni va unumdorlikni oshirishdagi qarama-qarshilikni qanday hal qilish mumkin",
    "options": [
      "Dastgohda tayyorlamaga ishlov berilayotganda o’lchash nazoratini avtomatlashtirish",
      "Konstruktorlik yo’li bilan va kesish jarayonlarida support tezligini oshirish yo’li bilan",
      "Kalibrdan foydalanish bilan va surish qiymatini oshirish yo’li bilan",
      "Dastgohlarni qayta sozlash va kesish chuqurligini oshirish yo’li bilan"
    ],
    "answer": "Dastgohda tayyorlamaga ishlov berilayotganda o’lchash nazoratini avtomatlashtirish"
  },
  {
    "id": 130,
    "question": "Kesuvchi asbobning uchidagi radiusini kattalashtirish yuza g’adir-budirligini",
    "options": [
      "Sezilarli kamaytiradi",
      "Anchagina oshiradi",
      "Oshirmaydi",
      "Ta’sir etmaydi"
    ],
    "answer": "Sezilarli kamaytiradi"
  },
  {
    "id": 131,
    "question": "Maksimal tarzda tayyorlama o’lchamlarini detal o’lchamlariga yaqin olish",
    "options": [
      "Maqsadga muvofiq ko’riladi",
      "Maqsadga muvofiq emas",
      "Detal o’lchamini olish oson bo’ladi",
      "Tayyorlama o’lchami detal o’lchamidan katta farq qilishi kerak"
    ],
    "answer": "Maqsadga muvofiq ko’riladi"
  },
  {
    "id": 132,
    "question": "Qo’yim nima",
    "options": [
      "Yuza sifatini yoki kerakli o’lchamni olish maqsadida olib tashlanadigan qatlam",
      "Detal sirtlarini fizik-mexanik xossalarini o’zgartirishda ishlov beriladiganqatlam",
      "Tayyorlama yuzalarini tozalash maqsadida olib tashlanadigan qatlam",
      "Tayyorlama xossasini o’zgartirish maqsadida olib tashlanadigan qatlam"
    ],
    "answer": "Yuza sifatini yoki kerakli o’lchamni olish maqsadida olib tashlanadigan qatlam"
  },
  {
    "id": 133,
    "question": "Mashinasozlikda qo’yimni qaysi usulda aniqlash mumkin",
    "options": [
      "Tajriba va statistika usuli, hisoblash va tahlil qilish usuli",
      "O’lchashlar usuli, dastgohni kesish tezligini oshirish usuli",
      "Statistika usuli, o’lchovni aniq bajarish usuli",
      "Saralash usuli, tajriba va statistika usuli"
    ],
    "answer": "Tajriba va statistika usuli, hisoblash va tahlil qilish usuli"
  },
  {
    "id": 134,
    "question": "Faqat yuza sifati va kerakli o’lchamni olish maqsadida olib tashlanadigan qatlam nima deb ataladi",
    "options": [
      "Qo’yim",
      "Taxlam",
      "Sirt",
      "Yuza"
    ],
    "answer": "Qo’yim"
  },
  {
    "id": 135,
    "question": "Detalga ishlov berishda operatsiyalararo qo’yim ma’nosi",
    "options": [
      "Qo’yimni operatsiyalar tarkibida o’tishlardagi kattaligiga bo’linadi",
      "Bitta operatsiyaga belgilangan qo’yim boshqasiga ham belgilanadi",
      "Operatsiyalar soniga qarab belgilanadi",
      "Qo’yim kattaligi keragidan katta olinadi"
    ],
    "answer": "Qo’yimni operatsiyalar tarkibida o’tishlardagi kattaligiga bo’linadi"
  },
  {
    "id": 136,
    "question": "Maksimal qo’yim qanday aniqlanadi (hisobiy analitik usulda)",
    "options": [
      "O’tishda o’lchamni keyingi joizligini hisobga olgan holda",
      "Maksimal qo’yimdan minimal qo’yimlarni ayrilgan holda",
      "Detalning o’lchamlarini hisobga olgan holda",
      "Ishchining ish malakasini hisobga olgan holda"
    ],
    "answer": "O’tishda o’lchamni keyingi joizligini hisobga olgan holda"
  },
  {
    "id": 137,
    "question": "Texnologik jarayonni loyihalashdan asosiy maqsad nima",
    "options": [
      "Detalni  tayyorlashda xarajati jihatdan arzon bo’lgan ish uslubini qo’llash",
      "Detalni tayyorlashda ishlashda iqtisodiy qulay bo’lgan ish uslubini qo’llash",
      "Detalni tayyorlashda texnologik jarayonni loyihalash shart emas",
      "Mavjud texnologik vositalardan keraklilarini tanlab olish"
    ],
    "answer": "Detalni  tayyorlashda xarajati jihatdan arzon bo’lgan ish uslubini qo’llash"
  },
  {
    "id": 138,
    "question": "Texnologik jarayonni loyihalashda qanday talabga rioya qilmoq kerak",
    "options": [
      "Texnik  va iqtisodiy",
      "Texnologik",
      "Ishchini malakasi",
      "Korxona quvvati"
    ],
    "answer": "Texnik  va iqtisodiy"
  },
  {
    "id": 139,
    "question": "Texnologik asoslar necha xil bo’ladi",
    "options": [
      "Toza va xomaki",
      "O’rnatish va mahkamlash",
      "Ishlov berilmagan",
      "Ishlov berilgan"
    ],
    "answer": "Toza va xomaki"
  },
  {
    "id": 140,
    "question": "Ishlov berish tartibi nima",
    "options": [
      "Detalni tayyorlashda lozim operasiyalar ketma-ketligini tayinlash",
      "Detallarni tayyorlashda kesish tartiblarini ketma-ketligini tayinlash",
      "Detalni tayyorlashda kesib ishlash",
      "Ishlov berish tartibi texnologik jarayondir"
    ],
    "answer": "Detalni tayyorlashda lozim operasiyalar ketma-ketligini tayinlash"
  },
  {
    "id": 141,
    "question": "Detalga ishlov berishda dastgoh qanday tanlanadi",
    "options": [
      "Ishlab chiqarish turi, detal o’lchami, yuza sifati va unumdorligiga qarab tanlanadi",
      "Detalga ishlov berishda operasiyalar ketma-ketligiga va detallar o’lchamiga qarab",
      "Detalni ishlashda qulay bo’lgan dastgohga qarab  tanlanadi",
      "Detalga ishlov berishda dastgoh tanlash muxim emas"
    ],
    "answer": "Ishlab chiqarish turi, detal o’lchami, yuza sifati va unumdorligiga qarab tanlanadi"
  },
  {
    "id": 142,
    "question": "Seriyali ishlab chiqarishda asosan qanday moslamalar qo’llaniladi",
    "options": [
      "Universal-sozlanuvchi (RNG) va  universal-yigma  (RSP) moslamalar",
      "Universal-sozlanuvchi (PNG), iskanjali va to’rt kulachokli moslamalar",
      "Patron, bo’lish kallagi va pnevmatik uzatmali moslamalar",
      "Kulachokli, bo’lish kallagili va gidravlik uzatmali moslamalar"
    ],
    "answer": "Universal-sozlanuvchi (RNG) va  universal-yigma  (RSP) moslamalar"
  },
  {
    "id": 143,
    "question": "Kesuv asbobini tanlash nimaga bog’liq",
    "options": [
      "Asbob materiali, strukturaviy tuzilishi, operasya turlari va sirt sifatiga bog’liq",
      "Asbobning narxiga, operasyalar soniga, yuza to’qinsimonligi sifatiga bog’liq",
      "Asbobning o’lchamiga operasyalar tartibiga va sirt sifatiga bog’liq",
      "Asbobning materialiga operasyalar tartibiga va sirt sifatiga bog’liq"
    ],
    "answer": "Asbob materiali, strukturaviy tuzilishi, operasya turlari va sirt sifatiga bog’liq"
  },
  {
    "id": 144,
    "question": "Paxta sanoati korxonalarida qanday jarayon bajariladi?",
    "options": [
      "Chigitli paxta qabul qilinadi, g`aramlanadi, tashiladi, quritiladi, iflosliklardan tozalanadi va jinlanadi",
      "Presslangan tola titiladi; savalanadi; aralshma xosil qilinadi; taralanadi; pilik xosil qilinadi; pilikli pilta, piltadan ip xosil qilinadi",
      "Ipdan gazlama to’qiladi; gazlama pardozlanadi, bo’yaladi",
      "Gazlama va mateirallar  bichiladi; kiyim-kechaklar tikiladi; dazmollanadi; oyoq kiyimlari tayyorlanadi va boshq"
    ],
    "answer": "Chigitli paxta qabul qilinadi, g`aramlanadi, tashiladi, quritiladi, iflosliklardan tozalanadi va jinlanadi"
  },
  {
    "id": 145,
    "question": "Yigirish korxonalarida qanday jarayon bajariladi?",
    "options": [
      "Shibbalangan tola titiladi; savalanadi; aralshma xosil qilinadi; taralanadi; pilik xosil qilinadi; pilikdan pilta, piltadan ip xosil qilinadi",
      "Paxta qabul qilinadi, g`aramlanadi, tashiladi, quritiladi, iflosliklardan tozalanadi va jinlanadi",
      "Ipdan gazlama to’qiladi; gazlama pardozlanadi, bo’yaladi",
      "Gazlama va mateirallar  bichiladi; kiyim-kechaklar tikiladi; dazmollanadi; oyoq kiyimlari tayyorlanadi va boshq"
    ],
    "answer": "Shibbalangan tola titiladi; savalanadi; aralshma xosil qilinadi; taralanadi; pilik xosil qilinadi; pilikdan pilta, piltadan ip xosil qilinadi"
  },
  {
    "id": 146,
    "question": "To’quv  korxonalarida qanday jarayon bajariladi?",
    "options": [
      "Iplardan gazlama to’qiladi; gazlama pardozlanadi, bo’yaladi",
      "Presslangan tola titiladi; savalanadi; aralshma xosil qilinadi; taralanadi; pilik xosil qilinadi; pilikdan pilta, piltadan ip xosil qilinadi",
      "Paxta qabul qilinadi, g`aramlanadi, tashiladi, quritiladi, iflosliklardan tozalanadi va jinlanadi",
      "Gazlama va mateirallar  bichiladi; kiyim-kechaklar tikiladi; dazmollanadi; oyoq kiyimlari tayyorlanadi va boshq"
    ],
    "answer": "Iplardan gazlama to’qiladi; gazlama pardozlanadi, bo’yaladi"
  },
  {
    "id": 147,
    "question": "Tikuvchilik korxonalarida qanday jarayon bajariladi?",
    "options": [
      "Mato va mateirallar  bichiladi; kiyim-kechaklar tikiladi; dazmollanadi; oyoq kiyimlari tayyorlanadi va boshq",
      "Ipdan gazlama to’qiladi; gazlama pardozlanadi, bo’yaladi",
      "Presslangan tola titiladi; savalanadi; aralshma xosil qilinadi; taralanadi; pilik xosil qilinadi; pilikdan pilta, piltadan ip xosil qilinadi",
      "Paxta qabul qilinadi, g`aramlanadi, tashiladi, quritiladi, iflosliklardan tozalanadi va jinlanadi"
    ],
    "answer": "Mato va mateirallar  bichiladi; kiyim-kechaklar tikiladi; dazmollanadi; oyoq kiyimlari tayyorlanadi va boshq"
  },
  {
    "id": 148,
    "question": "Paxta quritgichlarining vazifalarini ayting?",
    "options": [
      "Texnologik namlikkacha quritish",
      "Paxtani quritish jarayoni uzluksiz, namlikni ajratish rostlanuvchan, quritish bir tekisligi yuqori darajada bo’lishi kerak",
      "Mayda va yirik iflosliklar va mineral (ma’dan) qo’shilmalardan tozalash",
      "Ifloslanganliklarni miqdoriy baholash"
    ],
    "answer": "Texnologik namlikkacha quritish"
  },
  {
    "id": 149,
    "question": "Paxta quritgichlariga qo’yiladigan texnologik talablarini ayting?",
    "options": [
      "Quritish jarayoni uzluksiz, namlikni ajratish rostlanuvchan, quritish bir tekisligi yuqori darajada bo’lishi kerak",
      "Qayta ishlashgacha namlikkacha quritish",
      "Mayda va yirik iflosliklar va mineral (ma’dan) qo’shilmalardan tozalash",
      "Ifloslanganliklarni miqdoriy baholash"
    ],
    "answer": "Quritish jarayoni uzluksiz, namlikni ajratish rostlanuvchan, quritish bir tekisligi yuqori darajada bo’lishi kerak"
  },
  {
    "id": 150,
    "question": "Paxtada qanday iflosliklar mavjudligini ayting?",
    "options": [
      "Mayda, yirik iflosliklar",
      "Mayda va o’rta",
      "Yirik va o’rta",
      "Faqat Mayda"
    ],
    "answer": "Mayda, yirik iflosliklar"
  },
  {
    "id": 151,
    "question": "Yirik ifloslik tozalagichlar turini ayting?",
    "options": [
      "Ko’p bosqichli va bir bosqichli",
      "Paxta tozalash korxonalari va paxta tayyorlash maskanlari",
      "Mashinada ishlayotgan operator tomonidan qo’lda bajariladigan va maxsusboshqaruvchi qurilma yordamida avtomatik bajariladigan",
      "Bir marta va ko’p martali ta’sir qiluvchi."
    ],
    "answer": "Ko’p bosqichli va bir bosqichli"
  },
  {
    "id": 152,
    "question": "Yirik iflosliklardan tozalash qurilmalari qaysi korxonalarda ishlatiladi?",
    "options": [
      "Chigitli paxtani tozalash korxonalarida",
      "Yigiruv korxonalarida",
      "To’quv korxonalarida",
      "Paxtani tayyorlash maskanlarida"
    ],
    "answer": "Chigitli paxtani tozalash korxonalarida"
  },
  {
    "id": 153,
    "question": "Yirik ifloslik tozalagichlarni paxta bilan taminlanganligini bajarish usuliga qarab turini ayting?",
    "options": [
      "Operator tomonidan qo’lda bajariladigan va maxsusboshqaruvchi qurilma yordamida avtomatik bajariladigan",
      "Paxta tozalash korxonalari va paxta tayyorlash maskanlari",
      "Bir bosqichli va ko’p bosqichli",
      "Bir marta va ko’p martali ta’sir qiluvchi"
    ],
    "answer": "Operator tomonidan qo’lda bajariladigan va maxsusboshqaruvchi qurilma yordamida avtomatik bajariladigan"
  },
  {
    "id": 154,
    "question": "Yirik ifloslik tozalagichlarni asosiy ishchi organning paxtaga ta’sir qilishi karraligi bo’yicha turini ayting?",
    "options": [
      "ko’p martali",
      "bir martali",
      "Uch martali",
      "To’rt martali"
    ],
    "answer": "ko’p martali"
  },
  {
    "id": 155,
    "question": "Paxta quritgichlariga qo’yiladigan texnologik talablarini ayting?",
    "options": [
      "Tola va chigit me`yordan ortiq qizimasligini ta’minlash",
      "Paxtani me`yordan ortiq qizishini ta’minlash",
      "Mexanik shikastlanmasligini ta’minlash",
      "Tolalarni buralib qolmasligini ta’minlash"
    ],
    "answer": "Tola va chigit me`yordan ortiq qizimasligini ta’minlash"
  },
  {
    "id": 156,
    "question": "Paxtaning iflosligini kelib chiqishiga qarab turlarini ayting?",
    "options": [
      "Minerallar va organik birikmalardan iborat",
      "Faqat minerallardan iborat",
      "Faqat organik birikmalardan iborat",
      "Mineral va organik hamda yot jismlardan iborat"
    ],
    "answer": "Minerallar va organik birikmalardan iborat"
  },
  {
    "id": 157,
    "question": "Lintrerlar nimaga kerak?",
    "options": [
      "Chigit sirtidagi kalta tolalarni ajratib olish uchun",
      "Chigitlardagi uzun tolalarni ajratib olish uchun",
      "Paxtani jinlash uchun",
      "Chigitlarning sirtidagi tolalarni tarash uchun"
    ],
    "answer": "Chigit sirtidagi kalta tolalarni ajratib olish uchun"
  },
  {
    "id": 158,
    "question": "Eskiz loyihalash nima?",
    "options": [
      "Texnik loyiha chizmalariga asos bo’ladigan umumiy ko’rinish chizmalari bajariladi",
      "Eskiz topshiriqni manfaatdor tomonlar kelishilgan holda tasdiqlaganlaridan keyingi hujjat",
      "Berilgan topshiriqni loyihalanayotgan mashinaga qo’yiladigan asosiy talab va ko’rsatkichlarini umumlashtiradi",
      "Eskiz loyiha asosida mashinaning sxemalari, iqtisodiy samaradorligi va standart talablar bajariladi"
    ],
    "answer": "Texnik loyiha chizmalariga asos bo’ladigan umumiy ko’rinish chizmalari bajariladi"
  },
  {
    "id": 159,
    "question": "Texnik loyiha nima?",
    "options": [
      "Eskizlar asosida loyihalangan mashinaning sxemalari, iqtisodiy samaradorligi, standart talablari, mehnat muhofazasi, xavfsizlik texnikasi, ekologik talablar bajariladi",
      "Eskiz loyiha chizmalariga asos bo’ladigan umumiy ko’rinish chizmalari bajariladi",
      "Texnika topshiriqlarini manfaatdor tomonlar kelishilgan holda tasdiqlaganlaridan keyingi hujjat",
      "Texnika topshiriqlarini loyihalanayotgan mashinaga qo’yiladigan asosiy talablarni, uning texnologik va texnik parametrlar bo’yicha erishishi kerak bo’lgan ko’rsatkichlarini umumlashtirishdir"
    ],
    "answer": "Eskizlar asosida loyihalangan mashinaning sxemalari, iqtisodiy samaradorligi, standart talablari, mehnat muhofazasi, xavfsizlik texnikasi, ekologik talablar bajariladi"
  },
  {
    "id": 160,
    "question": "Ishchi hujjatlar nima?",
    "options": [
      "Mashinalarni ishchi chizmalari, yig’uv va montaj sxemalari, umumiy spetsifikatsiyalar, tayyorlash uchun texnik shartlar keltiriladigan hujjat",
      "Topshirik asosida loyihalanayotgan mashinaga qo’yiladigan asosiy talablarni, uning texnologik ko’rsatkichlarini umumlashtiradigan hujjat",
      "Mashinani topshiriq asosida loyihalangan manfaatdor tomonlar kelishilgan holda tasdiqlaganlaridan keyingi hujjat",
      "Loyiha eskiz chizmalariga asos bo’ladigan umumiy ko’rinish chizmalari belgilovchi hujjat"
    ],
    "answer": "Mashinalarni ishchi chizmalari, yig’uv va montaj sxemalari, umumiy spetsifikatsiyalar, tayyorlash uchun texnik shartlar keltiriladigan hujjat"
  },
  {
    "id": 161,
    "question": "Mashinaning tajriba-sanoat nusxasini tayyorlash nima?",
    "options": [
      "Tasdiqlangan ishchi hujjatlar asosida mashinasozlik korxonasi mashinaning tayyorlagan  nusxasi",
      "Eskiz chizma asosida mashinasozlik korxonasi mashinaning tayyorlagan  nusxasi",
      "Loyihachi tomonidan mashinasozlik korxonasi mashinaning tayyorlagan  nusxasi",
      "Eskiz loyiha chizmalariga asos bo’ladigan umumiy ko’rinish chizmalari bajariladi"
    ],
    "answer": "Tasdiqlangan ishchi hujjatlar asosida mashinasozlik korxonasi mashinaning tayyorlagan  nusxasi"
  },
  {
    "id": 162,
    "question": "Mashina konstruktsiyasining texnologiyabopligi nima?",
    "options": [
      "Oz mehnat va material sarflab konstruktsiyani tayyorlash va yig’ish uchun qulay shaklga keltirish",
      "Ko’proq mehnat va material sarflab konstruktsiyani tayyorlash",
      "Kam material sarflab mustahkam konstruktsiyani tayyorlash",
      "Kam mehnat va ko’p material sarflab konstruktsiyani tayyorlash"
    ],
    "answer": "Oz mehnat va material sarflab konstruktsiyani tayyorlash va yig’ish uchun qulay shaklga keltirish"
  },
  {
    "id": 163,
    "question": "Texnologiyaboplikni ta’minlash uchun nima qilinadi?",
    "options": [
      "Mashinalarning konstruktiv tuzilishi oson ishlov beriladigan, imkon boricha ishlab chiqarishi oldin o’zlashtirilgan detal va yig’ma birikmalardan iborat bo’lishi kerak,  iloji boricha qo’shimcha ishlov va sozlash ishlarisiz bajarilishiga imkon beradigan bo’lishi kerak",
      "Mashinaning  konstruktiv tuzilishi qiyin ishlov beriladigan, bo’lishi kerak,  iloji boricha qo’shimcha ishlov va sozlash ishlarisiz bajarilishiga imkon beradigan bo’lishi kerak",
      "Mashinaning  konstruktiv tuzilishi qiyin ishlov beriladigan, bo’lishi kerak,  iloji boricha qo’shimcha ishlov va sozlash ishlari bilan bajarilishiga imkon beradigan bo’lishi kerak",
      "Tez tayyorlanadigan bo’lishi kerak"
    ],
    "answer": "Mashinalarning konstruktiv tuzilishi oson ishlov beriladigan, imkon boricha ishlab chiqarishi oldin o’zlashtirilgan detal va yig’ma birikmalardan iborat bo’lishi kerak,  iloji boricha qo’shimcha ishlov va sozlash ishlarisiz bajarilishiga imkon beradigan bo’lishi kerak"
  },
  {
    "id": 164,
    "question": "Texnologiyaboplikning konstruktiv yo’nalishni ayting?",
    "options": [
      "Konstruktorlik sxemasi va qismlar joylanmasini, yig’uv bazalarini to’g’ri tanlash, qismlarini unifikatsiyalash, normallash va standartlash",
      "Yangi progressiv materifllarni va zamonaviy ilg’or texnologiyalarni tanlash, tayyorlash jarayonida zamonaviy texnologik asbob",
      "Mashinaning ishonchliligi va puxtaligini oshirish, tayyor mahsulot sifat ko’rsatkichlarinig barqaror yuqori hamda xomashyo sifatiga adekvat bo’lishi",
      "Mashina ishlasa bo’ldi"
    ],
    "answer": "Konstruktorlik sxemasi va qismlar joylanmasini, yig’uv bazalarini to’g’ri tanlash, qismlarini unifikatsiyalash, normallash va standartlash"
  },
  {
    "id": 165,
    "question": "Texnologiyaboplikning texnologik yo’nalishni ayting?",
    "options": [
      "Yangicha progressiv materiallarni va zamonaviy ilg’or texnologiyalarni tanlash",
      "Konstruktiv tuzilish sxemasi va qismlar joylanmasini",
      "Mashinaning ishonchliligi va puxtaligini oshirish",
      "Mashina ishlasa bo’ldi"
    ],
    "answer": "Yangicha progressiv materiallarni va zamonaviy ilg’or texnologiyalarni tanlash"
  },
  {
    "id": 166,
    "question": "Texnologiyaboplikning ekspluatatsion yo’nalishni ayting?",
    "options": [
      "Mashinalarning ishonchliligi va puxtaligini oshirish, tayyor mahsulot sifat ko’rsatkichlarinig barqaror yuqori hamda xomashyo sifatiga adekvat bo’lishi",
      "Yangi progressiv materifllarni va zamonaviy ilg’or texnologiyalarni tanlash, tayyorlash jarayonida zamonaviy texnologik bo’lishi",
      "Konstruktiv tuzilish sxemasi va qismlar joylanmasini, yig’uv bazalarini to’g’ri tanlash, qismlarini unifikatsiyalash, normallash va standartlash",
      "Mashina ishlasa bo’ldi"
    ],
    "answer": "Mashinalarning ishonchliligi va puxtaligini oshirish, tayyor mahsulot sifat ko’rsatkichlarinig barqaror yuqori hamda xomashyo sifatiga adekvat bo’lishi"
  },
  {
    "id": 167,
    "question": "Quritgichlarning ishlash tsikliga qarab turlarini ayting?",
    "options": [
      "Davriy va uzluksiz",
      "Konvektiv va kontakt",
      "Tekis oqimli va qarshi oqimli",
      "Gaz havo isitgichli va havoni o’txona gazlari bilan aralashtirishli"
    ],
    "answer": "Davriy va uzluksiz"
  },
  {
    "id": 168,
    "question": "Paxtadagi o’gir aralashmalarga nimalar kiradi?",
    "options": [
      "Metall parchalari, toshlar va ko’saklar",
      "Toshlar has-cho’plar va",
      "Toshlar va yirik iflosliklar",
      "Faqat ko’saklar"
    ],
    "answer": "Metall parchalari, toshlar va ko’saklar"
  },
  {
    "id": 169,
    "question": "Yirik ifloslik tozalagichlarining vazifasi nimadan iborat?",
    "options": [
      "Chigitli paxta tarkibidagi diametri10mm dan katta bo’lgan iflosliklarni ajratib olish",
      "Tolalar tarkibidagi diametri10mm dan yirik bo’lgan iflosliklarni ajratib olish",
      "Chigitlar tarkibidagi diametri 10 mm dan katta bo’lgan iflosliklarni ajratib olish",
      "Momiq tarkibidagi diametri10 mm dan yirik bo’lgan iflosliklarni ajratib olish"
    ],
    "answer": "Chigitli paxta tarkibidagi diametri10mm dan katta bo’lgan iflosliklarni ajratib olish"
  },
  {
    "id": 170,
    "question": "Mayda ifloslik tozalagichlarining vazifasi nimadan iborat?",
    "options": [
      "Chigitli paxta tarkibidagi diametri10mm dan kichik bo’lgan iflosliklarni ajratib olish",
      "Chigitlar tarkibidagi diametri10mm dan kichik bo’lgan iflosliklarni ajratib olish",
      "Tolalar tarkibidagi diametri10mm dan kichik bo’lgan iflosliklarni ajratib olish",
      "Momiq tarkibidagi diametri10mm dan kichik bo’lgan iflosliklarni ajratib olish"
    ],
    "answer": "Chigitli paxta tarkibidagi diametri10mm dan kichik bo’lgan iflosliklarni ajratib olish"
  },
  {
    "id": 171,
    "question": "Mayda iflosliklarni ajratish mashinalari turlarini ayting?",
    "options": [
      "Individual va batareyali, bir va qayta ta’sirli, bir va ko’p barabanli, barabanli va shnekli",
      "Bir va ko’p barabanli, shnekli va vintli, lentali va qoziqli, arrali va kolosnikli, to’rlili va arriqchali",
      "Qoziqli va lentali, quvurli va ariqchali, shnekli va vintsimon, arrali va kolosnikli, to’rli va tasmali",
      "Bir batareyali, ko’p va qayta ta’sirli, arrali va kolosnikli, shnekli va tasmali, to’rli qoziqchali"
    ],
    "answer": "Individual va batareyali, bir va qayta ta’sirli, bir va ko’p barabanli, barabanli va shnekli"
  },
  {
    "id": 172,
    "question": "Yirik iflosliklarni ajratish mashinalari turlarini ayting?",
    "options": [
      "Individual va bateriali, bir bosqichli va ko’p bosqichli oddiy yirik ifloslik tozalagichlari va ham yirik ham mayda iflosliklarni ajratadigan, bir marta va ko’p martali ta’sir qiluvchi",
      "Ham yirik ham mayda iflosliklarni ajratadigan, shnekali, bir marta va ko’p martali ta’sir qiluvchi",
      "Bir bateriali, bir bosqichli, ham yirik ham mayda iflosliklarni ajratadigan, shnekali, bir marta va ko’p martali ta’sir qiluvchi",
      "Bir bateriali, individual va ko’p bosqichli oddiy aralash ifloslik tozalagichlari va ham yirik ham mayda iflosliklarni ajratadigan, bir marta va ko’p martali ta’sir qiluvchi"
    ],
    "answer": "Individual va bateriali, bir bosqichli va ko’p bosqichli oddiy yirik ifloslik tozalagichlari va ham yirik ham mayda iflosliklarni ajratadigan, bir marta va ko’p martali ta’sir qiluvchi"
  },
  {
    "id": 173,
    "question": "Arrachali baraban asosan qaysi mashinada qo’llaniladi?",
    "options": [
      "Chigitli paxtadagi yirik iflosliklardan tozalash mashinalarida",
      "Chigitlardagi mayda iflosliklardan tozalash mashinalarida",
      "Hamma turdagi iflosliklardan tozalash mashinalarida",
      "Mineral turdagi iflosliklardan tozalash mashinalarida"
    ],
    "answer": "Chigitli paxtadagi yirik iflosliklardan tozalash mashinalarida"
  },
  {
    "id": 174,
    "question": "Arrali tsilindr vali va siquvchi gayka materiali qanday markada?",
    "options": [
      "St-5",
      "Atk-7",
      "St-07",
      "At-13"
    ],
    "answer": "St-5"
  },
  {
    "id": 175,
    "question": "Arra diski materiali nimadan?",
    "options": [
      "U8 va U8G",
      "U13 va U15",
      "Tk7 va U13",
      "Al7 va U8."
    ],
    "answer": "U8 va U8G"
  },
  {
    "id": 176,
    "question": "Arralararo qistirma materiali nimadan?",
    "options": [
      "Al-9",
      "U8 va U8G",
      "Al-5 va Al-9,5",
      "U13 va U15"
    ],
    "answer": "Al-9"
  },
  {
    "id": 177,
    "question": "Cho’zish juftlarida tоlalarning tezligi qanday?",
    "options": [
      "Hech qanday juftda qisilmagan tоlalar ketingi juftdan ajralib chiqayotgan paytda shu juft tezligida harakat qiladi",
      "Ketingi juftda kisilgan tоlalar  tezlik bilan harakat kiladi; oldingi juftda qisilgan tоlalar 2 tezlik bilan harakat qiladi (bunday tоlalar nazоrat qilinuvchi tоlalar deb ataladi)",
      "Tоlalarning nоto’g’ri harakat qilishi zo’rayadi va cho’zishda  paydо  bo’ladigan qo’shimcha nоtekislik ko’payadi",
      "Ketingi juftlar tоlalarning o’zi bilan birga yaxshi  ilashtirib ketishi va ularga o’z tezligini to’la berishi kamayadi"
    ],
    "answer": "Hech qanday juftda qisilmagan tоlalar ketingi juftdan ajralib chiqayotgan paytda shu juft tezligida harakat qiladi"
  },
  {
    "id": 178,
    "question": "Cho’zish qiymati o’zgarsa…?",
    "options": [
      "Tоlaning nоto’g’ri harakat qilishi zo’rayadi va cho’zishda  paydо  bo’ladigan qo’shimcha nоtekislik ko’payadi",
      "Ketingi qanday juftda qisilmagan tоlalar ketingi juftdan ajralib chiqayotgan paytda shu juft tezligida harakat qiladi",
      "Dastlabki qanday juftda qisilmagan tоlalar ketingi juftdan ajralib chiqayotgan paytda shu juft tezligida harakat qiladi",
      "Tоlalarning to’g’ri harakati ketingi juftdan ajralib chiqayotgan paytda shu juft tezligida harakat qiladi"
    ],
    "answer": "Tоlaning nоto’g’ri harakat qilishi zo’rayadi va cho’zishda  paydо  bo’ladigan qo’shimcha nоtekislik ko’payadi"
  },
  {
    "id": 179,
    "question": "Pilikni cho’zishdan maqsad nima?",
    "options": [
      "Ingichkalash va zichlashtirish",
      "Tekislash va pishitish",
      "Eshim berish va bir tekislikda qilish",
      "Ingichkalash va yo’g’onlashtirish"
    ],
    "answer": "Ingichkalash va zichlashtirish"
  },
  {
    "id": 180,
    "question": "Umumiy cho’zishning sifatga ta’siri?",
    "options": [
      "Zichlagichning mahsulоt chiquvi teshikning o’lchоvi kichkinalashishi bilan tоlalarga bo’layotgan bоsim оrtib bоrayapti",
      "Zichlagichlarning mahsulоt chiquvi teshikning o’lchоvi kichkinalashishi bilan tоlalarga bo’layotgan bоsim kamayib bоrayapti",
      "Keragidan ortiq tashqari katta bоsim tоlalarni shikastlaydi va nоtekislikni оshiradi",
      "Bir tekista mahsulоt оlish uchun tоlalar ma`lum o’zgarmas bоsim tasirida bo’lishi kerak"
    ],
    "answer": "Zichlagichning mahsulоt chiquvi teshikning o’lchоvi kichkinalashishi bilan tоlalarga bo’layotgan bоsim оrtib bоrayapti"
  },
  {
    "id": 181,
    "question": "Tolani chigitdan ajratishni tola sifatiga ta’sirini ayting?",
    "options": [
      "Tolaning ifloslanganligi va jinlash nuqsonlari yigirish jarayonini qiyinlashtirishi sababli tolaning sifat ko’rsatkichlarini keskin pasaytirib yuboradi",
      "Tolalarning ifloslanganligi va jinlash nuqsonlari yigirish jarayonini qiyinlashtirishi sababli tolaning sifat ko’rsatkichlarini keskin ortirib yuboradi",
      "Tolalarning ifloslanganligi va jinlash nuqsonlari yigirish jarayonini qiyinlashtirishi sababli tolaning sifat ko’rsatkichlarini qisman pasaytirib yuboradi",
      "Momiqning ifloslanganligi va jinlash nuqsonlari yigirish jarayonini qiyinlashtirishi sababli tolaning sifat ko’rsatkichlarini qisman ortirib yuboradi"
    ],
    "answer": "Tolaning ifloslanganligi va jinlash nuqsonlari yigirish jarayonini qiyinlashtirishi sababli tolaning sifat ko’rsatkichlarini keskin pasaytirib yuboradi"
  },
  {
    "id": 182,
    "question": "Valiklai jin konstruktsiyasiga ta’sir qiluvchi asosiy omillarni ayting?",
    "options": [
      "Yuqori navli ingichka tolala bo’lishi kerak",
      "Eng yuqori navli yo’g’on tolala bo’lishi kerak",
      "Eng past navli yo’g’on tolala bo’lishi kerak",
      "O’rta navli yo’g’on tolala bo’lishi kerak"
    ],
    "answer": "Yuqori navli ingichka tolala bo’lishi kerak"
  },
  {
    "id": 183,
    "question": "Valikli jinlarning jinlovchi valiklar soni bo’yicha tasniflanishi ayting?",
    "options": [
      "Ikki valikli yoki bir valikli",
      "Faqat bir valikli",
      "Faqat ikki valikli",
      "Bir valikli va ko’p valikli"
    ],
    "answer": "Ikki valikli yoki bir valikli"
  },
  {
    "id": 184,
    "question": "Halqali yigirish mashinalarini belgilanishidagi son nimani bildiradi?",
    "options": [
      "O’qlar orasidagi masofani",
      "Halqa diametrini",
      "Uzunlik o’lchami",
      "Eni o’lchami"
    ],
    "answer": "O’qlar orasidagi masofani"
  },
  {
    "id": 185,
    "question": "Halqali yigirish mashinalarining uzunligi qanchagacha boladi?",
    "options": [
      "72 m",
      "82 m",
      "47 m",
      "87 m"
    ],
    "answer": "72 m"
  },
  {
    "id": 186,
    "question": "Yigirish mashinasining pilik ramkasining vazifasini ayting?",
    "options": [
      "Piliklarni o’ramini ushlab turish va chuvash  uchun",
      "Pilikni pishitish dizayni uchun",
      "Ramka nachalarni qo’ygani va tozalash moslamasi uchun",
      "Ramkani tozalash moslamasi uchun"
    ],
    "answer": "Piliklarni o’ramini ushlab turish va chuvash  uchun"
  },
  {
    "id": 187,
    "question": "Zichlagichlarni vazifasi nima?",
    "options": [
      "Piliklarni jipslashtirib, cho`zish maydonida uni yoyilib ketishidan asrash",
      "Pilikni cho’zish va zichlash hamda uni tozalash",
      "Piltani tozalashdan, cho`zish maydonida uni bir tekisda qilish",
      "Paxtani zichlashdan, cho`zish maydonida uni yoyilib ketishidan asrash"
    ],
    "answer": "Piliklarni jipslashtirib, cho`zish maydonida uni yoyilib ketishidan asrash"
  },
  {
    "id": 188,
    "question": "Nima uchun cho‘zuvchi asbob qiya o‘rnatiladi?",
    "options": [
      "Qamrab olish burchagini ko‘paytirish uchun",
      "Qoplanish burchagini kamaytirish uchun",
      "Pilikni uzilishini kamaytirish uchun",
      "Piltani uzilishi kamaytirish uchun"
    ],
    "answer": "Qamrab olish burchagini ko‘paytirish uchun"
  },
  {
    "id": 189,
    "question": "Cho’zuvchi asboblarning yuklama moslamalari vazifasi nimadan iborat?",
    "options": [
      "Cho’zuvchi juftliklarda texnologik jarayonning belgilangan tartibda amalga oshishini ta’minlaydigan qisish kuchini taminlash",
      "Cho’zadigan juftliklardagi texnologik jarayonning belgilangan tartibda ishlashini ta’minlash va piltani yuklash",
      "Cho’ziladigan ipni tezligini nazorat qiladi va unga yuklanish beradi",
      "Cho’ziladigan ipni faqat tezligini nazorat qiladi"
    ],
    "answer": "Cho’zuvchi juftliklarda texnologik jarayonning belgilangan tartibda amalga oshishini ta’minlaydigan qisish kuchini taminlash"
  },
  {
    "id": 190,
    "question": "Yigirish mashinalarida qo’llaniladigan halqaning materiali nimadan?",
    "options": [
      "Tola va junni quruq yigirish uchun qo’llaniladigan halqalar st. 40 va 45 markali po’latlardan tayyorlanadi",
      "Paxta va junni quruq yigirish uchun qo’llaniladigan halqalar st 50 va 65 markali po’latdan tayyorlanadi",
      "Jun va tolani quruq yigirish uchun qo’llaniladigan halqalar st 30 va 35 markali po’latdan tayyorlanadi",
      "Paxta va junni quruq yigirish uchun qo’llaniladigan halqalar st 35 va 40 markali po’latdan tayyorlanadi"
    ],
    "answer": "Tola va junni quruq yigirish uchun qo’llaniladigan halqalar st. 40 va 45 markali po’latlardan tayyorlanadi"
  },
  {
    "id": 191,
    "question": "Halqalarning qattiqligi kimyoviy-termik ishlov berilgandan keyin qattiqligi qanday bo’ladi?",
    "options": [
      "HRC 60-63",
      "HRC 70-73",
      "HRC 90-93",
      "HRC 40-43"
    ],
    "answer": "HRC 60-63"
  },
  {
    "id": 192,
    "question": "Yigirish mashinalarida qo’llaniladigan yugurdaklarning belgilanishi qanday?",
    "options": [
      "Mingta yugurdakning grammlardagi massasi yugurdakning raqami bo’lib hisoblanadi",
      "Bitta yugurdakning grammlardagi massasi yugurdakning raqami bo’lib hisoblanadi",
      "O’nta yugurdakning grammlardagi massasi yugurdakning raqami bo’lib hisoblanadi",
      "Yuzta yugurdakning grammlardagi massasi yugurdakning raqami bo’lib hisoblanadi"
    ],
    "answer": "Mingta yugurdakning grammlardagi massasi yugurdakning raqami bo’lib hisoblanadi"
  },
  {
    "id": 193,
    "question": "Urchuqlarning konstruktsiyasida qo’llaniladigan materiallarni ayting?",
    "options": [
      "SHX9",
      "SHX15",
      "SHX14",
      "SHX3"
    ],
    "answer": "SHX9"
  },
  {
    "id": 194,
    "question": "O’rash jarayonini asosiy vazifasi nimadan iborat?",
    "options": [
      "Uzluksiz mahsulotni pilta pilik ma’lum tartibda joylash va uni keyingi ishlov berishda qulaylik yaratish",
      "Kalavalarda bir hajmli toy ip massasi tushuniladi, bir hajmli ip massasi tushuniladi",
      "Kalavalardagi har xil hajmli toy ip massasi joylash va uni keyingi ishlov berishda qulaylik yaratish",
      "Bir hajmli ip massasi joylash va uni keyingi ishlov berishda qulaylik yaratish"
    ],
    "answer": "Uzluksiz mahsulotni pilta pilik ma’lum tartibda joylash va uni keyingi ishlov berishda qulaylik yaratish"
  },
  {
    "id": 195,
    "question": "O’rash qatlami nima?",
    "options": [
      "O’rash qatlami deb o’rash mexanizmining bitta tsiklida o’ram tanasida o’raladigan ipning egallagan hajmiga aytiladi",
      "O’ramning ko’tarilish burchagi  deb o’ram tanasi o’qiga perpendikulyar tekislik va joriy nuqtadagi o’ramga urinma orasidagi burchakka aytiladi",
      "O’raladigan kalavaning mustahkamligi, o’ralgan ipning massasi va uzunligi, o’ramning muvozanati, navbatdagi ishlov berishda nuqsonga chiqib ketadigan iplarning miqdori o’ramning strukturasi va shakliga bog’liq bo’ladi",
      "O’ramning strukturasi va shakli chuvatishning belgilangan tezligida ipning o’ramdan sochilib ketmasdan kalavadan yengil va erkin chuvalishiga imkon tug’dirishi kerak"
    ],
    "answer": "O’rash qatlami deb o’rash mexanizmining bitta tsiklida o’ram tanasida o’raladigan ipning egallagan hajmiga aytiladi"
  },
  {
    "id": 196,
    "question": "O’ram strukturasi va shakliga qo’yilgan talablar?",
    "options": [
      "O’ramlarning strukturasi va shakli chuvatishning belgilangan tezligida ipning o’ramdan sochilib ketmasdan kalavadan yengil va erkin chuvalishiga imkon tug’dirishi kerak",
      "Aralash qatlamlarning o’ramlari bir-biri bilan yaxshi bog’langan bo’lishi va quruq hamda xo’l xolatlarida ham sochilib ketmasligi, ya’ni o’ram muvozanatda bo’lishi kerak emas",
      "O’ramning strukturasi va shakli chuvatishning belgilangan tezligida ipning o’ramdan sochilib ketmasligi va kalavaga qiya burchak ostida silliq o’ralishiga imkon tug’dirishi kerak",
      "O’ramning shakli tashish va taxlash uchun qulay bo’lishi va o’ram strukturasi uning balandligi bo’yicha pardozlash eritmalarining erkin va bir tekis kirib borishini ta’minlashi kerak emas"
    ],
    "answer": "O’ramlarning strukturasi va shakli chuvatishning belgilangan tezligida ipning o’ramdan sochilib ketmasdan kalavadan yengil va erkin chuvalishiga imkon tug’dirishi kerak"
  },
  {
    "id": 197,
    "question": "Pishitilgan ip ishlab chiqarish maqsadi nima?",
    "options": [
      "Ipni   vazifasiga  ko’ra  avvaldan  belgilab  qo’yilgan  xоssadarga ega  etib,  tashqi ko’rinishini silliq va ko’rkam bo’lishini ta`minlashdan ibоrat",
      "Bir nechta ipni qo’shib uzunlik    birligiga belgilangan darajada buram berib pishitishdir",
      "Iplarga buram berilganda, ular vint chizig`i bo’ylab bir-birlariga o’ralib jоylashadilar va ular оrasida radius bo’ylab pishitish o’qi tоmоn yo’nalgan siquvchi kuch paydо bo’ladi",
      "Rоvоn pishitilgan ip оlish uchun, qo’shib qayta o’ralayotgan iplarning tarangliklari bir xilda bo’lishi shart"
    ],
    "answer": "Ipni   vazifasiga  ko’ra  avvaldan  belgilab  qo’yilgan  xоssadarga ega  etib,  tashqi ko’rinishini silliq va ko’rkam bo’lishini ta`minlashdan ibоrat"
  },
  {
    "id": 198,
    "question": "Pishitilgan iplarning turlarini ayting?",
    "options": [
      "Pishitiladigan ip mahsulоtlari tikuvchilik  iplari, to’rlab tikish uchun iplar,  jarrоhlik iplari, pоyafzal uchun iplar, izоlyatsiya uchun va bezak  iplari kabi guruhlarga bo’linadi",
      "Turli maqsadlarda fоydalanishiga mo’ljallanganligiga qarab ip mahsulоtlari, chilvir va arqоn kabi sinflarga bo’linadi.",
      "Pishitilgan ip mahsulоtlari tikuvchilik  iplari, to’rlab tikish uchun iplar,  jarrоhlik iplari, pоyafzal uchun iplar, izоlyatsiya uchun va bezak  iplari kabi guruhlarga bo’linmaydi",
      "Pishitilgan dekоrativ, maxsus chilvir-arqоn va parashyut chilvirlari guruhlariga bo’lingan"
    ],
    "answer": "Pishitiladigan ip mahsulоtlari tikuvchilik  iplari, to’rlab tikish uchun iplar,  jarrоhlik iplari, pоyafzal uchun iplar, izоlyatsiya uchun va bezak  iplari kabi guruhlarga bo’linadi"
  },
  {
    "id": 199,
    "question": "Pishitish kоeffitsienti nima?",
    "options": [
      "Ipni talab qilingan sifati va uzilish kuchiga ega bo’lishi uchun buramlar sоnini belgilоvchi оmil – pishitish kоeffitsienti hisoblanadi",
      "Pishitilgan ip mahsulоtlari tikuvchilik  iplari, to’rlab tikish uchun iplar,  jarrоhlik iplari, pоyafzal uchun iplar, izоlyatsiya uchun va bezak  iplari kabi pishitish kоeffitsienti hisoblanadi",
      "Chilvirlar dekоrativini, maxsus chilvir-arqоn va parashyut chilvirlarini pishitish kоeffitsienti hisoblanadi",
      "Iplarni o’ram berib, boshqa bir tarkibli iplar bilan ishlov berish uchun pishitish kоeffitsienti hisoblanadi"
    ],
    "answer": "Ipni talab qilingan sifati va uzilish kuchiga ega bo’lishi uchun buramlar sоnini belgilоvchi оmil – pishitish kоeffitsienti hisoblanadi"
  },
  {
    "id": 200,
    "question": "Pishitilgan ipning sifati qanday ortib boradi?",
    "options": [
      "Ipni qattiqligi, yaltirоqliligi va silliqligi yakka ipga nisbatan yuqоri bo’lib, buram sоni оrtishi bilan оrtib bоradi",
      "Pishitilgan ip mahsulоtlari tikuvchilik  iplari, to’rlab tikish uchun iplar,  jarrоhlik iplari, pоyafzal uchun iplar, izоlyatsiya usullari bilan ortib boradi",
      "Iplarni dekоrativ, maxsus chilvir-arqоn va parashyut chilvirlari usullari bilan ortib boradi",
      "Pishitilgan ip mahsulоtlari trikotaj sohasida to’rlab tikish uchun iplar,  jarrоhlik iplari, pоyafzal uchun iplar, izоlyatsiya uchun va bezak berish bilan ortib boradi"
    ],
    "answer": "Ipni qattiqligi, yaltirоqliligi va silliqligi yakka ipga nisbatan yuqоri bo’lib, buram sоni оrtishi bilan оrtib bоradi"
  },
  {
    "id": 201,
    "question": "Pishitilgan ipni sifatiga notekislikning ta’siri qanday?",
    "options": [
      "Pishitiladigan iplarning nоtekisliklariga katta talab qo’yiladi, chunki u yuqоri bo’lsa, bunday iplardan tayyorlangan mahsulоtlarning sifati qоniqarli bo’lmaydi",
      "Pishitilgan ip mahsulоtlari tikuvchilik  iplari, to’rlab tikish uchun iplar,  jarrоhlik iplari, pоyafzal uchun iplar, izоlyatsiya uchun va bezak  iplarining sifati qоniqarli bo’lmaydi",
      "Chilvirlar dekоrativ, maxsus chilvir-arqоn va parashyut chilvirlarining  sifati qоniqarli bo’lmaydi",
      "Pishitilgan ip mahsulоtlari trikotaj sohasida to’rlab tikish uchun iplar,  jarrоhlik iplari, pоyafzal uchun iplar, izоlyatsiyalari sifati qоniqarli bo’lmaydi"
    ],
    "answer": "Pishitiladigan iplarning nоtekisliklariga katta talab qo’yiladi, chunki u yuqоri bo’lsa, bunday iplardan tayyorlangan mahsulоtlarning sifati qоniqarli bo’lmaydi"
  },
  {
    "id": 202,
    "question": "To’quv dastgohlarida texnologik jarayonlarni bajarilishi tartibiga ko’ra mato hosil qilishning usullarini ko’rsating?",
    "options": [
      "Ketma-ket, parallel va ketma-ket-parallel",
      "Ketma-ket va parallel uzluksiz",
      "Uzlukli va parallel hamda ketma ket",
      "Faqat parallel va takroriy"
    ],
    "answer": "Ketma-ket, parallel va ketma-ket-parallel"
  },
  {
    "id": 203,
    "question": "Mavjud to’quv dastgohlari texnologik amallarni bajarish tartibi va usuliga ko’ra alternativ – muqobil guruhlarini ayting?",
    "options": [
      "Mokili va mokisiz; arqoqni mato butun qirg’og’i bo’yicha, frontal jipslovchi va nuqtaviy uruvchi; uzluksiz, parallel bajaruvchi",
      "Davriy, ketma-ket bajaruvchi va uzluksiz, parallel bajaruvchi",
      "Frontal hamda mato butun enida bitta homuzali va to’lqinli, ko’p homuzali",
      "Moksiz, arqoqni mato butun qirg’og’i bo’yicha, frontal jipslovchi va nuqtaviy uruvchi"
    ],
    "answer": "Mokili va mokisiz; arqoqni mato butun qirg’og’i bo’yicha, frontal jipslovchi va nuqtaviy uruvchi; uzluksiz, parallel bajaruvchi"
  },
  {
    "id": 204,
    "question": "To’quv dastgohining asosiy mexanizmlarini ayting?",
    "options": [
      "Dastgohni yuritish va to’xtatish, bajaruvchi, nazorat va avtomatlash mexanizmi",
      "To’qima dastgohini yuritish va to’xtatish mexanizmi",
      "Dastgohlarning bajaruvchi mexanizmlari",
      "Texnik jarayonni nazorat va avtomatlash mexanizmlari"
    ],
    "answer": "Dastgohni yuritish va to’xtatish, bajaruvchi, nazorat va avtomatlash mexanizmi"
  },
  {
    "id": 205,
    "question": "To’quv dastgohining yuritish mexanizmiga nimalar kiradi?",
    "options": [
      "Elektromotor va tishli yoki ponasimon tasmali uzatma, friktsion ilashish muftasi, tormoz va mexanik yoki elektromagnit ulanish mexanizmi kiradi",
      "Tormoz, ilashish muftasi va mexanik yoki elektromagnit ulanish mexanizmi kiradi",
      "Faqat dvigatel",
      "Faqat tormoz"
    ],
    "answer": "Elektromotor va tishli yoki ponasimon tasmali uzatma, friktsion ilashish muftasi, tormoz va mexanik yoki elektromagnit ulanish mexanizmi kiradi"
  },
  {
    "id": 206,
    "question": "To’quv dastgohining to’xtatish mexanizmiga nimalar kiradi?",
    "options": [
      "Tormoz va ilashish muftasi",
      "Elektromotor, tishli yoki ponasimon tasmali uzatma, friktsion ilashish muftasi, tormoz va mexanik yoki elektromagnit ulanish mexanizmi kiradi",
      "Elektro dvigatel va muruvat",
      "Gidravlik tormoz va muftasi"
    ],
    "answer": "Tormoz va ilashish muftasi"
  },
  {
    "id": 207,
    "question": "Homuza hosil qilish mexanizmi vazifalarini ayting?",
    "options": [
      "Homuza mexanizmi tanda iplarini alohida yoki guruhlab ko’ndalang yo’nalishda ma’lum ketma-ketlikda siljitib, ularning orasida arqoq ipi tashlanadigan bo’shliq – homuza hosil qilishga xizmat qiladi",
      "Iplarni bo’shatadi, ularning orasida arqoq ipi tashlanadigan bo’shliq – homuza hosil qilishga xizmat qiladi",
      "Iplarni taranglaydi",
      "Matoni, ipni va pilikni  tortadi"
    ],
    "answer": "Homuza mexanizmi tanda iplarini alohida yoki guruhlab ko’ndalang yo’nalishda ma’lum ketma-ketlikda siljitib, ularning orasida arqoq ipi tashlanadigan bo’shliq – homuza hosil qilishga xizmat qiladi"
  },
  {
    "id": 208,
    "question": "Batan mexanizmi vazifalarini ayting?",
    "options": [
      "Tashlangan arqoq ipini tig’ yordamida mato qirg’og’iga jipslashdir",
      "Iplarni bo’shatadi, ularning orasida arqoq ipi tashlanadigan bo’shliq qilishga xizmat qiladi",
      "Iplarni taranglaydi va tortadi",
      "Gazlama va matoni tortadi"
    ],
    "answer": "Tashlangan arqoq ipini tig’ yordamida mato qirg’og’iga jipslashdir"
  },
  {
    "id": 209,
    "question": "Tanda bo’shatish mexanizmi vazifalari?",
    "options": [
      "Shakllanadigan mato o’rab olinishiga mos ravishda tanda iplarini bo’shatib beradi",
      "Tashlanadigan arqoq ipini tig’ yordamida mato qirg’og’iga jipslashdir",
      "Iplarni taranglaydi va matoni tortib oladi",
      "Gazlamani taxtlaydi"
    ],
    "answer": "Shakllanadigan mato o’rab olinishiga mos ravishda tanda iplarini bo’shatib beradi"
  },
  {
    "id": 210,
    "question": "Mato rostlagich vazifalari?",
    "options": [
      "Tayyorlangan tanda iplarining bo’ylama harakati va tayyor matoni mato valigiga o’raydi",
      "Shakllangan mato o’rab olinishiga mos ravishda tanda iplarini bo’shatib beradi",
      "Tashlangan arqoq ipini tig’ yordamida mato qirg’og’iga jipslashdir",
      "Iplarni taranglaydi va ularni bir teksda o’raydi"
    ],
    "answer": "Tayyorlangan tanda iplarining bo’ylama harakati va tayyor matoni mato valigiga o’raydi"
  },
  {
    "id": 211,
    "question": "Lamel asbobining vazifasi?",
    "options": [
      "Mato to’qishda tanda ipini uzilishi natijasida brak hosil bo’lishining  oldini oladi",
      "Gazlamani kerib uning milkini to’qish eni va uning joylashuv balandligi belgilangan chegaralarda bo’ladigan qilib tutib turadi",
      "Arqoq ipini tig’ yordamida mato qirg’og’iga jipslashdir",
      "Tanda ipini taranglaydi va ularni bi-biriga ulaydi"
    ],
    "answer": "Mato to’qishda tanda ipini uzilishi natijasida brak hosil bo’lishining  oldini oladi"
  },
  {
    "id": 212,
    "question": "Homuza hosil qiluvchi mexanizmlarning turlari?",
    "options": [
      "Mushtchali-shoda 2, 4, 5, 8, 10, 12 ta, 12, 16, 20, 25 ta bo’lganda",
      "Krivoshipli mexanizm  2, 4, 5, 8, 10, 12 ta  va 18 bo’lganda",
      "Shoda ko’taruvchi karetka – shoda 12, 16, 20, 25, 33 va 45 ta bo’lganda",
      "Jakkard mashinasi – shoda 12, 16, 20, va 22 ta bo’lganda"
    ],
    "answer": "Mushtchali-shoda 2, 4, 5, 8, 10, 12 ta, 12, 16, 20, 25 ta bo’lganda"
  },
  {
    "id": 213,
    "question": "Batan mexanizmlarining turlarini ayting?",
    "options": [
      "Frontal, sektsion, nuqtaviy",
      "Gorizontaldan birdaniga – frontal",
      "Profillar bo’yicha – sektsion, nuqtaviy",
      "Arqoqni mato qirg’og’iga ketma-ket – nuqtaviy"
    ],
    "answer": "Frontal, sektsion, nuqtaviy"
  },
  {
    "id": 214,
    "question": "Mokisiz to’quv dastgohlarining batan mexanizmlarini ayting?",
    "options": [
      "Tezyurar mokisiz va tashlagichli to’quv dastgohlarida asosan mushtchali batan mexanizmlari ishlatiladi",
      "Oddiy batan mexanizmlari ishlatiladi, asosan mushtchali batan mexanizmlari ishlatiladi",
      "Faqat murakkab batan mexanizmlari ishlatiladi",
      "Oddiy batan mexanizmidan farq qilmaydi"
    ],
    "answer": "Tezyurar mokisiz va tashlagichli to’quv dastgohlarida asosan mushtchali batan mexanizmlari ishlatiladi"
  },
  {
    "id": 215,
    "question": "Homuzaga arqoq tashlash usullarini ayting?",
    "options": [
      "Mokili va mokisiz",
      "Faqat mokili",
      "Faqat mokisiz",
      "Suv bilan va rapirali"
    ],
    "answer": "Mokili va mokisiz"
  },
  {
    "id": 216,
    "question": "Homuzaga arqoq tashlash mexanizmlari turlarini ayting?",
    "options": [
      "Moki va tashlagichlarni harakatlantirish uchun mexanik, pnevmatik, gidravlik, elektromexanik uzatmali mexanizmlar, oldindan deformatsiyalangan prujina yoki torsionlarning qayishqoqlik kuchidan foydalaniladigan mexanizmlar ishlatiladi",
      "Mokilarni  harakatlanishi uchun, mexanik mexanizmlar, oldindan deformatsiyalangan prujina yoki torsionlarning qayishqoqlik kuchidan foydalaniladigan mexanizmlar ishlatiladi",
      "Faqat elektrik va mexanik mexanizmlar ishlatiladi",
      "Faqat gidravlik va mushtumchali mexanizmlar ishlatiladi"
    ],
    "answer": "Moki va tashlagichlarni harakatlantirish uchun mexanik, pnevmatik, gidravlik, elektromexanik uzatmali mexanizmlar, oldindan deformatsiyalangan prujina yoki torsionlarning qayishqoqlik kuchidan foydalaniladigan mexanizmlar ishlatiladi"
  },
  {
    "id": 217,
    "question": "Batanning qulfga urilishi shartlarini ayting?",
    "options": [
      "Agar batan mexanizmi harakatli qismlari massalarini kinetik energiyasi real tizimining kinetik energiyasiga teng bo’lish sharti bilan oraliq bilan kontakt nuqtasidagi  ga keltiriladi",
      "Batanga bikr yassi rama deb qaraladi; tirsakli valni bikr deb hisoblanadi",
      "Rezinadan oraliq va ressor prujina massalari hisobga olishga arzimas kichik; 4) ishqalanish kuchlari hisobga olinmaydi",
      "Batan mexanizmi harakatli qismlari massalarini kinetik energiyasi real tizimining kinetik energiyasiga teng bo’lish sharti bilan oraliq bilan kontakt nuqtasidagi  ga keltirilmaydi"
    ],
    "answer": "Agar batan mexanizmi harakatli qismlari massalarini kinetik energiyasi real tizimining kinetik energiyasiga teng bo’lish sharti bilan oraliq bilan kontakt nuqtasidagi  ga keltiriladi"
  },
  {
    "id": 218,
    "question": "Zarb mexanizmlari turlarini ayting?",
    "options": [
      "Pastki qismdan uruvchi, haydagich vertikal tekislikda joylashgan, yurituvchi bo’g’in uning past qismiga ta’sir qiladi",
      "Yuqoridan uruvchi, haydagich zarb qutisi ustida gorizontal joylashgan",
      "Pastdan uruvchi, yurituvchi bo’g’in uning past qismiga ta’sir qiladi",
      "Oldingi qismidan uruvchi, yurituvchi bo’g’in uning o’rta qismiga ta’sir qiladi"
    ],
    "answer": "Pastki qismdan uruvchi, haydagich vertikal tekislikda joylashgan, yurituvchi bo’g’in uning past qismiga ta’sir qiladi"
  },
  {
    "id": 219,
    "question": "Haydagichga harakat berish usuli bo’yicha zarb mexanizmlarining turlarini ayting?",
    "options": [
      "Mushtchali va krivoshipli (tirsakli); prujinali; yassi sterjenli to’rtbo’g’inli",
      "Mushtchali, yassi sterjenli to’rtbo’g’inli hamda murakkab",
      "Prujinali va mushtumchali",
      "Yassi sterjenli va mushtumchali murakkab"
    ],
    "answer": "Mushtchali va krivoshipli (tirsakli); prujinali; yassi sterjenli to’rtbo’g’inli"
  },
  {
    "id": 220,
    "question": "Zarb mexanizmlariga qo’yiladigan talablarni ayting?",
    "options": [
      "Mokining homuzaga kirish tezligi bu moki qutisidan nariga moki qutisigacha otilib borishi uchun yetarli darajada katta, ammo dinamik yuklanishlar nuqtai nazaridan chegaralangan bo’lishi kerak",
      "Mokisiz haydash davomida unga to’g’ri chiziqli tezlanuvchan harakat berilishi kerak. Bunda tezlanish minimal va tekis o’zgaruvchan bo’lishiga intilish lozim",
      "Mokilarni homuza ichida tig’ga yopilib yoki boshqa uchib ketishiga yo’l qo’ymaydigan moslama ichida harakatlanishi kerak .",
      "Mokilarni homuzaga kirish tezligi bu moki qutisidan nariga moki qutisigacha otilib borishi uchun yetarli darajada katta, ammo dinamik yuklanishlar nuqtai nazaridan chegaralangan bo’lishi kerak emas"
    ],
    "answer": "Mokining homuzaga kirish tezligi bu moki qutisidan nariga moki qutisigacha otilib borishi uchun yetarli darajada katta, ammo dinamik yuklanishlar nuqtai nazaridan chegaralangan bo’lishi kerak"
  },
  {
    "id": 221,
    "question": "STB dastgohi mikro-mokisining tuzilishi?",
    "options": [
      "Mikro-mokining oldingi qismida o’yiqlar bo’lib ularda qisqichsimon prujinali dastakchalar yoki parchin bilan mahkamlangan klemmalar  o’rnatilgan",
      "Ixtiyoriy moksiz",
      "Zultser tizimidagi zarb mexanizmida arqoq 88x14x6 mm o’lchamdagi va masasi 40 g bo’lgan po’lat plastinka yordamida",
      "Yog’ochdan tayyorlangan moklardan tashkil topgan"
    ],
    "answer": "Mikro-mokining oldingi qismida o’yiqlar bo’lib ularda qisqichsimon prujinali dastakchalar yoki parchin bilan mahkamlangan klemmalar  o’rnatilgan"
  },
  {
    "id": 222,
    "question": "Zultser tizimidagi zarb mexanizmida arqoq nima yordamida tashlanadi?",
    "options": [
      "Agar zultser tizimidagi zarb mexanizmida arqoq 88x14x6 mm o’lchamdagi va masasi 40 g bo’lgan po’lat plastinka yordamida",
      "Zultser tizimidagi iplar o’yiqlar bo’lib ularda qisqichsimon prujinali dastakchalar yoki parchin bilan mahkamlangan klemmalar yordamida",
      "Ixtiyoriy arqoq iplari cho’tka yordamida",
      "Faqat tanda ipini tashlashda zultser mexanizmidagi rezina valik yordamida"
    ],
    "answer": "Agar zultser tizimidagi zarb mexanizmida arqoq 88x14x6 mm o’lchamdagi va masasi 40 g bo’lgan po’lat plastinka yordamida"
  },
  {
    "id": 223,
    "question": "Tikuv mashinalarining dastlabki ko`rinishni kim yaratgan?",
    "options": [
      "1755 yili Karl Veyzental",
      "1767 yili Tomas Sent",
      "1745 yili Bartolo-meya Timone",
      "1717 yili Uolter Xant"
    ],
    "answer": "1755 yili Karl Veyzental"
  },
  {
    "id": 224,
    "question": "Mayda ifloslik tozalagichlari turli belgilar bo’yicha qanday tasniflanadi?",
    "options": [
      "Pnevmatik, pnevmomexanik  va mexanik",
      "Pnevmatik va pnevmomexanik jarayoni uzluksiz, namlikni ajratish rostlanuvchan, quritish bir tekisligi yuqori darajada bo’lishi kerak",
      "Katta va kichiq iflosliklar va mineral (ma’dan) qo’shilmalardan tozalash",
      "Kerakli namlikkacha quritish va tozlashdagi koiffitsen"
    ],
    "answer": "Pnevmatik, pnevmomexanik  va mexanik"
  },
  {
    "id": 225,
    "question": "Yigirish ishlab chiqarishi mashinalari texnologik jarayonlarini ayting?",
    "options": [
      "Titish-savash, tarash, pilik birlashtiruvchi, xolst cho’zuvchi, taroqli tarash, pilik-cho’zuvchi, piltalash, yigirish",
      "Iplarni shakllantirish, pilik-cho’zuvchi, piltalash, yigirish",
      "Iplarni baxyaqatorda chalishishi, pilik-cho’zuvchi, piltalash, yigirish",
      "Paxtani titish-savash, pilik-cho’zuvchi, piltalash, yigirish va gul bosish"
    ],
    "answer": "Titish-savash, tarash, pilik birlashtiruvchi, xolst cho’zuvchi, taroqli tarash, pilik-cho’zuvchi, piltalash, yigirish"
  },
  {
    "id": 226,
    "question": "To’quv ishlab chiqarishi mashinalari texnologik jarayonlarini ayting?",
    "options": [
      "Matoni shakllantirish",
      "Faqat titish-savash, tarash, pilik birlashtiruvchi, xolst cho’zuvchi, taroqli tarash, pilik-cho’zuvchi, piltalash, yigirish",
      "Iplarni baxyaqatorda chalishishi, pilik-cho’zuvchi, piltalash, yigirish",
      "Gazlamani kesish, pilik-cho’zuvchi, piltalash, yigirish"
    ],
    "answer": "Matoni shakllantirish"
  },
  {
    "id": 227,
    "question": "Tikuv ishlab chiqarishi mashinalari texnologik jarayonlarini ayting?",
    "options": [
      "Ipning baxyaqatorda chalishishi",
      "Faqat matoni shakllantirish, pilik-cho’zuvchi, piltalash, yigirish",
      "Faqat titish-savash, tarash, pilik birlashtiruvchi, xolst cho’zuvchi, taroqli tarash, pilik-cho’zuvchi, piltalash, yigirish",
      "Iplarni chuvalash va matoni tikish"
    ],
    "answer": "Ipning baxyaqatorda chalishishi"
  },
  {
    "id": 228,
    "question": "Paxta quritgichlarining vazifalarini ayting?",
    "options": [
      "Texnologik namlikkacha quritish",
      "Paxtadagi namlikka butunlay yoqotish",
      "Konditsion, texnik va kerakli namlikkacha quritish",
      "Faqat paxtani quritish"
    ],
    "answer": "Texnologik namlikkacha quritish"
  },
  {
    "id": 229,
    "question": "Mayda ifloslik tozalagichlari tozalash usuli bo’yicha qanday tasniflanadi?",
    "options": [
      "Pnevmatik, pnevmomexanik  va mexanik",
      "Elektrik, suvli, havoli",
      "Elektrik, tirsakli",
      "Pnevmatik va savag’ichli"
    ],
    "answer": "Pnevmatik, pnevmomexanik  va mexanik"
  },
  {
    "id": 230,
    "question": "Yirik ifloslik tozalagichlari  ishchi bosqichlari soniga qarab qanday tasniflanadi?",
    "options": [
      "Bir, ikki va ko’p bosqichli",
      "Bir bosqichli va ikki bosqichli",
      "Faqat bir bosqichli",
      "Faqat ko’p bosqichli"
    ],
    "answer": "Bir, ikki va ko’p bosqichli"
  },
  {
    "id": 231,
    "question": "Arrali jinlar tolasi arra tishlaridan ajratib olish usuli bo’yicha qanday tasniflanadi?",
    "options": [
      "Plankali cho’tkali yoki va soplo yordamida",
      "Faqat cho’tka yordamida ajratadigan",
      "Soplo va rezina planka yordamida",
      "Cho’tkali va arrali silindr yordamida"
    ],
    "answer": "Plankali cho’tkali yoki va soplo yordamida"
  },
  {
    "id": 232,
    "question": "Valikli jinlar jinlovchi valiklar soni bo’yicha qanday tasniflanadi?",
    "options": [
      "Ikki va bir valikli",
      "Uch valikli va ko’p valikli",
      "To’rt valikli",
      "Faqat ikki valikli"
    ],
    "answer": "Ikki va bir valikli"
  },
  {
    "id": 233,
    "question": "Tolatozalagichlarning turlarini ayting?",
    "options": [
      "Mexanik, aerodinamik va aeromexanik",
      "Elektrik, aeromexanik, aerodinamik",
      "Tiskali",
      "Savag’ichli"
    ],
    "answer": "Mexanik, aerodinamik va aeromexanik"
  },
  {
    "id": 234,
    "question": "Presslar nimaga kerak?",
    "options": [
      "Tolani zichlash va toylash uchun",
      "Presslangan tolani namlash uchun",
      "Paxtani samarali quritish uchun",
      "Paxtani ixchamlash uchun"
    ],
    "answer": "Tolani zichlash va toylash uchun"
  },
  {
    "id": 235,
    "question": "Yigirish ishlab chiqarishi mashinalari texnologik jarayonlarini ayting?",
    "options": [
      "Titish-savash, tarash, pilik birlashtiruvchi, xolst cho’zuvchi, taroqli tarash, pilik-cho’zuvchi, piltalash, yigirish va eshish",
      "Gazlamani shakllantirish",
      "Iplarga buram berish",
      "Mashina va jihozning unumdorligi, mashina va jihozning ishlab chiqargan mahsulot birligining tannarxini kamaytirish"
    ],
    "answer": "Titish-savash, tarash, pilik birlashtiruvchi, xolst cho’zuvchi, taroqli tarash, pilik-cho’zuvchi, piltalash, yigirish va eshish"
  },
  {
    "id": 236,
    "question": "To’quv ishlab chiqarishi mashinalari texnologik jarayonlarini ayting?",
    "options": [
      "Mato shakllantirish",
      "Paxtani quritish va undan mato to’qish",
      "Mashina yordamida sifatli mato to’qish",
      "Paxtani titish-savash va tarash orqali mato to’qish"
    ],
    "answer": "Mato shakllantirish"
  },
  {
    "id": 237,
    "question": "Tikuv ishlab chiqarishi mashinalari texnologik jarayonlarini ayting?",
    "options": [
      "Moki baxyali va zanjirsimon baxyali",
      "Gazlama shakllantirish va uni tikish, gul bosish",
      "Paxtani titish-savash, tarash, pilik birlashtiruvchi, xolst cho’zuvchi, taroqli tarash, pilik-cho’zuvchi, piltalash, yigirish va eshish",
      "Mashina va jihozning unumdorligi, mashina va jihozning ishlab chiqargan mahsulot birligining tannarxi"
    ],
    "answer": "Moki baxyali va zanjirsimon baxyali"
  },
  {
    "id": 238,
    "question": "Poyabzal ishlab chiqarishi mashinalari texnologik jarayonlarini ayting?",
    "options": [
      "Poyabzal detallarini kesish, detallariga ishlov berish, tikish-yig’ish va pardozlash",
      "Charmni tayyorlash va undan poyabzal tikish",
      "Poyabzallarni taglik qismlarini tayyorlash va ularga charmlarni yelimlash",
      "Poyabzallarni tayyor holatda qolip asosida quyish"
    ],
    "answer": "Poyabzal detallarini kesish, detallariga ishlov berish, tikish-yig’ish va pardozlash"
  },
  {
    "id": 239,
    "question": "Mashina va jihozlarning iqtisodiy samaradorligi nimaga bog’liq?",
    "options": [
      "Ishlab chiqariladigan mahsulot tannarxini kamaytirish hisobiga",
      "Chiqariloyotgan mahsulot tannarixini oshirish hisobiga",
      "Tayyorlanadigan mahsulotning kapitall harajatlarini kamaytirish hisobiga",
      "Tayyorlanadigan mahsulotning kapitall harajatlarini oshirish hisobiga"
    ],
    "answer": "Ishlab chiqariladigan mahsulot tannarxini kamaytirish hisobiga"
  },
  {
    "id": 240,
    "question": "Mashinalarni loyihalashning bosqichlarini ayting?",
    "options": [
      "Texnik topshiriq, texnik taklif va mulohazalar, eskiz loyiha; texnik loyiha, ishchi loyiha",
      "Chizma, texnik loyiha, ishchi loyiha va ishchi hujjatlar",
      "Yangi loyiha, texnik loyiha; ishchi loyiha va ishchi hujjatlar",
      "Yangi chizma, texnik loyiha; ishchi loyiha  va ishchi hujjatlar"
    ],
    "answer": "Texnik topshiriq, texnik taklif va mulohazalar, eskiz loyiha; texnik loyiha, ishchi loyiha"
  },
  {
    "id": 241,
    "question": "Texnik topshiriq nima?",
    "options": [
      "Texnik topshiriq loyihalanayotgan mashinaga qo’yiladigan asosiy talablarni, uning texnologik va texnik parametrlar bo’yicha erishishi kerak bo’lgan ko’rsatkichlarini umumlashtiradi",
      "Texnika topshiriqlarini manfaatdor tomonlar kelishilgan holda tasdiqlaganlaridan keyingi hujjat",
      "Texnika  topshiriqlarini chizmalariga asos bo’ladigan umumiy ko’rinish chizmalari bajariladi",
      "Eskiz loyiha asosida mashinaning sxemalari, iqtisodiy samaradorligi, standart talablari, mehnat muhofazasi, xavfsizlik texnikasi, ekologik talablar bajariladi"
    ],
    "answer": "Texnik topshiriq loyihalanayotgan mashinaga qo’yiladigan asosiy talablarni, uning texnologik va texnik parametrlar bo’yicha erishishi kerak bo’lgan ko’rsatkichlarini umumlashtiradi"
  },
  {
    "id": 242,
    "question": "Texnik taklif va mulohazalar nima?",
    "options": [
      "Texnik topshiriqni manfaatdor tomonlar kelishilgan holda tasdiqlaganlaridan keyingi hujjat",
      "Texnika topshiriq loyihalanayotgan mashinaga qo’yiladigan asosiy talablarni, uning texnologik va texnik parametrlar bo’yicha erishishi kerak bo’lgan ko’rsatkichlarini umumlashtiradi",
      "Eskiz loyiha chizmalariga asos bo’ladigan umumiy ko’rinish chizmalari bajariladi",
      "Eskiz loyiha asosida mashinaning sxemalari, iqtisodiy samaradorligi, standart talablari, mehnat muhofazasi, xavfsizlik texnikasi, ekologik talablar bajariladi"
    ],
    "answer": "Texnik topshiriqni manfaatdor tomonlar kelishilgan holda tasdiqlaganlaridan keyingi hujjat"
  },
  {
    "id": 243,
    "question": "Paxta quritgichlarining vazifalarini ayting?",
    "options": [
      "Paxta homashyosini qabul qilishda uni konditsion namlikkacha va korxonadagi paxta tozalash texnologik jarayonida texnologik namlikkacha quritish",
      "Paxta homashyosini qabul qilish, paxtani qabul qilishda uni konditsion namlikkacha quritish",
      "Paxta homashyosini qabul qilish va quyosh energiyasi yordamida quritish",
      "Paxta homashyosini qabul qilish va tozalash ham tabbiy quritish jarayonlari"
    ],
    "answer": "Paxta homashyosini qabul qilishda uni konditsion namlikkacha va korxonadagi paxta tozalash texnologik jarayonida texnologik namlikkacha quritish"
  },
  {
    "id": 244,
    "question": "Paxta quritgichlariga qo’yiladigan texnologik talablarni ayting?",
    "options": [
      "Tola va chigit me`yordan ortiq qizimasligi hamda mexanik shikastlanmasligi kerak",
      "Mexanik shikastlanishi mumkin, qizdirish kerak",
      "Qizdirish kerak",
      "Eng yuqori qizdirish kerak"
    ],
    "answer": "Tola va chigit me`yordan ortiq qizimasligi hamda mexanik shikastlanmasligi kerak"
  },
  {
    "id": 245,
    "question": "Paxta quritgichlarini issiqlikni paxtaga yetkazish usuliga qarab tasniflanishini ayting?",
    "options": [
      "Konvektiv, kontakt va aralash",
      "Davriy, uzluksiz, aralash",
      "To’g’ri oqimli va qarshi oqimli",
      "Gaz havo isitgichli va havoni o’txona gazlari bilan aralashtirish"
    ],
    "answer": "Konvektiv, kontakt va aralash"
  },
  {
    "id": 246,
    "question": "Quritgichlarning eng asosiy ishchi organlarini ayting?",
    "options": [
      "Quritish barabani",
      "Val va o’q",
      "Setkali baraban",
      "Ventilyator va o’txona"
    ],
    "answer": "Quritish barabani"
  },
  {
    "id": 247,
    "question": "Tozalagichlar qanday tasniflanadi?",
    "options": [
      "Paxtani yirik va mayda iflosliklardan tozalash mashinalari",
      "Paxtani boltlardan tozalash mashinalari",
      "Paxtani toshlardan tozalash mashinalari",
      "Paxtani shhoxlardan tozalash mashinalari"
    ],
    "answer": "Paxtani yirik va mayda iflosliklardan tozalash mashinalari"
  },
  {
    "id": 248,
    "question": "Mayda ifloslik tozalagichlari tozalash usuli bo’yicha bo’yicha qanday tasniflanadi?",
    "options": [
      "Pnevmatik, pnevmomexanik  va mexanik",
      "Bir marta va ko’p marta ta’sir qiluvchi",
      "Bir barabanli va ko’p barabanli",
      "Barabanli, shnekli va pnevmomexanik"
    ],
    "answer": "Pnevmatik, pnevmomexanik  va mexanik"
  },
  {
    "id": 249,
    "question": "Yirik ifloslik tozalagichlari bir turdagi ishchi bosqichlari soniga qarab qanday tasniflanadi?",
    "options": [
      "Ko’p bosqichli va bir bosqichli",
      "Alohida va bateria tozalagichlari",
      "Mashinada ishlayotgan operator tomonidan qo’lda bajariladigan va maxsusboshqaruvchi qurilma yordamida avtomatik bajariladigan yirik ifloslik tozaligichlari",
      "Bir marta va ko’p martali ta’sir qiluvchi"
    ],
    "answer": "Ko’p bosqichli va bir bosqichli"
  },
  {
    "id": 250,
    "question": "Ishqalanish kuchi ta`sir etadigan maydоn?",
    "options": [
      "Tоla va ular o’rtasida hamda tоlalar bilan cho’zish asbоbining detallari o’rtasida ishqalanish kuchi ta`sir qilayotgan fazо ishqalanish kuchining ta`sir etash yuzasi deb ataladi",
      "Tоlalarning bir-biriga nisbatan siljiy оladigan yuzani cho’zish maydоni deyiladi",
      "Tolalar o’rtasidagi bo’ladigan qarshilikni yenguvchi kuch cho’zish kuchi deb ataladi",
      "Tоlalarning qanday harakat qilishi va qaysi jоyda bir tezlikdan ikkinchi tezlikka o’tishi оlinadigan mahsulоtning tekis nоtekisligiga ta`sir qiladi"
    ],
    "answer": "Tоla va ular o’rtasida hamda tоlalar bilan cho’zish asbоbining detallari o’rtasida ishqalanish kuchi ta`sir qilayotgan fazо ishqalanish kuchining ta`sir etash yuzasi deb ataladi"
  },
  {
    "id": 251,
    "question": "Cho’zish kuchi nima?",
    "options": [
      "Mahsulоt cho’zilayotganda hosil bo’ladigan qarshilikni yenguvchi kuch cho’zish kuchi deb ataladi",
      "Tоlalarning bir-biriga nisbatan siljiy оladigan yuzani cho’zish maydоni deyiladi",
      "Tоlalar o’rtasida va tоlalar bilan cho’zish asbоbining detallari o’rtasida ishqalanish kuchi ta`sir qilayotgan fazо ishqalanish kuchining ta`sir etash yuzasi deb ataladi",
      "Tоlalarning qanday harakat qilishi va qaysi jоyda bir tezlikdan ikkinchi tezlikka o’tishi оlinadigan mahsulоtning tekis nоtekisligiga ta`sir qiladi"
    ],
    "answer": "Mahsulоt cho’zilayotganda hosil bo’ladigan qarshilikni yenguvchi kuch cho’zish kuchi deb ataladi"
  },
  {
    "id": 252,
    "question": "Arrali jinlarning tolasi arra tishlaridan ajratib olish usuli bo’yicha tasniflanishini ayting?",
    "options": [
      "Tolani cho’tkalar yoki arrali barabanlar bilan ajratadigan mexanik ajratishli va havo oqimi bilan ajratadigan havoli ajratishli",
      "Yuqoridan ajratishli va pastdan ajratishli",
      "Paxta homashyo valigini faqat arrali tsilindr yuritadigan  va xomashyo valigi harakatini qo’shimcha tezlashtirgichli",
      "Arralar soni 80 ta, 90 ta, 100 ta va 130 ta bilan tavsiflanadi"
    ],
    "answer": "Tolani cho’tkalar yoki arrali barabanlar bilan ajratadigan mexanik ajratishli va havo oqimi bilan ajratadigan havoli ajratishli"
  },
  {
    "id": 253,
    "question": "Arrali jinlarga qanday asosiy texnologik talablar qo’yilgan?",
    "options": [
      "Unumdorlikni nazorat va rostlash asbob va mexanizmlarining mavjudligi, chigitlarning qoldiq tukdorligini nazorat va rostlash asbob va vositalaring mavjudligi",
      "Chigitdan tola to’la ajratilishi, tolada jinlash nuqsonlari bo’lmasligi, chigitlarning shikastlanmasligi",
      "Tolador chigitlarning toza chigitlarga aralashmasligi, jinning o’luk va iflosliklar bo’yicha yuqori tozalash samaradorligi, o’lukka tola aralashishining ishonchli rostlanmaydi",
      "Ish unumdorlikni nazorat va rostlash asbob va mexanizmlarining mavjudligi, chigitlarning qoldiq tukdorligini nazorat va rostlash asbob va vositalaring mavjudligi"
    ],
    "answer": "Unumdorlikni nazorat va rostlash asbob va mexanizmlarining mavjudligi, chigitlarning qoldiq tukdorligini nazorat va rostlash asbob va vositalaring mavjudligi"
  },
  {
    "id": 254,
    "question": "Arrali jinlarning asosiy organlariga nimalar kiradi?",
    "options": [
      "Arrali tsilindr; kolosnikli panjara; tola ajratish moslamasi (havo kamerasi)",
      "Korpus, tola ajratish moslamasi (havo kamerasi)",
      "Vallar, tola ajratish moslamasi (havo kamerasi)",
      "Mexanik qismlari, tola ajratish moslamasi (havo kamerasi)"
    ],
    "answer": "Arrali tsilindr; kolosnikli panjara; tola ajratish moslamasi (havo kamerasi)"
  },
  {
    "id": 255,
    "question": "Jinlash jarayoniga qanday asosiy talablar  qo’yiladi?",
    "options": [
      "Tolaga va chigitga mexanik shikast etishiga yo’l bermaslik; jinlash paytida chigitdan, tolani to’la ravishda ajratib olinishini amalga oshirilish",
      "Tozalash, jinlash paytida chigitdan, tolani to’la ravishda ajratib olinishini amalga oshirilish",
      "Sifatli momiq olish",
      "Sifatli chigit olish"
    ],
    "answer": "Tolaga va chigitga mexanik shikast etishiga yo’l bermaslik; jinlash paytida chigitdan, tolani to’la ravishda ajratib olinishini amalga oshirilish"
  },
  {
    "id": 256,
    "question": "Arrali jinlar asosiy ishchi organlarining xususiyatlarini ayting?",
    "options": [
      "Arraga tolalarni ilashtirish xususiyatining yuqori bo’lishi; arralarning valda bikr va mahkam o’rnashi, ishchi sirtlarning tozaligi 0,63...1,25 mk yoki 3,2...6,3 mk dan past bo’lmasligi",
      "Faqat arraga tolalarni ilashtirish xususiyatining yuqori bo’lishi; arralarning valda bikr va mahkam o’rnashi, ishchi sirtlarning tozaligi 0,3...0,25 mk yoki 1,2...1,3 mk dan past bo’lmasligi",
      "Faqat ishchi sirtlarning tozaligi 0,64...1,27 mk yoki 3,7...6,7 mk dan past bo’lmasligi",
      "Egilish bikrligining yuqori bo’lishi; mustahkamligi va yeyilishbardoshligining yuqori bo’lishi v.h."
    ],
    "answer": "Arraga tolalarni ilashtirish xususiyatining yuqori bo’lishi; arralarning valda bikr va mahkam o’rnashi, ishchi sirtlarning tozaligi 0,63...1,25 mk yoki 3,2...6,3 mk dan past bo’lmasligi"
  },
  {
    "id": 257,
    "question": "Arrali jin ishchi qismlarining o’zaro joylashishi qanday?",
    "options": [
      "Ishchi qismlarining geometriyasi va fazoviy o’zaro joylashishi to’g’ri bo’lishining ahamiyati katta",
      "Jin ishchi qismlarining geometriyasi va fazoviy o’zaro joylashishi farqi yo’q",
      "Jin ishchi qismlarining geometriyasi va fazoviy o’zaro joylashishi qiya bo’lishining ahamiyati katta",
      "Ba’zi ishchi qismlarining geometriyasi va fazoviy o’zaro joylashishi ihtiyoriy bo’lishi mumkin"
    ],
    "answer": "Ishchi qismlarining geometriyasi va fazoviy o’zaro joylashishi to’g’ri bo’lishining ahamiyati katta"
  },
  {
    "id": 258,
    "question": "Valikli jinlarga qo’yiladigan asosiy texnologik talablarni ayting?",
    "options": [
      "Tola ajaratish jarayonida chigit va tolalar shikastlanmasligi va tola nuqsonlari hosil bo’lmasligi",
      "Tolalarni ajaratish jarayonida chigit va tolalar shikastlanmasligi va tola nuqsonlari hosil bo’lishligi",
      "Tolalarga shkastlangan chigitlar aralashmasligi; tolaning ifloslanish minimal bo’lmasligi",
      "Chigitlarga tolali chigitlar aralashmasligi; ta’minlash va paxtani iflosliklardan tozalashni rostlash uchun ta’minlagich tozalagichning mavjud emas"
    ],
    "answer": "Tola ajaratish jarayonida chigit va tolalar shikastlanmasligi va tola nuqsonlari hosil bo’lmasligi"
  },
  {
    "id": 259,
    "question": "Ta’minlagichlar va paxtani ishchi barabanga uzatish organlari nimalar kiradi?",
    "options": [
      "Ignali baraban, tekislovchi va tezlatuvchi valiklar",
      "Val va unga o’rnatilgan shetkalardan iborat",
      "Val va unga o’rnatilgan arralardan iborat",
      "Baraban va unga o’rnatilgan vallardan iborat"
    ],
    "answer": "Ignali baraban, tekislovchi va tezlatuvchi valiklar"
  },
  {
    "id": 260,
    "question": "Valikli jinning asosiy ishchi barabani nimadan iborat?",
    "options": [
      "Po’lat val va unga o’rnatilgan disklardan iborat",
      "Yog’och val va unga o’rnatilgan shetkalardan iborat",
      "Temir val va unga o’rnatilgan arralardan iborat",
      "Plastik val va unga o’rnatilgan vallardan iborat"
    ],
    "answer": "Po’lat val va unga o’rnatilgan disklardan iborat"
  },
  {
    "id": 261,
    "question": "Qo’zg’almas pichoq nimadan iborat?",
    "options": [
      "Pichoq va maxsus prujinal, maxsus planka, deka",
      "Val va unga o’rnatilgan shetkalardan iborat",
      "Pichoq, qirg’ich va unga o’rnatilgan tig’lardan iborat",
      "Pichoq, arra va ular o’rnatilgan vallardan iborat"
    ],
    "answer": "Pichoq va maxsus prujinal, maxsus planka, deka"
  },
  {
    "id": 262,
    "question": "Halqali yigirish mashinalarining balandligini ortishiga ta’sir qiluvchi omillar nima?",
    "options": [
      "Urchuq va cho’zuvchi asbob hamda pilik o’ramining balandligi",
      "Mexanizmlarning  balandligi",
      "Ergonomikadan kelib chiqadi, ishchining balandligi",
      "Ragulkaning balandligi"
    ],
    "answer": "Urchuq va cho’zuvchi asbob hamda pilik o’ramining balandligi"
  },
  {
    "id": 263,
    "question": "Yigirish mashinalaridaburchak nima?",
    "options": [
      "Yigirish mashinalarining cho’zish asboblarini rama teksligiga nisbatan qiya o’rnatilishi",
      "Pnevmomexanik yigirish mashinalarining o’rash mexanizmi ko’tarilish burchagi",
      "Pnevmomexanik yigirish mashinalarining o’ramni qiyalik burchagi",
      "Halqali yigirish mashinlarida ipni buralish burchagi"
    ],
    "answer": "Yigirish mashinalarining cho’zish asboblarini rama teksligiga nisbatan qiya o’rnatilishi"
  },
  {
    "id": 264,
    "question": "Halqali yigirish mashinasining yuritmasini vazifasi nima?",
    "options": [
      "Texnologik tezlikni ta’minlash",
      "Valni aylantirish",
      "Rogulkani aylantirish",
      "Iplarni o’rash"
    ],
    "answer": "Texnologik tezlikni ta’minlash"
  },
  {
    "id": 265,
    "question": "Halqali yigirish mashinasining cho’zuvchi asbobida asisiy cho’zish jarayono qaysi oraliqda bo’ladi?",
    "options": [
      "Silindrlarni II va III qatorlari orasida",
      "Silindrlarni, plankani I va II qatorlari orasida",
      "Silindrlarni, plankani II va III qatorlari orasida",
      "Faqat silindrlarni III qatordan keyin"
    ],
    "answer": "Silindrlarni II va III qatorlari orasida"
  },
  {
    "id": 266,
    "question": "Cho’zuvchi asboblar vazifasi nima?",
    "options": [
      "Tolani qo’shish va cho’zish orqali tarkibi va xossalari bo’yicha bir tekis pilta, pilik va ipni xosil qilishdir",
      "Iplarni qo’shish va cho’zish orqali tarkibini, pilik va ipni xosil qilishdir",
      "Momiqni qo’shish va cho’zish orqali xossalarini xosil qilishdir",
      "Paxtani qo’shish va cho’zish orqali yog’on ip xosil qilishdir"
    ],
    "answer": "Tolani qo’shish va cho’zish orqali tarkibi va xossalari bo’yicha bir tekis pilta, pilik va ipni xosil qilishdir"
  },
  {
    "id": 267,
    "question": "Yigirish mashinalarining cho’zuvchi asboblari turlari?",
    "options": [
      "NV-OV, VV, SVV",
      "NV-OVV, VV, SW",
      "NP, OLL, WW, SD",
      "NL, OV, WS, SO"
    ],
    "answer": "NV-OV, VV, SVV"
  },
  {
    "id": 268,
    "question": "Cho`zish asbobdagi old tomondagi valikka yuklanish qanday?",
    "options": [
      "83,3-93,1 N (8,5-9,5 kgk)",
      "68,6-78,4 N (7,0-8 kgk)",
      "49-58,8 N (5-6 kgk)",
      "93,3-93,5 N (9,7-9,8 kgk)"
    ],
    "answer": "83,3-93,1 N (8,5-9,5 kgk)"
  },
  {
    "id": 269,
    "question": "SKF cho`zish asbob chiqish valigidagi yuklanish qanday, kg?",
    "options": [
      "10, 14, 18",
      "9, 13, 17",
      "9, 13, 15",
      "13, 15, 19"
    ],
    "answer": "10, 14, 18"
  },
  {
    "id": 270,
    "question": "Halqali yiguruv mashinalari riftsilindrlarini qanday materialdan tayyorlanadi?",
    "options": [
      "Po`lat 10 yo`ki 15, 45",
      "Legirlangan po`lat 10 yo`ki 15 tegishli termik ishlongv berilgan",
      "Legirlangan 45 markalardan YuCHT yordamida sirti toblangan tayyorlanadi",
      "Titan qotishmalaridan TiNc 45 ++++++ Halqa va yugurdak tezligini ko’rsating?",
      "34-36 m/s",
      "14-16 m/s",
      "24-26 m/s",
      "54-56 m/s"
    ],
    "answer": "34-36 m/s"
  },
  {
    "id": 271,
    "question": "Yigirish mashinalarida qo’llaniladigan halqa diametri qanday?",
    "options": [
      "Gorizontal devorli halqalar uchun u 29 mm dan 105 mm gacha, konussimon halaqalar va vertikal devorli halqalar uchun 32 mm dan 166 mm gacha",
      "Gorizontal, vertikal va  frontal devorli halqalar uchun u 9 mm dan 15 mm gacha, konussimon halaqalar va vertikal devorli halqalar uchun 30 mm dan 166 mm gacha",
      "Vertikal, gorizontal va frontal devorli halqalar uchun u 20 mm dan 100 mm gacha, konussimon halaqalar va vertikal devorli halqalar uchun 32 mm dan 166 mm gacha",
      "Frontal va gorizontal devorli halqalar uchun u 59 mm dan 105 mm gacha, konussimon halaqalar va vertikal devorli halqalar uchun 52 mm dan 166 mm gacha"
    ],
    "answer": "Gorizontal devorli halqalar uchun u 29 mm dan 105 mm gacha, konussimon halaqalar va vertikal devorli halqalar uchun 32 mm dan 166 mm gacha"
  },
  {
    "id": 272,
    "question": "Yigirish mashinalarida qo’llaniladigan yugurdaklarning turlarini ayting?",
    "options": [
      "Ellipssimon, to’g’ri belli ellipssimon; S shaklli; qayrilgan oyoqli S shakldagi",
      "Ellipssimon va to’rtburchak, dumaloq, qayrilgan oyoqli S shakldagi",
      "S shaklli, ellipssimon, oltiburchakli",
      "Qayrilgan oyoqli, ellipssimon, S shaklli va dumaloq"
    ],
    "answer": "Ellipssimon, to’g’ri belli ellipssimon; S shaklli; qayrilgan oyoqli S shakldagi"
  },
  {
    "id": 273,
    "question": "Urchuqlarning konstruktsiyasi qanday talablar qo’yilgan?",
    "options": [
      "Urchuqni belgilangan tezlikda ravon, tinch, tebranmasdan aylanishi va yengil to`xtashi kerak",
      "Urchuqlar belgilangan tezlikda tez aylanishi va aylanganda uchqun chiqarmasligi shart",
      "Urchuqlar belgilangan vazndan oshib ketmasligi va elastik bo’lishi shart",
      "Urchuqlarga kuch berilganda elastik bo’lishi va yengil to’xtashi hamda qizib ketmasligi shart"
    ],
    "answer": "Urchuqni belgilangan tezlikda ravon, tinch, tebranmasdan aylanishi va yengil to`xtashi kerak"
  },
  {
    "id": 274,
    "question": "Urchuqlarning konstruktsiyasida qo’llaniladigan materiallar qattiqligini ayting?",
    "options": [
      "Tovon va tsilindrik qismi – HRC 62, qolgan qismlari esa - HRC 52 qattiqlikkacha",
      "Tovon va tsilindrik qismi – HRC 12, qolgan qismlari esa - HRC 15 qattiqlikkacha",
      "Tovon va tsilindrik qismi – HRC 16, qolgan qismlari esa - HRC 12 qattiqlikkacha",
      "Tovon va tsilindrik qismi – HRC 72, qolgan qismlari esa - HRC 62 qattiqlikkacha"
    ],
    "answer": "Tovon va tsilindrik qismi – HRC 62, qolgan qismlari esa - HRC 52 qattiqlikkacha"
  },
  {
    "id": 275,
    "question": "O’ramning zichligi deb nimaga aytiladi?",
    "options": [
      "Tayyorlangan o’ram tanasining birlik hajmida joylashgan ipning massasi tushuniladi",
      "O’ramni kalavada bir hajmli toy ip massasi tushuniladi, bir hajmli ip massasi tushuniladi",
      "O’ramning har xil hajmli toy ip massasi tushuniladi",
      "Bir hajmli ip massasi va o’ram pilita tushuniladi"
    ],
    "answer": "Tayyorlangan o’ram tanasining birlik hajmida joylashgan ipning massasi tushuniladi"
  },
  {
    "id": 276,
    "question": "O’ralgan ipning strukturasi qaysi parametrlardan iborat?",
    "options": [
      "Ko’tarilishi va pastga tushish burchagi, o’ramning qadami, yarim qatlami qalinligi",
      "Ko’tarilish va pastga tushish burchagi va rogulkani harakat qadami hamda tezligi",
      "O’ramning qadami va rogulkani harakat qadami hamda tezligi",
      "Yarim qatlami qalinligi va rogulkani harakat qadami hamda balandligi"
    ],
    "answer": "Ko’tarilishi va pastga tushish burchagi, o’ramning qadami, yarim qatlami qalinligi"
  },
  {
    "id": 277,
    "question": "Arqoq ip o’raladigan g`altak qaysi qismlardan iborat bo’ladi?",
    "options": [
      "Uyacha va tana, tepa qismi, o`ramosti, zahira",
      "Badan uyacha, tepa qismi, o`ramosti va zahira",
      "Uyacha, tana, zahira, o`ramosti va ostki qism",
      "Zahira, o`ramosti, tan ava o’rta qism"
    ],
    "answer": "Uyacha va tana, tepa qismi, o`ramosti, zahira"
  },
  {
    "id": 278,
    "question": "O’ramlarning ko’tarilish burchagi nima?",
    "options": [
      "O’ramlarning ko’tarilish burchagi  deb o’ram tanasi o’qiga perpendikulyar tekislik va joriy nuqtadagi o’ramga urinma orasidagi burchakka aytiladi",
      "Iplarni o’rash qatlami deb o’rash mexanizmining bitta tsiklida o’ram tanasida o’raladigan ipning egallagan hajmiga aytiladi",
      "Iplarni kalavaning mustahkamligi, o’ralgan ipning massasi va uzunligi, o’ramning muvozanati, navbatdagi ishlov berishda nuqsonga chiqib ketadigan iplarning miqdori o’ramning strukturasi va shakliga bog’liq bo’ladi",
      "O’ramning strukturasi va shakli chuvatishning belgilangan tezligida ipning o’ramdan sochilib ketmasdan kalavadan yengil va erkin chuvalishiga imkon tug’dirishi kerak"
    ],
    "answer": "O’ramlarning ko’tarilish burchagi  deb o’ram tanasi o’qiga perpendikulyar tekislik va joriy nuqtadagi o’ramga urinma orasidagi burchakka aytiladi"
  },
  {
    "id": 279,
    "question": "To’quv dastgohlarining tasniflanishini ayting?",
    "options": [
      "Ular texnologik jarayonlarni avtomatlashtirish darajasiga ko’ra mexanik va avtomatik; matoning kengligiga ko’ra – serbar, kambar va tasma; matoning ishlatilishiga ko’ra – oddiy va maxsus;",
      "Jarayonni avtomatlashtirish darajasiga ko’ra mexanik va avtomatik; matoning kengligiga ko’ra – serbar, kambar va jilvirli; matoning ishlatilishiga ko’ra – oddiy va maxsus hamda murakkab;",
      "Miqdoridagi ko’rsatkichlarga jarayon sodir bo’ladigan joylar – zonalar soni kiradi va bu belgi bo’yicha dastgohlar bir zonali (1A) va ko’p zonali (1B) turlarga bo’linadi",
      "Sifat ko’rsatkichlariga mato hosil qilish usuli kiradi va bu belgi bo’yicha dastgohlar arqoq butun en bo’yicha uriladigan davriy (DA) va uzluksiz (DB) turlarga bo’linadi"
    ],
    "answer": "Ular texnologik jarayonlarni avtomatlashtirish darajasiga ko’ra mexanik va avtomatik; matoning kengligiga ko’ra – serbar, kambar va tasma; matoning ishlatilishiga ko’ra – oddiy va maxsus;"
  },
  {
    "id": 280,
    "question": "Tikuv mashinalarining vazifasiga ko`ra turlarini ayting?",
    "options": [
      "Moki baxyali to`g`ri baxyaqator mashinalar; bir ipli zanjirsimon baxyali to`g`ri baxyali to`g`ri baxyaqator mashinalar; ko`p ipli zanjirsimon baxyali to`g`ri baxyaqator mashinalar",
      "Mokisiz sinik baxyaqator mashinalar; tugma va boshka furnituralarni kadaydigan; operatsiyalar talonini chatadigan va kalta choklarni tikadigan yarim avtomat mashinalar",
      "Ilgakli yurmaydigan yarim avtomat mashinalar; buyumning ayrim detallarga ishlov beradigan yarim avtomat mashinalar; yurmash mashinalari; yashirin baxyali mashinalar",
      "Ilgaksizyurmaydigan yarim avtomat mashinalar; buyumning ayrim detallarga ishlov beradigan yarim avtomat mashinalar; yurmash mashinalari; yashirin baxyali mashinalar"
    ],
    "answer": "Moki baxyali to`g`ri baxyaqator mashinalar; bir ipli zanjirsimon baxyali to`g`ri baxyali to`g`ri baxyaqator mashinalar; ko`p ipli zanjirsimon baxyali to`g`ri baxyaqator mashinalar"
  },
  {
    "id": 281,
    "question": "Cho’zuvchi juftlar konstruktsiyasi qanday?",
    "options": [
      "Cho’zuvchi juftlar tоlalarning o’zi bilan birga yaxshi  ilashtirib ketishi va ularga o’z tezligini to’la berishi uchun tsilindirlar taram taram qilib yasaladi",
      "Tоlalarning nоto’g’ri harakat qilishi zo’rayadi va cho’zishda  paydо  bo’ladigan qo’shimcha nоtekislik ko’payadi",
      "Hech qanday juftda qisilmagan tоlalar ketingi juftdan     ajralib chiqayotgan paytda shu juft tezligida harakat qiladi",
      "Ketingi juftda kisilgan tоlalar o’rta tezlik bilan harakat qiladi; oldingi juftda qisilgan tоlalar yuqori tezlik bilan harakat qiladi"
    ],
    "answer": "Cho’zuvchi juftlar tоlalarning o’zi bilan birga yaxshi  ilashtirib ketishi va ularga o’z tezligini to’la berishi uchun tsilindirlar taram taram qilib yasaladi"
  },
  {
    "id": 282,
    "question": "Cho’zish maydоni haqida tushunchani ayting?",
    "options": [
      "Tоlaning bir-biriga nisbatan siljiy оladigan yuzani cho’zish maydоni deyiladi",
      "Tоlalar o’rtasida va tоlalar bilan cho’zish asbоbining detallari o’rtasida ishqalanish kuchi ta`sir qilayotgan fazо ishqalanish kuchining ta`sir etash yuzasi deb ataladi",
      "Mahsulоtlar cho’zilayotganda hosil bo’ladigan qarshilikni yenguvchi kuch cho’zish kuchi deb ataladi",
      "Tоlalarning qanday harakat qilishi va qaysi jоyda bir tezlikdan ikkinchi tezlikka o’tishi оlinadigan mahsulоtning tekis nоtekisligiga ta`sir qiladi"
    ],
    "answer": "Tоlaning bir-biriga nisbatan siljiy оladigan yuzani cho’zish maydоni deyiladi"
  },
  {
    "id": 283,
    "question": "Valikli jin asosiy ishchi organlarining mustahkamlikka hisoblashda nimaga e’tibor beriladi?",
    "options": [
      "Asosiy ishqalanish kuchi hisobiga",
      "Faqat ixtiyoriy kuch hisobiga",
      "Bosim ta’siri hisobiga",
      "Aylanma harakat hisobiga"
    ],
    "answer": "Asosiy ishqalanish kuchi hisobiga"
  },
  {
    "id": 284,
    "question": "Valikli jinda aylanma urish organlari turini ayting?",
    "options": [
      "Yumshoq va qattiq uradigan",
      "Sekin uradigan va qattiq uradigan",
      "Tez uradigan",
      "Uzlukli uradigan"
    ],
    "answer": "Yumshoq va qattiq uradigan"
  },
  {
    "id": 285,
    "question": "Iplarni to’qishdan oldin qanday qorishmaga solinadi?",
    "options": [
      "Oxor aralashmasiga",
      "Kislotali suvga",
      "Parafin aralashmasiga",
      "Yelimli suvga"
    ],
    "answer": "Oxor aralashmasiga"
  },
  {
    "id": 286,
    "question": "Qo’zg’almas pichoqni loyhalashda nimaga e’tibor beriladi?",
    "options": [
      "Jinlovchi valikka bosilish kuchiga",
      "Jinlovchi, linterlovchi valiklarni tezligiga",
      "Faqat jinlovchi valikni o’lchamiga",
      "Faqat tolaning miqdoriga"
    ],
    "answer": "Jinlovchi valikka bosilish kuchiga"
  },
  {
    "id": 287,
    "question": "Mashinalarini ishlatish jarayonida bilan uning ishlash qobiliyati pasayib boradi?",
    "options": [
      "asta-sekinlik bilan pasayadi",
      "sekinlik bilan pasayadi",
      "geometrik progressiya asosida",
      "arefmetik progressiya asosida",
      "jadal pasayadi"
    ],
    "answer": "asta-sekinlik bilan pasayadi"
  },
  {
    "id": 288,
    "question": "Tarmoq mashinalarining texnik holatini qanday aniqlash mumkin.",
    "options": [
      "texnik diagnostikalash orqali",
      "joriy ta’mirlash orqali",
      "kapital ta’mirlash orqali",
      "energetik sarfni ortishi orqali",
      "jadal pasayadi"
    ],
    "answer": "texnik diagnostikalash orqali"
  },
  {
    "id": 289,
    "question": "Detallarning ishqalanuvchi juftliklarini qizishini … aniqlash mumkin",
    "options": [
      "termik bo‘yoqning o‘zgarishida",
      "detalni sinib uvalanib ketishida",
      "detalni korroziyaga uchrashida",
      "ishlamasdan qolishdagi tekshirishda"
    ],
    "answer": "termik bo‘yoqning o‘zgarishida"
  },
  {
    "id": 290,
    "question": "Tarmoq mashinalarini samaradorligi ko‘pincha … bog‘liq",
    "options": [
      "texnik holatiga",
      "ish unumdorligiga",
      "mashinaning sozlanishiga",
      "mashinaning nosozligiga"
    ],
    "answer": "texnik holatiga"
  },
  {
    "id": 291,
    "question": "Jihozni ishlatish sharoiti ba‘zi hollarda … bog‘liq.",
    "options": [
      "texnik ko‘rsatkichlariga",
      "mexanik ko‘rsatkichlariga",
      "jihozni texnik sozligiga",
      "ishchilarning malakasiga"
    ],
    "answer": "texnik ko‘rsatkichlariga"
  },
  {
    "id": 292,
    "question": "Tarmoq mashinalarning ishlash qobiliyatining pasayish quyidagicha xarakterlanadi",
    "options": [
      "texnik ko’rsatkichini pasayishi bilan",
      "mashinada titrash paydo bo’lishi bilan",
      "ish unumdorligini pasayishi bilan",
      "energetik sarfni oshib borishi bilan"
    ],
    "answer": "texnik ko’rsatkichini pasayishi bilan"
  },
  {
    "id": 293,
    "question": "Ishqalanish nechta turga ajraydi?",
    "options": [
      "4",
      "3",
      "8",
      "5"
    ],
    "answer": "4"
  },
  {
    "id": 294,
    "question": "Mashinalarining texnik holati qanday baholanadi?",
    "options": [
      "mashinalarning strukturali parametrlari bilan",
      "mashina uzellarining tarkibiy parametrlari bilan",
      "ish unumdorligi bilan",
      "energetik sarf bilan"
    ],
    "answer": "mashinalarning strukturali parametrlari bilan"
  },
  {
    "id": 295,
    "question": "Strukturali parametrlar nimalar bilan xarakterlanadi?",
    "options": [
      "mexanik, termik, rejali geometrik o‘lchamlar, akustika, elektrik",
      "mexanik, gidromexanik, texnologik, rejali geometrik o‘lchamlar",
      "mexanik, termik, akustika, elektrik",
      "faqat texnologik va mexanik parametrlari"
    ],
    "answer": "mexanik, termik, rejali geometrik o‘lchamlar, akustika, elektrik"
  },
  {
    "id": 296,
    "question": "Mashinaning strukturali parametrining ruxsat etilgan miqdori.",
    "options": [
      "nosozlik chegarasi",
      "ishlash chegarasi",
      "bosim chegarasi",
      "temperatura chegarasi"
    ],
    "answer": "nosozlik chegarasi"
  },
  {
    "id": 297,
    "question": "Mashina yoki elementning texnik holatini baholash nima deb ataladi.",
    "options": [
      "texnik diagnostikalash",
      "ko’rikdan o’tkazish",
      "kapital ta’mirlash",
      "qarovdan o’tkazish"
    ],
    "answer": "texnik diagnostikalash"
  },
  {
    "id": 298,
    "question": "Mashina yoki detalning texnik holatini baholash natijasi nima deb ataladi.",
    "options": [
      "tekshirish",
      "sinov",
      "nazorat",
      "Sozlash"
    ],
    "answer": "tekshirish"
  },
  {
    "id": 299,
    "question": "Diagnostikaning qanday turlari mavjud",
    "options": [
      "integral va differensial",
      "cheksiz va davriy",
      "uzlukli va uzluksiz",
      "o’zgarmas va o’zgaruvchan"
    ],
    "answer": "integral va differensial"
  },
  {
    "id": 300,
    "question": "Mashinalarining texnik holatini diagnostikalash uchun qanday usullari qo‘llanililadi?",
    "options": [
      "priborli va asbobli",
      "cheksiz va davriy",
      "uzlukli va uzluksiz",
      "o’zgarmas va o’zgaruvchan"
    ],
    "answer": "priborli va asbobli"
  },
  {
    "id": 301,
    "question": "Tarmoq vfshinalarining elektrodvigatellarining sarflanadigan quvvati (N) W1 vaW2 vattmetrlar bo’yicha qanday topiladi.",
    "options": [
      "algebrik yig‘indisi orqali",
      "asboblarni nisbati boyicha",
      "ko'paytmasi orqali",
      "Ayrish orqali topiladi"
    ],
    "answer": "algebrik yig‘indisi orqali"
  },
  {
    "id": 302,
    "question": "Ta‘mirlash xizmati qaysi vazifalarni amalga oshiradi",
    "options": [
      "ta’mirlash, uskunalarni montaj qilish, ishchi qismlarni qayta tiklash",
      "qismlarni tayyorlash, detalni tiklash, detallarga mexanik ishlov berish",
      "uskunalarni takomillashtirish, yeyilgan qismlarni qayta tiklash, uskunalarni montaj qilish",
      "uskunalar va apparatlarni sozlash, murakkab yig‘ish-bo‘laklash ishlarini amalga oshirish"
    ],
    "answer": "ta’mirlash, uskunalarni montaj qilish, ishchi qismlarni qayta tiklash"
  },
  {
    "id": 303,
    "question": "Detalning geometrik o`lchami oshib borishi charchash mustahkamligiga qanday ta`sir qiladi?",
    "options": [
      "ta’sir etmaydi",
      "o`lcham ortadi",
      "charchash mustahkamligi kamayadi",
      "charchash mustahkamligi oshib boradi"
    ],
    "answer": "ta’sir etmaydi"
  },
  {
    "id": 304,
    "question": "Mashinalarga texnik xizmat ko‘rsatish vaqtida qanday bo‘laklanadi.",
    "options": [
      "qisman bo’laklanadi",
      "to‘liq bo’laklanadi",
      "mashina bo‘laklanmaydi",
      "mashina to‘liq bo’laklanadi"
    ],
    "answer": "qisman bo’laklanadi"
  },
  {
    "id": 305,
    "question": "Korxonada montaj ishlari kim tomonidan boshqariladi?",
    "options": [
      "muhandis",
      "Mexanik",
      "korxona rahbari",
      "korxona ustasi"
    ],
    "answer": "muhandis"
  },
  {
    "id": 306,
    "question": "Mashinani bo‘laklash jarayonida detalni ……yo‘l qo‘yilmasligi lozim",
    "options": [
      "ishdan chiqishiga",
      "detalni sinishiga",
      "detalni yeyilishiga",
      "asbobni qizishiga"
    ],
    "answer": "ishdan chiqishiga"
  },
  {
    "id": 307,
    "question": "Qabul qilingan bo‘laklash texnologiyasi jarayoni qanday olib borilishi mumkin.",
    "options": [
      "ketmaket va parallel",
      "uzlukli va uzluksiz",
      "faqat oqimli",
      "faqat guruxli"
    ],
    "answer": "ketmaket va parallel"
  },
  {
    "id": 308,
    "question": "Mashinalarni bo‘laklashda va yig‘ishda qanday asboblar qo‘llaniladi?",
    "options": [
      "umumiy va maxsus",
      "universal va maxsus",
      "ixtisoslashgan",
      "Mexanizasiyalashgan"
    ],
    "answer": "umumiy va maxsus"
  },
  {
    "id": 309,
    "question": "Ayrim hollarda bo’laklash jarayonida detallar shikastlanmasligi uchun necha gradusda qizdiriladi",
    "options": [
      "250-300 0C",
      "350-400 0C",
      "150-200 0C",
      "400-450 0C"
    ],
    "answer": "250-300 0C"
  },
  {
    "id": 310,
    "question": "Singan shpilka, vint yoki boltlar danday asboblar yordamida chiqarilidi?",
    "options": [
      "ekstraktorli bor",
      "syomnikli bor",
      "maxsus kalitlar",
      "maxsus ochqichlar"
    ],
    "answer": "ekstraktorli bor"
  },
  {
    "id": 311,
    "question": "Uskunalardan yechib olingan bo‘lak va qismlari qanday ajratiladi",
    "options": [
      "yaroqsiz va yaroqli detal hamda qismlar",
      "ta’mirlanadigan va ta’mirlanmaydigan",
      "ta’mirlanadigan yaroqli yoki ta‘mir talablilarga",
      "ta’mirlanadigan yaroqli yoki ta‘mir talablilarga"
    ],
    "answer": "yaroqsiz va yaroqli detal hamda qismlar"
  },
  {
    "id": 312,
    "question": "Mashinalarda detal va agregatlarni moy-loyli smolali hamda asfalt-smolali o‘tirindilarni oqim va sirkulyasiya usuli bilan tozalashda qanday preparatlar ishlatiladi?",
    "options": [
      "MS-6 MS-16 va MS-18 preparatlari",
      "kerosin va benzin MS-18 preparatlari",
      "suv va benzin MS-18 preparatlari",
      "suv va kerosin MS-18 preparatlari"
    ],
    "answer": "MS-6 MS-16 va MS-18 preparatlari"
  },
  {
    "id": 313,
    "question": "Uskuna qismlari tozalash, yuvish va quritishdan keyin har-xil o‘lchov asboblari:",
    "options": [
      "shtangensirkullar, shtangenchuqurlik o‘lchovchilari, mikrometrlar, mikrometrli shtixmasslar, mikrometrli chuqurlik o‘lchovchilar, indikatorlar, tekislikni aniqlovchi plitkalar, shuplar, rez’ba o‘lchagichlar burchaklar, universal burchak o‘lchagichlar",
      "mikrometrlar, mikrometrli shtixmasslar, mikrometrli chuqurlik o‘lchovchilar, indikatorlar, tekislikni aniqlovchi plitkalar, shuplar, rez’ba o‘lchagichlar, burchaklar, universal burchak o‘lchagichlar",
      "indikatorlar, tekislikni aniqlovchi plitkalar, shuplar, rez’ba o‘lchagichlar, burchaklar, universal burchak o‘lchagichlar",
      "shtangensirkullar shtangenchuqurlik o‘lchovchilari, mikrometrlar, mikrometrli shtixmasslar, mikrometrli chuqurlik o‘lchovchilar"
    ],
    "answer": "shtangensirkullar, shtangenchuqurlik o‘lchovchilari, mikrometrlar, mikrometrli shtixmasslar, mikrometrli chuqurlik o‘lchovchilar, indikatorlar, tekislikni aniqlovchi plitkalar, shuplar, rez’ba o‘lchagichlar burchaklar, universal burchak o‘lchagichlar"
  },
  {
    "id": 314,
    "question": "Detallarni tiklash texnologiyasida payvandlash amalga oshiriladi",
    "options": [
      "qo‘lda elektr yoyi va gaz alangasi yordamida",
      "gaz alangasi yordamida qo‘lda elektr yoyi yordamida",
      "gaz alangasi yordamida elektr yoyi yordamida",
      "gaz alangasi yordamida bosim ostida"
    ],
    "answer": "qo‘lda elektr yoyi va gaz alangasi yordamida"
  },
  {
    "id": 315,
    "question": "Ko‘p yeyilgan detallarni qo‘llaniladi",
    "options": [
      "flyuss ostida avtomatik yoy yordamida suyuqlantirib qoplash texnologiyasi",
      "gaz alangasi yordamida qo‘lda elektr yoyi yordamida",
      "gaz alangasi yordamida",
      "bosim ostida gaz alangasi yordamida"
    ],
    "answer": "flyuss ostida avtomatik yoy yordamida suyuqlantirib qoplash texnologiyasi"
  },
  {
    "id": 316,
    "question": "Flyus ostida avtomatik yoy yordamida suyuqlantirib qoplash unumdorligi necha kg/soatni tashkilqiladi.",
    "options": [
      "4",
      "3",
      "5",
      "1"
    ],
    "answer": "4"
  },
  {
    "id": 317,
    "question": "Sifatli qoplamalarning muhim shartlaridan biri yoyning turg‘unligiga bog‘liq bo‘lib, u quyidagi asosiy sabablarga bog‘liq",
    "options": [
      "flyuss tarkibi, flyus tok kuchi, tok kuchi va elektrod diametri orasidagi nisbat va boshqalar",
      "elektrodlar diametri orasidagi nisbat",
      "tok kuchi, flyus tarkibi, va elektrod diametri orasidagi nisbat",
      "elektrodlar diametri orasidagi nisbat"
    ],
    "answer": "flyuss tarkibi, flyus tok kuchi, tok kuchi va elektrod diametri orasidagi nisbat va boshqalar"
  },
  {
    "id": 318,
    "question": "Texnik diagnostikani maqsadi nimadan iborat?",
    "options": [
      "mashinalar va mexanizmni  qismlarga ajratmasdan, uni  texnik xolatini baholash va nosozliklarni aniqlash",
      "korxonada ishlab chiqarishni takomillashtirish, uni  texnik xolatini baholash va nosozliklarni aniqlash\\",
      "jihozni shovqinsiz ishlashini ta’minlash",
      "tamirlash jarayonini tezlitish"
    ],
    "answer": "mashinalar va mexanizmni  qismlarga ajratmasdan, uni  texnik xolatini baholash va nosozliklarni aniqlash"
  },
  {
    "id": 319,
    "question": "Texnik diagnostikani qaysi usuli mashina xolatini to’laqonli baholaydi?",
    "options": [
      "pribor va stendlarda diagnoz qo’yish",
      "subyektiv usul",
      "temperaturasini o’zgarishini tekshirish",
      "mashinada ishlab chiqarilgan buyumlar sifatini taxlil qilish"
    ],
    "answer": "pribor va stendlarda diagnoz qo’yish"
  },
  {
    "id": 320,
    "question": "Unumdorli payvand usulini qaysi biri vallarni o’zaro birlashtirishda ishlatiladi?",
    "options": [
      "kontaktliy ishqalanish vositasida payvandlash",
      "flyus ostida avtomatik payvandlash",
      "elektiroshlak usulida payvandlash",
      "vibroyoyy yordamida suyuqlantirib qoplash"
    ],
    "answer": "kontaktliy ishqalanish vositasida payvandlash"
  },
  {
    "id": 321,
    "question": "Vibroyoy yordamida suyuqlantirib qoplash qanday dastgoxda, sharoitda va muxitda amalga oshiriladi?",
    "options": [
      "tokarlik stanogida elektromagnit va mexanik vibratorli suyuqlantirish kallaklari yordamida flyus qatlami ostida. sovituvachi suyuqlikdan foydalanib va sovutmasdan",
      "tokar stanogida elektromagnit va mexanik vibratorli suyuqlantirish kallaklari yordamida",
      "sovituvachi suyuqlikdan foydalanib va sovutmasdan",
      "elektromagnit va mexanik vibratorli suyuqlantirish kallaklari yordamida flyus qatlami ostida"
    ],
    "answer": "tokarlik stanogida elektromagnit va mexanik vibratorli suyuqlantirish kallaklari yordamida flyus qatlami ostida. sovituvachi suyuqlikdan foydalanib va sovutmasdan"
  },
  {
    "id": 322,
    "question": "Yuqori temperaturalarda reaksiyalar asosan qarab o‘tadi",
    "options": [
      "chap tomondan o‘nga",
      "o‘ngdan chapga",
      "yuqoridan pastga",
      "pastdan yuqoriga"
    ],
    "answer": "chap tomondan o‘nga"
  },
  {
    "id": 323,
    "question": "Himoya gazi yoyi yordamida suyuqlantirib qoplashda qanday sim elektrodlar ishlatiladi?",
    "options": [
      "0,8-2,5 mmli Sv-08GS, Sv-10GS elektrodlar",
      "0,5-0,8 mm Sv-08GS, Sv-10GS elektrodlar",
      "0,4-0,5 mm Sv-08GS, Sv-10GS elektrodlar",
      "2,5-3,0 mm Sv-08GS, Sv-10GS elektrodlar"
    ],
    "answer": "0,8-2,5 mmli Sv-08GS, Sv-10GS elektrodlar"
  },
  {
    "id": 324,
    "question": "Avtomatik vibrokontaktli qoplashda elekrod detalga tegib turadi.",
    "options": [
      "davriy ravishda",
      "nodavriylik ravishda === davriylik va doimiy ravishda",
      "sinusoida qonuni bo’yicha"
    ],
    "answer": "davriy ravishda"
  },
  {
    "id": 325,
    "question": "Avtomatik vibrokontaktli qoplashda elekrod detalga davriy ravishda tegib turadi. Shunday ketma-ketlikda jaryon sekundiga necha marta takrorlanadi?",
    "options": [
      "50",
      "40",
      "60",
      "20"
    ],
    "answer": "50"
  },
  {
    "id": 326,
    "question": "Avtomatik vibrokontaktli qoplashda elekrod detalga davriy ravishda tegib turadi. Detalning aylanish chastotasi … gacha",
    "options": [
      "20 min-1",
      "25 min-1",
      "10 min-1",
      "5 min-1"
    ],
    "answer": "20 min-1"
  },
  {
    "id": 327,
    "question": "Vibroyoy yordamida suyuqlantirib qoplashda sovitish suyuqligining tarkibi:",
    "options": [
      "kaltsiyli soda - 60 g/l, texnikaviy sovun - 10-15 g/l",
      "kaltsiyli soda - 70 g/l, texnikaviy sovun - 10-11 g/l",
      "kaltsiyli soda - 40 g/l, texnikaviy sovun - 10-12 g/l",
      "kaltsiyli soda - 30 g/l, texnikaviy sovun - 10-13 g/l"
    ],
    "answer": "kaltsiyli soda - 60 g/l, texnikaviy sovun - 10-15 g/l"
  },
  {
    "id": 328,
    "question": "Vibroyoy jarayonida qanday  toklardan foydalaniladi",
    "options": [
      "o‘zgarmas, o‘zgaruvchan, pulslanuvchi",
      "o‘zgaruvchan, pulslanuvchi",
      "o‘zgarmas va pulslanuvchi",
      "o‘zgarmas va o‘zgaruvchan"
    ],
    "answer": "o‘zgarmas, o‘zgaruvchan, pulslanuvchi"
  },
  {
    "id": 329,
    "question": "Vibrokontaktli usulda qoplangan qatlamning mustahkamligi",
    "options": [
      "500-550 MPa",
      "550-650 MPa",
      "400-650 MPa",
      "300-850 MPa"
    ],
    "answer": "500-550 MPa"
  },
  {
    "id": 330,
    "question": "Kavsharlash-… qattiq holatda bo‘lgan metall qismlarini biriktirish jarayoni",
    "options": [
      "erigan kavshar yordamida",
      "qattiqlik kavshar yordamida",
      "suyuq  kavshar yordamida",
      "yumshoq kavshar yordamida"
    ],
    "answer": "erigan kavshar yordamida"
  },
  {
    "id": 331,
    "question": "Kavsharlash jarayoni quyidagilarni o‘z ichiga oladi:",
    "options": [
      "metallning kavshar erish temperaturasiga yaqin temperaturada qizdirish; kavsharni eritish; suyuq kavsharni surtish; uni qattiq kavshar yuzasiga surtish va kavsharlanayotgan tirqishni to‘ldirish; sovitish va kavsharni kavsharlangan tirqishda qotirish",
      "suyuq kavsharni surtish; uni qattiq kavshar yuzasiga surtish va kavsharlanayotgan tirqishni to‘ldirish; sovitish va kavsharni kavsharlangan tirqishda qotirish; alyuminning kavshar erish temperaturasiga yaqin temperaturada sovutish; kavsharni eritish;",
      "isitish va kavsharni kavsharlangan tirqishda qotirish; metallmasning kavshar erish temperaturasiga yaqin temperaturada qizdirish; kavsharni eritish;",
      "metalni kavsharning erish temperaturasiga yaqin temperaturada qizdirish"
    ],
    "answer": "metallning kavshar erish temperaturasiga yaqin temperaturada qizdirish; kavsharni eritish; suyuq kavsharni surtish; uni qattiq kavshar yuzasiga surtish va kavsharlanayotgan tirqishni to‘ldirish; sovitish va kavsharni kavsharlangan tirqishda qotirish"
  },
  {
    "id": 332,
    "question": "Kavshar turlari",
    "options": [
      "qattiq va yumshoq",
      "yumshoq va qalin",
      "yumshoq va elastik",
      "suyuq va qattiq"
    ],
    "answer": "qattiq va yumshoq"
  },
  {
    "id": 333,
    "question": "Yumshoq kavsharlarning suyuqlanish temperaturasi",
    "options": [
      "300C gacha",
      "450C gacha",
      "200C gacha",
      "150C gacha"
    ],
    "answer": "300C gacha"
  },
  {
    "id": 334,
    "question": "Detallarni elektrouchqun usuli bilan suyuqlantirib o‘stirishda temperature necha gradus",
    "options": [
      "10 000-11 0000C",
      "9000-10000C",
      "11000-130000C",
      "7000-80000C"
    ],
    "answer": "10 000-11 0000C"
  },
  {
    "id": 335,
    "question": "Elektrouchqun usuli bilan detallarni tiklashda qatlamaning qattiqligi",
    "options": [
      "10103-14103 MPa",
      "9103-10103 MPa",
      "8103-10103 MPa",
      "17103-18103 MPa"
    ],
    "answer": "10103-14103 MPa"
  },
  {
    "id": 336,
    "question": "Detallarni plazma usuli bilan tiklashda temperature",
    "options": [
      "16000-17000C",
      "1500-1600C",
      "2400-2500C",
      "1300-1400C"
    ],
    "answer": "16000-17000C"
  },
  {
    "id": 337,
    "question": "Detallarni plazma usuli bilan tiklashda qatlamning qalinligi",
    "options": [
      "0,03-10mm",
      "0,01-2mm",
      "0,4-5mm",
      "0,002-6mm"
    ],
    "answer": "0,03-10mm"
  },
  {
    "id": 338,
    "question": "Metallizator soplosidan detalgacha bo‘lgan masofa",
    "options": [
      "100-150mm",
      "90-100mm",
      "80-90mm",
      "170-175mm"
    ],
    "answer": "100-150mm"
  },
  {
    "id": 339,
    "question": "Qo‘zg‘almas qilib o‘tkazish uchun mo‘ljallangan yuzalarni tiklashda qanday material ishlatiladi?",
    "options": [
      "8, 10, 15, 20 po‘latlari",
      "4, 6, 8, 10 cho’yanlar",
      "10, 15, 20 rangli metallar",
      "3, 4, 5, 6 yog’och"
    ],
    "answer": "8, 10, 15, 20 po‘latlari"
  },
  {
    "id": 340,
    "question": "Yeyilishiga chidamli qoplama hosil qilishda qanday material ishlatiladi?",
    "options": [
      "45, U7, U7A, U8, U8A, U10 po‘latlari",
      "25, 7, 8, 10 cho’yanlar",
      "65, 77, 88, 100 rangli metallar",
      "1-2 mm, 3-5 mm yog’och"
    ],
    "answer": "45, U7, U7A, U8, U8A, U10 po‘latlari"
  },
  {
    "id": 341,
    "question": "Yuqori temperaturalarda ishlaydigan detallarni metallashda qanday material ishlatiladi?",
    "options": [
      "xrom va nikelli po‘latlar",
      "cho’yan va metallmaslar",
      "yog’och va rangli metallar",
      "yog’och va polimerlar"
    ],
    "answer": "xrom va nikelli po‘latlar"
  },
  {
    "id": 342,
    "question": "Antifriksion qatlamalar qoplashda qanday material ishlatiladi?",
    "options": [
      "LS59-1 markali latun",
      "LS60-1 cho’yanlar",
      "LS55-1 rangli metallar",
      "LS50-1 yog’och"
    ],
    "answer": "LS59-1 markali latun"
  },
  {
    "id": 343,
    "question": "Detallarni xromlash usuli bilan tiklashda tiklanayotgan detal qattiqligi",
    "options": [
      "L 60-62 HRC",
      "55-59 HRC",
      "65-72 HRC",
      "40-52 HRC"
    ],
    "answer": "L 60-62 HRC"
  },
  {
    "id": 344,
    "question": "Xromlash yo‘li bilan tiklanayotgan detallar erkin yuklanishda",
    "options": [
      "3,0MPa",
      "3.5MPa",
      "2,0MPa",
      "1,5MPa"
    ],
    "answer": "3,0MPa"
  },
  {
    "id": 345,
    "question": "Xromlash yo‘li bilan tiklashda vannaning qalinligi",
    "options": [
      "3-4mm==== 2-3mm",
      "1-2mm",
      "5-6mm"
    ],
    "answer": "3-4mm==== 2-3mm"
  },
  {
    "id": 346,
    "question": "Xromlash yo‘li bilan tiklashda vannalar oralig’idagi masofa",
    "options": [
      "60-70mm",
      "70-80mm",
      "30-40mm",
      "20-25mm"
    ],
    "answer": "60-70mm"
  },
  {
    "id": 347,
    "question": "Xromlanayotgan detal  va vanna tubigacha bo’lgan masofa … kam emas",
    "options": [
      "50mmdan",
      "40mmdan",
      "60mmdan",
      "30mmdan"
    ],
    "answer": "50mmdan"
  },
  {
    "id": 348,
    "question": "Xromlashda elektrolit sathi vanna bortidan pastda bo‘lishi kerak",
    "options": [
      "150-200mm",
      "100-150mm",
      "160-180mm",
      "200-300mm"
    ],
    "answer": "150-200mm"
  },
  {
    "id": 349,
    "question": "Xromlashda anod va katod orasidagi masofasi qancha bo’lishi kerak",
    "options": [
      "30-50mm",
      "25-35mm",
      "80-60mm",
      "100-200mm"
    ],
    "answer": "30-50mm"
  },
  {
    "id": 350,
    "question": "Detallarni po‘latlash usuli bilan tiklash jarayonida, temir bilan qoplashdagi mustahkamlik ko’rsatkichi necha – MPa bo’ladi.",
    "options": [
      "40 MPa",
      "30 MPa",
      "50 MPa",
      "800 MPa"
    ],
    "answer": "40 MPa"
  },
  {
    "id": 351,
    "question": "Metallarni plastik qayta tiklashning qanday usullari mavjud?",
    "options": [
      "cho‘ktirish, siqish, kengaytirish, bosib kirgizish, tortish, cho‘zish, to‘g‘rilash, g‘ildiratish (nakatkalash)",
      "bosib kirgizish, tortish, cho‘zish, to‘g‘rilash, g‘ildiratish (nakatkalash), cho‘ktirish, presslash, kengaytirish",
      "cho‘zish, to‘g‘rilash, g‘ildiratish (nakatkalash), to‘g‘rilash, g‘ildiratish (nakatkalash), cho‘ktirish, presslash, toraytirish",
      "cho‘zish, to‘g‘rilash, g‘ildiratish (nakatkalash)"
    ],
    "answer": "cho‘ktirish, siqish, kengaytirish, bosib kirgizish, tortish, cho‘zish, to‘g‘rilash, g‘ildiratish (nakatkalash)"
  },
  {
    "id": 352,
    "question": "Detallarni polimer materiallardan foydalanib ta‘mirlashda detal temperaturasi",
    "options": [
      "240-2700C",
      "140-1700C",
      "340-3700C",
      "20-270C"
    ],
    "answer": "240-2700C"
  },
  {
    "id": 353,
    "question": "Detallarni polimer materiallardan foydalanib ta‘mirlashda silindrda plunjer bosimi",
    "options": [
      "3000-4000 Pa",
      "4000-5000 Pa",
      "6000-4000 Pa",
      "900-1200 Pa"
    ],
    "answer": "3000-4000 Pa"
  },
  {
    "id": 354,
    "question": "Sirpanish podshipniklarining vtulkalari qanday materiallardan tayyorlanadi",
    "options": [
      "bronza va babbitlar, cho‘yan, plastmassalar, matallolkeramika",
      "cho‘yan va plastmassalar, matallolkeramika",
      "cho‘yan va plastmassalar, matallolkeramika, matallmaslar",
      "cho‘yan va plastmassalar, metallmaslar, plastmassalar, matallolkeramika"
    ],
    "answer": "bronza va babbitlar, cho‘yan, plastmassalar, matallolkeramika"
  },
  {
    "id": 355,
    "question": "Turli markadagi babbitlarning suyuqlanish temperaturasi (B 88)",
    "options": [
      "320",
      "310",
      "330",
      "290"
    ],
    "answer": "320"
  },
  {
    "id": 356,
    "question": "Turli markadagi babbitlarning suyuqlanish temperaturasi (B 83)",
    "options": [
      "370",
      "360 ====390",
      "440"
    ],
    "answer": "370"
  },
  {
    "id": 357,
    "question": "Turli markadagi babbitlarning suyuqlanish temperaturasi (B 16)",
    "options": [
      "400",
      "390",
      "380",
      "470"
    ],
    "answer": "400"
  },
  {
    "id": 358,
    "question": "Turli markadagi babbitlarning suyuqlanish temperaturasi (BK2)",
    "options": [
      "400",
      "430",
      "420",
      "310"
    ],
    "answer": "400"
  },
  {
    "id": 359,
    "question": "Tishli uzatmalarni turlari",
    "options": [
      "qiya tishli, to‘g‘ri tishli, shevron uzatma",
      "to‘g‘ri tishli, egri tishli",
      "to‘g‘ri tishli, parallel tishli, shevron uzatma",
      "shevron uzatma yoysimon tishli"
    ],
    "answer": "qiya tishli, to‘g‘ri tishli, shevron uzatma"
  },
  {
    "id": 360,
    "question": "Tishli g‘ildiraklar tayyorlash uchun qanday  materiallar ishlatiladi?",
    "options": [
      "po‘lat va kulrang cho‘yan",
      "plasmassa va alyuminiy",
      "yog’och va kulrang cho‘yan",
      "plastilin va latunlar"
    ],
    "answer": "po‘lat va kulrang cho‘yan"
  },
  {
    "id": 361,
    "question": "Mashinalarning aylanuvchi tipdagi ishchi qismlarining tezliklar rejimini nima yordamida olchanadi?",
    "options": [
      "Taxometr",
      "Indikator",
      "Taymerlar",
      "Otsilograflar"
    ],
    "answer": "Taxometr"
  },
  {
    "id": 362,
    "question": "Buzilish ehtimolligi",
    "options": [
      "Texnologik mashinaning ishlamay qolishi",
      "Buzilmasdan ishlash ehtimolligiga o’xshash",
      "Mashinaning bir maromda ishlamasligi",
      "Buzilmasdan ishlash zaruriyatining teskari hodisasi"
    ],
    "answer": "Texnologik mashinaning ishlamay qolishi"
  },
  {
    "id": 363,
    "question": "Chervyak g‘ildiraklarning materiallari sirpanish tezligi 8m/s da u qanday materialdan tayyorlanadi?",
    "options": [
      "BrAJ 9-4; BrAJ 10-4-4; BrAJMs 10-3-15",
      "plastmassa; BrAJ 10-4-4; BrAJMs 10-3-15",
      "yog’och va plastilin",
      "plastilin va plastmassa"
    ],
    "answer": "BrAJ 9-4; BrAJ 10-4-4; BrAJMs 10-3-15"
  },
  {
    "id": 364,
    "question": "Chervyak g‘ildiraklarning materiallari sirpanish tezligi 2m/s da u qanday materialdan tayyorlanadi?",
    "options": [
      "SCh10; SCh15; SCh20",
      "plastmassa; yog’och",
      "yog’och va SCh15; SCh20",
      "plastilin va SCh15; SCh20"
    ],
    "answer": "SCh10; SCh15; SCh20"
  },
  {
    "id": 365,
    "question": "Zanjir zvenolari va qadamini nazorat qilishda qaysi formula yordamida amalga oshiriladi?",
    "options": [
      "Qo‘lch= 0,08 ta2",
      "Qo‘lch= 0,8 tλ2",
      "Qo‘lch= 0,6 tδ2",
      "Qo‘lch= 0,4 t02"
    ],
    "answer": "Qo‘lch= 0,08 ta2"
  },
  {
    "id": 366,
    "question": "Tasmalarni birlashtirish joyi og‘ish burchagi tasma enining shkiv diametriga nisbatiga qarab olinadi. Nisbat miqdorini 1:100 da … tashkil etadi",
    "options": [
      "450 ni",
      "400 ni",
      "350 ni",
      "600 ni"
    ],
    "answer": "450 ni"
  },
  {
    "id": 367,
    "question": "Tasmalarni birlashtirish joyi og‘ish burchagi tasma enining shkiv diametriga nisbatiga qarab olinadi. Nisbat miqdorini 1:200 da … tashkil etadi.",
    "options": [
      "900 ni",
      "800 ni",
      "1100 ni",
      "1000 ni"
    ],
    "answer": "900 ni"
  },
  {
    "id": 368,
    "question": "Muvozanatlash -…  aniqlashdan iborat.",
    "options": [
      "nomuvozanatlik kattaligini va joyini, ya‘ni muvozanati buzilgan tez aylanuvchi detallar va yig‘ma birliklarini",
      "muvozanat kattaligini va joyini buzilgan tez aylanuvchi detallar va yig‘ma birliklarini",
      "yig‘malar birliklarini va nomuvozanatlik buzilgan tez aylanuvchi detallar va yig‘ma birliklarini",
      "muvozanat kattaligini, muvozanatlik buzilgan tez aylanuvchi detallar va yig‘ma birliklarini"
    ],
    "answer": "nomuvozanatlik kattaligini va joyini, ya‘ni muvozanati buzilgan tez aylanuvchi detallar va yig‘ma birliklarini"
  },
  {
    "id": 369,
    "question": "Detal va yig‘ma birliklarini muvozanatlash turlari",
    "options": [
      "statik va dinamik",
      "matematik va fizik",
      "geometrik va logorifmik",
      "algebraik va defferentsial"
    ],
    "answer": "statik va dinamik"
  },
  {
    "id": 370,
    "question": "Yuk ko‘tarish jihozida ishlaydiganlar … bir marta qisman texnik tekshiruvdan o‘tib turiladi",
    "options": [
      "12 oyda",
      "10 oyda",
      "24 oyda",
      "6 oyda"
    ],
    "answer": "12 oyda"
  },
  {
    "id": 371,
    "question": "Qachon detallar joyiga moslamasdan, rostlamasdan va tanlamasdan yig’iladi?",
    "options": [
      "to’liq o’zaro almashtirib yig’ishda",
      "guruh va qisman o’zaro almashtirib yig’ishda",
      "gruppalab o’zaro almashtirib yig’ishda",
      "rostlab yig’ishda"
    ],
    "answer": "to’liq o’zaro almashtirib yig’ishda"
  },
  {
    "id": 372,
    "question": "Qaysi usul bittalab va kichik seriyalab ishlab chiqarishda qo’llaniladi?",
    "options": [
      "bir-biriga moslash yo’li bilan yig’ish",
      "rostlab va almashtirib yig’ish usuli",
      "almashtirib yig’ish, rostlab yig’ish usuli",
      "rostlab yig’ish usuli va qisman o’zaro almashtirib yig’ish"
    ],
    "answer": "bir-biriga moslash yo’li bilan yig’ish"
  },
  {
    "id": 373,
    "question": "Idikatorli nutrometrlarni o’lchash diapazonlari qanchagacha?",
    "options": [
      "6 - 10mm va 700-1000mm gacha, xamda 1,5-2mm va 160-260 mm gacha",
      "0 - 2 mm va 0-5mm gacha hamda 0-10 mm gacha",
      "10 - 2000 mm gacha",
      "0,01 - 0,15 mm gacha"
    ],
    "answer": "6 - 10mm va 700-1000mm gacha, xamda 1,5-2mm va 160-260 mm gacha"
  },
  {
    "id": 374,
    "question": "Bo’linmalarining qiymati 0,002 mm va o’lchash diapazonlari 0-25, 25-50, 50-75, 75-100 mm gacha bo’lgan richagli skobalar ta’mirlashda qachon ishlatiladi?",
    "options": [
      "asosiy tekshirishlarni bajarish vaqtida va mashinani chiniqtirish",
      "rostlashlar vaqtida va ta’mirlash ishlarini sifatini baholashda",
      "rostlashlar vaqtida va ta’mirlash ishlarini sifatini baholashda",
      "asosiy tekshirishlarni bajarish vaqtida va rostlashlar vaqtida"
    ],
    "answer": "asosiy tekshirishlarni bajarish vaqtida va mashinani chiniqtirish"
  },
  {
    "id": 375,
    "question": "Yuk ko‘tarish jihozida ishlaydiganlar … bir marta xavfsizlik texnikasi tekshiruvdan o‘tib turiladi",
    "options": [
      "12 oyda",
      "14 oyda",
      "18 oyda",
      "6 oyda"
    ],
    "answer": "12 oyda"
  },
  {
    "id": 376,
    "question": "Qachon detallar joyiga moslamasdan, rostlamasdan va tanlamasdan yig’iladi?",
    "options": [
      "to’liq o’zaro almashtirib yig’ishda",
      "guruhli o’zaro almashtirib yig’ishda",
      "gruppalab o’zaro almashtirib yig’ishda",
      "rostlab yig’ishda"
    ],
    "answer": "to’liq o’zaro almashtirib yig’ishda"
  },
  {
    "id": 377,
    "question": "Qaysi usul bittalab va kichik seriyalab ishlab chiqarishda qo’llaniladi?",
    "options": [
      "bir-biriga moslash yo’li bilan yig’ish",
      "rostlab yig’ish usuli",
      "almashtirib- rostlab yig’ish",
      "rostlab  va qisman o’zaro almashtirib yig’ish"
    ],
    "answer": "bir-biriga moslash yo’li bilan yig’ish"
  },
  {
    "id": 378,
    "question": "Indikatorli nutrometrlarni o’lchash diapazonlari qanchagacha?",
    "options": [
      "6 - 10 mm va 700-1000mm gacha, xamda 1,5-2mm va 160-260 mm gacha",
      "2 - 3 mm va 4-5mm gacha hamda 8-10 mm gacha, xamda 100—2000 mm gacha",
      "100 — 2000 mm gacha",
      "0,01 – 0,15 mm gacha va 100—2000 mm gacha"
    ],
    "answer": "6 - 10 mm va 700-1000mm gacha, xamda 1,5-2mm va 160-260 mm gacha"
  },
  {
    "id": 379,
    "question": "Bo’linmalarining qiymati 0,002 mm va o’lchash diapazonlari 0-25, 25-50, 50-75, 75-100 mm gacha bo’lgan richakli skobalar, ta’mirlashda qaysi vaqtda ishlatiladi?",
    "options": [
      "mashinalarni chiniqtirish va asosiy tekshirishlarni bajarish vaqtida",
      "ta’mirlashlar ishlarini sifatini baholashda, rostlashlar vaqtida",
      "ta’mirlashlar ishlarini sifatini baholash xamda asosiy tekshirishlarni bajarish vaqtida",
      "rostlashlar va mashinani chiniqtirish hamda asosiy tekshirishlarni bajarish vaqtida"
    ],
    "answer": "mashinalarni chiniqtirish va asosiy tekshirishlarni bajarish vaqtida"
  },
  {
    "id": 380,
    "question": "Jixoz yoki mashinani ishlamay qolishini oldindan aytib berish usullarini belgilang.",
    "options": [
      "individual o’lchash va chekli sinov usullari",
      "muvozanat tekshirish usuli",
      "mexinizmlarni qismlarga ajratish usuli",
      "og’irligini o’lchash va mexinizmlarni qismlarga ajratish usullari"
    ],
    "answer": "individual o’lchash va chekli sinov usullari"
  },
  {
    "id": 381,
    "question": "Payvandlash usulida detallarni tiklashda elektrodni diametri 4 mm bo’lganda to’k kuchi va kuchlanish qancha bo’lishi kerak?",
    "options": [
      "280 - 700 A, U=25-30 v",
      "350 - 700 A, U=25-30 v",
      "200 - 500 A, U=25-30 v",
      "180 - 400 A, U=25-30 v"
    ],
    "answer": "280 - 700 A, U=25-30 v"
  },
  {
    "id": 382,
    "question": "Asta sekin ishlamay qolishning sababi nima?",
    "options": [
      "detallarning tabiiy yeyilishi",
      "detalning korroziyaga uchrashi",
      "detalning jami yeyilishi",
      "tizimning ishlamay qolishi"
    ],
    "answer": "detallarning tabiiy yeyilishi"
  },
  {
    "id": 383,
    "question": "Termik operatsiya orqali qoplangan metallni qattiqligini qanchagacha yetkazsa bo’ladi?",
    "options": [
      "450 NV gacha 35",
      "500 HRC gacha",
      "400 NV gacha 500",
      "200 NV gacha"
    ],
    "answer": "450 NV gacha 35"
  },
  {
    "id": 384,
    "question": "Kallak bilan support karetkasini bo’ylamasiga uzatilishi qancha?",
    "options": [
      "2 - 3 mm/ayl",
      "4 mm/ayl",
      "1 mm/ayl",
      "1,5 - 2 mm/ayl"
    ],
    "answer": "2 - 3 mm/ayl"
  },
  {
    "id": 385,
    "question": "Bir o’tishda suyuqlantirib qoplanadigan qatlam qalinligi qancha bo’lishi kerak?",
    "options": [
      "0,2 – 0,6 mm",
      "0,1 – 0,17 mm",
      "1 – 1,5 mm",
      "0,05 – 0,3 mm"
    ],
    "answer": "0,2 – 0,6 mm"
  },
  {
    "id": 386,
    "question": "Vibroyyoy yordamida suyuqlantirib qoplashda sovutish suyuqligini tarkibida qancha kalsiylik soda va sovun bo’ladi?",
    "options": [
      "7 g/l, 8-12 g/l",
      "6 g/l, 10-15 g/l",
      "4 g/l,  5-9 g/l",
      "100 g/l, 100g/l"
    ],
    "answer": "7 g/l, 8-12 g/l"
  },
  {
    "id": 387,
    "question": "Bir o’tishda suyuqlantirib qoplanadigan qatlamni qattiqligi qancha bo’lishi kerak?",
    "options": [
      "HRC 50 gacha",
      "HRC 60 gacha",
      "HRC 40 gacha",
      "HRC 34 gacha"
    ],
    "answer": "HRC 50 gacha"
  },
  {
    "id": 388,
    "question": "Detal isib ketmasligi uchun qoplanadigan metallni issiqlik lokalizatsiyasi qanday xajmda bo’ladi?",
    "options": [
      "kichik xajmda",
      "judayam yuqori xajmda",
      "o’rta xajmda",
      "katta xajmda"
    ],
    "answer": "kichik xajmda"
  },
  {
    "id": 389,
    "question": "Sirtlarni yelimlab biriktirishga tayyorlashda qanday ishlar bajariladi?",
    "options": [
      "sirtni kir, oksidlaridan tozalanadi, yog’sizlantiriladi. Bunda sirtni g’adir-budurligi Rz=20mkm bo’lishi kerak",
      "yelim tayyorlanadi, uni qovushqoqligi tekshiriladi",
      "yuzalar orasiga to’ldirgichlar, metall kukunlar, grafit, 500 markali sementit joylanadi",
      "dastlab yuza tozalangach besh marta 0,1 mm qalinlikda yelim surtiladi"
    ],
    "answer": "sirtni kir, oksidlaridan tozalanadi, yog’sizlantiriladi. Bunda sirtni g’adir-budurligi Rz=20mkm bo’lishi kerak"
  },
  {
    "id": 390,
    "question": "Epoksid yelim ED-6 ni sovuq xolatda qotish muddati 20-30 C da, qancha soatni tashkil qiladi?",
    "options": [
      "24 soat",
      "36 soat",
      "10 soat",
      "12 soat"
    ],
    "answer": "24 soat"
  },
  {
    "id": 391,
    "question": "Epoksid yelim ed-16 ni issiq xolatda qotish muddati metallar uchun 120-160C da necha soat?",
    "options": [
      "2 - 3 soat",
      "1,5 - 2,0 soat",
      "1,5- 2,5 soat",
      "3,5 – 5,5 soat"
    ],
    "answer": "2 - 3 soat"
  },
  {
    "id": 392,
    "question": "BF – 2, BF – 4, BF – 6 tipidagi yelim yuzaga surtilgach necha  soat davomida quritiladi",
    "options": [
      "1 - 1,5 soat, 160C temperaturda bosim ostida",
      "0,5 - 1 soat, xavoda",
      "0,2 - 1 soat, issiqlik shkafida, 165C temperaturda",
      "2 - 3 soat, 120C temperaturda bosim ostida"
    ],
    "answer": "1 - 1,5 soat, 160C temperaturda bosim ostida"
  },
  {
    "id": 393,
    "question": "BF – 6 yelim qanday detallarni yelimlashda ishlatiladi",
    "options": [
      "to’qimachilik materiallarini, tasmalarni metallarga yopishtirishda",
      "metallni - metallga, shishani keramikaga yopishtirishda",
      "plastmassa detallarni alyumin detallarga, tasmalarni metallarga yopishtirishda",
      "yassi prujinilarni vallarga yopishtirishda"
    ],
    "answer": "to’qimachilik materiallarini, tasmalarni metallarga yopishtirishda"
  },
  {
    "id": 394,
    "question": "Karbonil yelim qanday xosil qilinadi.",
    "options": [
      "istalgan yelimga 400-500 markali sementit qo’shilganda",
      "BF - 2 yelimiga ED-20 epoksid smola qo’shilganda",
      "ED - 16 smolaga shisha qirindisi qo’shilganda",
      "yelimli alyuminiy va shisha qirindilari qo’shilganda"
    ],
    "answer": "istalgan yelimga 400-500 markali sementit qo’shilganda"
  },
  {
    "id": 395,
    "question": "Elektrouchqun yordamida detallarni suyuqlantirib o’stirish qanday to’kda bajariladi?",
    "options": [
      "teskarilik qutb o’zgarmas tokda",
      "kuchlanishi 220v bo’lgan o’zgaruvchan tokda",
      "o’zgaruvchanlik tokda",
      "o’zgarmas tokda"
    ],
    "answer": "teskarilik qutb o’zgarmas tokda"
  },
  {
    "id": 396,
    "question": "Elektrouchqun yordamida detallarni suyuqlantirib tiklashda elektrod qanday xarakatda bo’ladi?",
    "options": [
      "vibroxarakatda bo’ladi",
      "tezligi 20 m/s bo’lgan xarakatda",
      "egrilik chiziqli xarakatda",
      "to’g’ri chiziqli xarakatda"
    ],
    "answer": "vibroxarakatda bo’ladi"
  },
  {
    "id": 397,
    "question": "Elektrouchqun yordamida detallarni suyuqlantirib tiklashda elektroimpuls razryadini temperaturasi necha gradusga teng?",
    "options": [
      "10000-11000C",
      "15000-16000 C",
      "15000-18000C",
      "120-200C"
    ],
    "answer": "10000-11000C"
  },
  {
    "id": 398,
    "question": "Elektrouchqun usulida detallar tiklanganda o’stirilgan qatlam necha bo’limdan iborat bo’ladi.?",
    "options": [
      "bittadan",
      "Ikkitadan",
      "Uchta",
      "to’rtta"
    ],
    "answer": "bittadan"
  },
  {
    "id": 399,
    "question": "Metallni katodga anoddan o’tgan massasini xisoblash formulasini belgilang?",
    "options": [
      "G0= Ka3t",
      "q=gt",
      "G0=2Ke3tr",
      "U=IR"
    ],
    "answer": "G0= Ka3t"
  },
  {
    "id": 400,
    "question": "Elektrolitik va kimyoviy usullar bilan tiklashda qanday qoplamalar hosil qilinadi?",
    "options": [
      "korroziyalarga bardoshli ko’rkam qoplama",
      "yaltiroqlik qoplama",
      "namliklar chidamli qoplamada hosil qilinadi",
      "ranglik qoplama"
    ],
    "answer": "korroziyalarga bardoshli ko’rkam qoplama"
  },
  {
    "id": 401,
    "question": "Qoplamaning qattiqligi NV 150-400 gacha bo’lgan kattalikni qanday qoplama ta’minlaydi?",
    "options": [
      "po’latlash",
      "Nikellash",
      "g’ovaklik qilib xromlash",
      "xromlashlar bo’lgan kattalik"
    ],
    "answer": "po’latlash"
  },
  {
    "id": 402,
    "question": "Jismonan yeyilishlar necha turga bo’linadi?",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "answer": "3"
  },
  {
    "id": 403,
    "question": "Balandligini kamaytirish xisobiga yaxlit detallarning tashqi diametrini kattalashtirish deganda qanday deformatsiyani tushunasiz",
    "options": [
      "cho’ktirishlar",
      "bosib kirgazish",
      "nakatkalash",
      "cho’zishlar"
    ],
    "answer": "cho’ktirishlar"
  },
  {
    "id": 404,
    "question": "Vtulkalar, gidronasoslarni korpuslari, rolikli podshipniklarni separatorlari va rangli metalldan qilingan detallarni tashqi diametrini kichiklashtirish qanday amalga oshiriladi?",
    "options": [
      "siqish bilan",
      "kengaytirishlar bilan",
      "tortish bilan",
      "to’g’rilash bilan"
    ],
    "answer": "siqish bilan"
  },
  {
    "id": 405,
    "question": "Tortish bilan plastik deformasiyani boshqarishda detallni nuqsonli joyini necha gradusgacha qizdiriladi?",
    "options": [
      "800-8500С",
      "950-7500",
      "400-6000 С",
      "100-2000 С"
    ],
    "answer": "800-8500С"
  },
  {
    "id": 406,
    "question": "To’g’rilashda uglerodli detalni qayishqoqli deformasiya egilishga qaytarishini kamaytirish  uchun necha gradusgacha qizdiriladi?",
    "options": [
      "680 - 7000 С",
      "380 - 4500",
      "720 - 8200 С",
      "1000 - 11000 С"
    ],
    "answer": "680 - 7000 С"
  },
  {
    "id": 407,
    "question": "Kalta vallar va o’qlarni to’g’rilashda qanday usuldan foydalaniladi?",
    "options": [
      "harsimonlik kallakli pnevmatik bolg’a yordamida parchinlash",
      "vintlik press yordamida",
      "oddiy og’irligi 6 kg gacha bo’lgan bolg’a yordamida prizmada",
      "gaz alangasida qizdirib qisqichlar yordamida"
    ],
    "answer": "harsimonlik kallakli pnevmatik bolg’a yordamida parchinlash"
  },
  {
    "id": 408,
    "question": "Vallar bo’yinlaridagi qo’zg’almas o’tkazish joylarini tiklashda qanday usul ishlatiladi?",
    "options": [
      "nakatkalik",
      "Presslash",
      "cho’zishlik",
      "siqishlar"
    ],
    "answer": "nakatkalik"
  },
  {
    "id": 409,
    "question": "Ishdan chiqqan detallarni xalqalashni nechta yo’lini bilasiz?",
    "options": [
      "ichki xalqalash",
      "tashqilik xalqalash,",
      "qisman xalqalash",
      "tashqi xalqalash"
    ],
    "answer": "ichki xalqalash"
  },
  {
    "id": 410,
    "question": "Xalqalashda qanday qo’shimcha operatsiyalar bajariladi?",
    "options": [
      "payvandlik, xalqani detalga tarang o’tkazish, normal temperaturada press ostida xalqalash",
      "payvandlash, xalqani detalga tarang o’tkazish va normal temperaturada payvandlash",
      "xalqani detalga tarang o’tkazish",
      "normal temperaturada press ostida xalqalash"
    ],
    "answer": "payvandlik, xalqani detalga tarang o’tkazish, normal temperaturada press ostida xalqalash"
  },
  {
    "id": 411,
    "question": "Ichki xalqani materialini belgilang?",
    "options": [
      "antifriksion, bronza yoki cho’yan",
      "po’latlik 35, antifriksion,",
      "po’latlik 45, po’lat 35",
      "po’latlik 50, bronza yoki cho’yan"
    ],
    "answer": "antifriksion, bronza yoki cho’yan"
  },
  {
    "id": 412,
    "question": "Xalqalashda amaliyotda cho’yan va bronza orasidagi ishqalanish koeffitsiyenta nechaga teng?",
    "options": [
      "0,08",
      "0,06",
      "0,07",
      "0,09"
    ],
    "answer": "0,08"
  },
  {
    "id": 413,
    "question": "Qanday ta’mirlashni bajarishda polimer materiallardan foydalaniladi?",
    "options": [
      "yoriqlarni va darzlarni,  berkitish, o’yiqlarni, ezilgan joylarni berkitish, yeyilgan detallar o’lchamlarini tiklash",
      "darzlarni, yoriqlarni berkitish",
      "ezilgan joylarni berkitish, darzlarni, yoriqlarni berkitish, o’yiqlarni, ezilgan joylarni berkitish",
      "darzlarni, detallar o’lchamlarini tiklash, o’yiqlarni, ezilgan joylarni berkitish, yeyilgan detallar o’lchamlarini tiklash"
    ],
    "answer": "yoriqlarni va darzlarni,  berkitish, o’yiqlarni, ezilgan joylarni berkitish, yeyilgan detallar o’lchamlarini tiklash"
  },
  {
    "id": 414,
    "question": "Ta’mirlashda ishlatiladigan plastmassalarning izolyatsiyalash xossasi yaxshisini belgilang?",
    "options": [
      "fenoplastlar (tekstolit, DSP markali yog’och smolali plastiklar)",
      "amidoplastlar  (kapron, P-160, AK-7 poliamid smolalar",
      "qotadigan akriloplastlar (AST akrilati, TSh  stirakrili)",
      "kontakt usulida ED-8, ED-10 epoksida smolalari xosil qilgan shisha plastiklar"
    ],
    "answer": "fenoplastlar (tekstolit, DSP markali yog’och smolali plastiklar)"
  },
  {
    "id": 415,
    "question": "Metallga adgeziyasi yaxshi, yeyilishga va agressiv muxitlarga chidamli plastmassa tipini belgilang?",
    "options": [
      "amidoplast",
      "Akriloplast",
      "shishalar plastiklar",
      "fenoplast"
    ],
    "answer": "amidoplast"
  },
  {
    "id": 416,
    "question": "Detalga uyurma usulida qoplama changitilgandan so’ng undagi ichki kuchlanishlarni yo’qotish uchun uni necha gradusgacha qizdiriladi va necha minut davomida?",
    "options": [
      "150-1600C, 15-60 min moyda",
      "100-1200C , 10 – 30 min  suvda",
      "180-1900C, 30 min qumda",
      "105-1200C , 1 min suvda"
    ],
    "answer": "150-1600C, 15-60 min moyda"
  },
  {
    "id": 417,
    "question": "Vallarga qanday kuchlar va momentlar ta’sir qiladi?",
    "options": [
      "ko’ndalang kuchlar, aylantiruvchi va eguvchi momentlar",
      "qarshilik kuchlari va xarakatga keltiruvchi  momentlar",
      "foydali kuchlar va eguvchi momentalr",
      "inertsiya kuchlari va eguvchi momentla"
    ],
    "answer": "ko’ndalang kuchlar, aylantiruvchi va eguvchi momentlar"
  },
  {
    "id": 418,
    "question": "O’qlar qanday turlarga bo’linadi?",
    "options": [
      "aylanadiganlar va qo’zg’almas",
      "aylantiruvchi momentni uzatuvchi",
      "ko’zg’almas",
      "aylanadigan"
    ],
    "answer": "aylanadiganlar va qo’zg’almas"
  },
  {
    "id": 419,
    "question": "Vallar qanday turlarga bo’linadi?",
    "options": [
      "tirsakli va to’g’ri, pog’onali va silliq, butun va ichi  bo’sh, yaxlit va yig’ma, egiluvchan",
      "to’g’ri va aylanuvchi",
      "to’g’ri va ichi bo’sh va buralish momentini uzatuvchi",
      "buralma – qaytma xarakat qiluvchi"
    ],
    "answer": "tirsakli va to’g’ri, pog’onali va silliq, butun va ichi  bo’sh, yaxlit va yig’ma, egiluvchan"
  },
  {
    "id": 420,
    "question": "O’qlar va ularni tayanch uchastkalari nomi nima?",
    "options": [
      "Sipfalar",
      "bo’yinlar",
      "pog’onalar",
      "zinalar"
    ],
    "answer": "Sipfalar"
  },
  {
    "id": 421,
    "question": "Vallarda eng ko’p uchraydigan deformatsiyalar turlari?",
    "options": [
      "yeyilish, egilish, darz ketish, rezbasini uzilib, ezilib ketishi",
      "rezbasini uzilib, ezilib ketishi va egilish, yeyilish",
      "rezbasini uzilib, ezilib ketishi, darz ketish",
      "rezbasini uzilib, ezilib ketishi"
    ],
    "answer": "yeyilish, egilish, darz ketish, rezbasini uzilib, ezilib ketishi"
  },
  {
    "id": 422,
    "question": "Valni to’g’irlanish darajasi qanday tekshiriladi?",
    "options": [
      "indikatorlar bilan",
      "shtangensirkullar bilan",
      "mikrometr bilan",
      "nutrometr bilan"
    ],
    "answer": "indikatorlar bilan"
  }
];