// ລາຄາ XPENG ທັງໝົດຢູ່ໄຟລ໌ນີ້ໄຟລ໌ດຽວ. ແກ້ບ່ອນນີ້ ແລ້ວໜ້າ xpeng-price.html ແລະ xpeng-installment.html ຈະປ່ຽນຕາມ.
//   price     ລາຄາຂາຍ (USD)          oldPrice  ລາຄາກ່ອນຫຼຸດ (ໃສ່ສະເພາະລຸ້ນທີ່ມີ Flash Sale)
//   saleNote  ໄລຍະເວລາຂອງ Flash Sale, ສະແດງຕໍ່ຈາກສ່ວນຫຼຸດ (ບໍ່ໃສ່ກໍໄດ້)
//   ask       true = ຍັງບໍ່ໃສ່ລາຄາ, ໜ້າເວັບຈະຂຽນ "ສອບຖາມລາຄາ" (ໃສ່ໃນລຸ້ນຍ່ອຍ ຫຼື ສີພິເສດ). ເມື່ອຮູ້ລາຄາ ໃຫ້ລຶບອອກ ແລ້ວໃສ່ price
//   range     ໄລຍະທາງ (km)           test      ມາດຕະຖານ WLTP ຫຼື CLTC
//   plug      ຫົວສາກ                 erev      true ຖ້າເປັນ Extended Range (ມີເຄື່ອງປັ່ນໄຟ)
//   photos    ໃສ່ໃນລຸ້ນຍ່ອຍ ຖ້າລໍ້ຂອງ Spec ນັ້ນຕ່າງຈາກລຸ້ນຍ່ອຍອື່ນ (ໃຊ້ຮູບຄົນລະຊຸດ)
//   wheels    ຂະໜາດລໍ້ (ນິ້ວ), ໃສ່ເມື່ອຢາກໃຫ້ສະແດງ
//   extraColors   ສີທີ່ຕ້ອງຈ່າຍເພີ່ມ: ຊື່, ລາຄາເພີ່ມ ແລະ note (ຄຳອະທິບາຍ, ບໍ່ໃສ່ກໍໄດ້)
//   wheelOptions  ລໍ້ໃຫ້ເລືອກ: ຊື່, ລາຄາເພີ່ມ (0 = ລວມແລ້ວ), ຊຸດຮູບລົດ ແລະ image (ຮູບລໍ້ images/cars/<image>.jpg). ອັນທຳອິດແມ່ນອັນທີ່ມາກັບລົດ
//   addOns        ອຸປະກອນເສີມທີ່ເລືອກເພີ່ມໄດ້: ຊື່ ແລະ ລາຄາ
//   includes      ອຸປະກອນທີ່ລວມໃນລາຄາ
//   type      ໝວດໃນເມນູ: SUV, Sedan ຫຼື MPV
//   ready     true = ຂຶ້ນປ້າຍ "ພ້ອມສົ່ງ" ໃນເວລາທີ່ເປີດ Sheet stock ບໍ່ໄດ້. ປົກກະຕິປ້າຍມາຈາກ Sheet "Stock - XPENG" ເອງ
//   stock     ຊື່ຂອງລຸ້ນຍ່ອຍນີ້ໃນ Sheet stock: 'Model|Version'. ຖ້າຊື່ໃນ Sheet ປ່ຽນ ຕ້ອງແກ້ບ່ອນນີ້ນຳ
//   stockColors   ສີທີ່ Sheet stock ໃຊ້ຊື່ອື່ນ: { 'ຊື່ໃນເວັບ': ['ຊື່ໃນ Sheet'] }
//   testDrive  true = ມີລົດໃຫ້ທົດລອງຂັບ, ສະແດງໃນ test-drive.html
//   side      ຮູບດ້ານຂ້າງໃນ tab ເມນູ: images/cars/<side>.jpg (700×300). ບໍ່ໃສ່ກໍໄດ້, ຈະໃຊ້ຮູບລົດປົກກະຕິແທນ
//   page      ໜ້າຂອງລຸ້ນນັ້ນ ເຊັ່ນ g6.html. spin: false ຖ້າໜ້ານັ້ນບໍ່ມີຮູບ 360
//   banner    ຮູບໃຫຍ່ຂ້າງເທິງໜ້າ. ໃສ່ໃຫ້ລຸ້ນໃດ ລຸ້ນນັ້ນຈະຂຶ້ນປ້າຍ "ມາໃໝ່". ລຶບອອກເມື່ອບໍ່ໃໝ່ແລ້ວ
//   interiors ສີເບາະທີ່ນຳເຂົ້າ: ຊື່ຕາມ Sheet stock, ຮູບ images/cars/<image>.jpg, ສີຂອງວົງ ແລະ stock (ຊື່ອື່ນຂອງສີນີ້ໃນ Sheet, ບໍ່ໃສ່ກໍໄດ້)
//   wheelOptions ລໍ້ທີ່ເລືອກໄດ້. only / except = ໃສ່ໄດ້ສະເພາະສີ / ທຸກສີຍົກເວັ້ນສີເຫຼົ່ານີ້. ask ໃຊ້ໄດ້ຄືກັນ
//   colors    ຊື່ໄຟລ໌ໃນ images/cars/<photos>-<ສີ>.jpg. ປ່ອຍ [] ຖ້າຍັງບໍ່ຢືນຢັນສີ

// option ຂອງ X9 ທຸກລຸ້ນ. ແກ້ບ່ອນນີ້ບ່ອນດຽວ
const X9_OPTIONS = {
  extraColors: [{ name: 'Matte Gray', price: 2000 }],
  wheelOptions: [
    { name: '19 ນິ້ວ', price: 0, photos: 'x9', image: 'wheel-x9-19' },
    { name: '20 ນິ້ວ', price: 2000, photos: 'x9-20', image: 'wheel-x9-20' }
  ]
};

// ສີ The Next P7 ທີ່ມາພ້ອມຊຸດ Knight: ໃສ່ລໍ້ 20 ນິ້ວໄດ້ແຕ່ແບບ Six-Spoke
const P7_KNIGHT = ['Star Knight Red', 'Midnight Black'];

// ອຸປະກອນທີ່ G6 ມີຄືກັນທຸກລຸ້ນ
const G6_INCLUDES = [
  'ລໍ້ 20 ນິ້ວ',
  'ເບາະໜ້າລົມເຢັນ, ເບາະໜ້າ ແລະ ຫຼັງມີລະບົບອຸ່ນ',
  'ເບາະຄົນຂັບຈື່ຕຳແໜ່ງນັ່ງ',
  'ລຳໂພງ XOPERA 18 ໜ່ວຍ',
  'ຈໍກາງ 14.96 ນິ້ວ ແລະ ຈໍຄົນຂັບ 10.2 ນິ້ວ',
  'Apple CarPlay ແລະ Android Auto',
  'ຫຼັງຄາແກ້ວພາໂນຣາມາ',
  'ແອແຍກ 2 ເຂດ',
  'ສາກໂທລະສັບໄຮ້ສາຍ 50 W, 2 ບ່ອນ',
  'ປະຕູທ້າຍໄຟຟ້າ',
  'ສັ່ງງານລົດຜ່ານແອັບ “XPENG App”',
  'ສັ່ງງານດ້ວຍສຽງ “Hey XPENG”',
  'ອັບເດດລະບົບຜ່ານອິນເຕີເນັດ (OTA)',
  'ຈ່າຍໄຟອອກໃຊ້ນອກລົດໄດ້ (V2L)',
  'ກ້ອງ 360 ອົງສາ',
  'ຊ່ວຍຈອດ ແລະ ຮັກສາເລນ (XPILOT)',
  'ຄວບຄຸມຄວາມໄວຕາມລົດຄັນໜ້າ',
  'ເບຣກສຸກເສີນອັດຕະໂນມັດ',
  'ເຕືອນຈຸດບອດ',
  'ຖົງລົມ 7 ໜ່ວຍ'
];

// ອຸປະກອນທີ່ X9 ມີຄືກັນທຸກລຸ້ນ
const X9_INCLUDES = [
  'ສາກໄວ 10-80% ໃນ 11.7 ນາທີ',
  'ເບາະ Zero Gravity ແຖວ 2 ທັງ 2 ຂ້າງ',
  'ເບາະໜັງແຖວ 1-2: ອຸ່ນ, ລົມເຢັນ ແລະ ນວດ',
  'ແຖວ 3 ພັບໄຟຟ້າລາບພື້ນ',
  'ຈໍບ່ອນນັ່ງຫຼັງ 21.4 ນິ້ວ',
  'ຈໍກາງ 17.3 ນິ້ວ ແລະ ຈໍສະທ້ອນແກ້ວໜ້າ (HUD)',
  'Apple CarPlay',
  'ລຳໂພງ XOPERA 23 ໜ່ວຍ',
  'ຕູ້ເຢັນ 10.8 L ເຮັດເຢັນ ແລະ ອຸ່ນໄດ້',
  'ແອແຍກ 5 ເຂດ',
  'ປະຕູເລື່ອນໄຟຟ້າ 2 ຂ້າງ',
  'ປະຕູໜ້າດູດປິດເອງ',
  'ປະຕູທ້າຍໄຟຟ້າ',
  'ລໍ້ຫຼັງຊ່ວຍລ້ຽວ, ລັດສະໝີວົງລ້ຽວ 5.4 m',
  'ລະບົບຮອງຮັບແບບຖົງລົມ',
  'ຫຼັງຄາແກ້ວພາໂນຣາມາ',
  'ສາກໂທລະສັບໄຮ້ສາຍ 50 W, 4 ບ່ອນ',
  'ຈ່າຍໄຟນອກລົດ (V2L) ແລະ ປັກໄຟ 220V ໃນລົດ',
  'ກ້ອງ 360 ອົງສາ',
  'ຊ່ວຍຈອດອັດຕະໂນມັດ ແລະ ຮັກສາເລນ',
  'ເບຣກສຸກເສີນອັດຕະໂນມັດ',
  'ເຕືອນຈຸດບອດ',
  'ຖົງລົມ 9 ໜ່ວຍ'
];

// ອຸປະກອນທີ່ The Next P7 ມີຄືກັນທຸກລຸ້ນ
const P7_INCLUDES = [
  'ລະບົບຮອງຮັບແບບຖົງລົມ',
  'ກ້າມເບຣກໜ້າ Brembo',
  'ຈໍກາງ 15.6 ນິ້ວ ປັບມຸມໄດ້ ແລະ ຈໍຫຼັງ 8 ນິ້ວ',
  'ຈໍສະທ້ອນແກ້ວໜ້າ (HUD) 87 ນິ້ວ',
  'Apple CarPlay',
  'ເບາະໜ້າມີນວດ, ອຸ່ນ ແລະ ລົມເຢັນ',
  'ເບາະຫຼັງມີລະບົບອຸ່ນ',
  'ລຳໂພງ 23 ໜ່ວຍ',
  'ຫຼັງຄາແກ້ວພາໂນຣາມາ',
  'ລະບົບນ້ຳຫອມໃນລົດ',
  'ສາກໂທລະສັບໄຮ້ສາຍ 50 W, 2 ບ່ອນ',
  'ປະຕູທ້າຍໄຟຟ້າ',
  'ຈ່າຍໄຟນອກລົດ 6 kW (V2L)',
  'ກ້ອງ 360 ອົງສາ',
  'ຊ່ວຍຈອດອັດຕະໂນມັດ ແລະ ຮັກສາເລນ',
  'ເບຣກສຸກເສີນອັດຕະໂນມັດ',
  'ເຕືອນຈຸດບອດ'
];

// ອຸປະກອນທີ່ GX ມີຄືກັນທຸກລຸ້ນ
const GX_INCLUDES = [
  'ຂັບເຄື່ອນ 4 ລໍ້, 0-100 km/h ໃນ 4.98 ວິນາທີ',
  'ລໍ້ຫຼັງຊ່ວຍລ້ຽວ, ລັດສະໝີວົງລ້ຽວ 5.4 m',
  'ລະບົບຮອງຮັບແບບຖົງລົມ',
  'ຕູ້ເຢັນໃນລົດ ປັບອຸນຫະພູມແຍກ 2 ເຂດ',
  'ຈໍກາງ 17.3 ນິ້ວ ແລະ ຈໍສະທ້ອນແກ້ວໜ້າ AR-HUD 88 ນິ້ວ',
  'Apple CarPlay',
  'ເບາະໜັງ Nappa ແຖວ 1-2: ອຸ່ນ, ລົມເຢັນ ແລະ ນວດ',
  'ແຖວ 3 ພັບໄຟຟ້າ ແລະ ເອນໄດ້ 180 ອົງສາ',
  'ແອແຍກ 3 ເຂດ',
  'ລະບົບນ້ຳຫອມໃນລົດ',
  'ສາກໂທລະສັບໄຮ້ສາຍ 50 W, 2 ບ່ອນ',
  'ຈ່າຍໄຟນອກລົດ 6 kW (V2L) ແລະ ປັກໄຟ 220V ໃນລົດ',
  'ປະຕູທ້າຍໄຟຟ້າ'
];

// ອຸປະກອນທີ່ L03 ມີຄືກັນທຸກລຸ້ນ
const L03_INCLUDES = [
  'ຈໍກາງ 15.6 ນິ້ວ ແລະ ຈໍຄົນຂັບ 8.88 ນິ້ວ',
  'ຈໍສະທ້ອນແກ້ວໜ້າ (HUD) 26.8 ນິ້ວ',
  'Apple CarPlay ແລະ Android Auto',
  'ສັ່ງງານລົດຜ່ານແອັບ “XPENG App”',
  'ຫຼັງຄາແກ້ວພາໂນຣາມາ',
  'ເບາະໜ້າປັບໄຟຟ້າ ພ້ອມລົມເຢັນ',
  'ປະຕູທ້າຍໄຟຟ້າ',
  'ກ້ອງ 360 ອົງສາ',
  'ຊ່ວຍຈອດ ແລະ ຮັກສາເລນ (XPILOT)',
  'ຖົງລົມ 7 ໜ່ວຍ',
  'ເບາະໜ້າຈື່ຕຳແໜ່ງນັ່ງ',
  'ເບາະຫຼັງພັບແຍກໄດ້ 40:20:40',
  'ແອແຍກ 2 ເຂດ',
  'ໄຟຕົບແຕ່ງພາຍໃນ 256 ສີ',
  'ສາກໂທລະສັບໄຮ້ສາຍ ພ້ອມລະບົບເຢັນ',
  'ລິ້ນຊັກເກັບເຄື່ອງໃຕ້ເບາະ',
  'ໄຟໜ້າ LED',
  'ປະຕູບໍ່ມີຂອບແກ້ວ',
  'ຄວບຄຸມຄວາມໄວຕາມລົດຄັນໜ້າ',
  'ເບຣກສຸກເສີນອັດຕະໂນມັດ',
  'ເຕືອນຈຸດບອດ',
  'ເບາະອຸ່ນ',
  'ຂໍລາກພ່ວງ (1,500 kg)',
  'ແຜນທີ່ໃຊ້ຂໍ້ມູນຈາກ Google',
  'ຊ່ວຍຄຸມລົດເວລາຢາງແຕກ',
  'ຊ່ວຍລ້ຽວວົງແຄບ (ວົງລ້ຽວ 10.5 m)',
  'ກ້ອງຕິດຕາມຄົນຂັບ ແລະ ເຕືອນເດັກຄ້າງໃນລົດ'
];

// compare: ຈຸດທີ່ແຕ່ລະລຸ້ນຕ່າງກັນ [ລາວ, ອັງກິດ, [ຄ່າຂອງແຕ່ລະລຸ້ນ ຕາມລຳດັບ versions]], true = ມີ, false = ບໍ່ມີ
window.XPENG_PRICES = {
  updated: '30/12/2026',
  whatsapp: '8562059977422',
  phone: '020 5997 7422',
  // ເງື່ອນໄຂຜ່ອນ (ສິນເຊື່ອລົດ ສະກຸນເງິນໂດລາ). ແກ້ບ່ອນນີ້ ແລ້ວໜ້າລາຄາ ແລະ ໜ້າຄິດໄລ່ຄ່າງວດ (xpeng-installment.html) ຈະປ່ຽນຕາມ
  //   ຄ່າງວດ = ຍອດຈັດໄຟແນນ / ຈຳນວນເດືອນ + ຍອດຈັດໄຟແນນ x ດອກເບ້ຍ% (ຕໍ່ເດືອນ, ຄົງທີ່)
  //   downs   ປຸ່ມເງິນດາວ (%)          months  ໄລຍະຜ່ອນ (ເດືອນ)          usual  ໄລຍະທີ່ເລືອກໄວ້ໃຫ້ກ່ອນ
  //   rates   ດອກເບ້ຍ % ຕໍ່ເດືອນ: ແຖວແມ່ນເງິນດາວຂັ້ນຕ່ຳ, ຖັນຮຽງຕາມ months. ດາວ 35% ໃຊ້ແຖວ 30, ດາວ 50% ຂຶ້ນໄປໃຊ້ແຖວ 50
  credit: {
    downs: [20, 30, 40, 50, 60, 70, 80, 90],
    months: [12, 24, 36, 48, 60, 72],
    usual: 60,
    rates: {
      20: [0.71, 0.71, 0.71, 0.71, 0.71, 0.72],
      30: [0.66, 0.66, 0.66, 0.66, 0.66, 0.67],
      40: [0.65, 0.65, 0.65, 0.65, 0.65, 0.66],
      50: [0.63, 0.63, 0.63, 0.63, 0.63, 0.64]
    }
  },
  // ໃຫ້ໜ້າສະບັບເກົ່າທີ່ຍັງຄ້າງໃນ browser ເປີດໄດ້, ລຶບອອກໄດ້ພາຍຫຼັງ
  loan: { rate: 0.71, downs: [20, 30, 40, 50, 60, 70, 80, 90], months: [12, 24, 36, 48, 60] },
  // ຄຳແປອັງກິດຂອງຂໍ້ຄວາມລາວໃນໄຟລ໌ນີ້ (ໜ້າ ?lang=en). ເພີ່ມຂໍ້ຄວາມລາວໃໝ່ ໃຫ້ເພີ່ມຄຳແປບ່ອນນີ້ນຳ
  english: {
    'ພ້ອມລໍ້ສີບົວ': 'with pink wheels',
    'ຂັ້ນໄດໄຟຟ້າອັດສະລິຍະ': 'Smart electric side steps',
    'ປະຕູໄຟຟ້າອັດສະລິຍະ': 'Smart electric doors',
    '6 ບ່ອນນັ່ງ (2+2+2)': '6 seats (2+2+2)',
    'ໄລຍະທາງໄຟຟ້າລ້ວນ 430 km (CLTC)': '430 km electric-only range (CLTC)',
    'ສາກໄວ 10-80% ໃນ 11.7 ນາທີ': 'Fast charging, 10-80% in 11.7 minutes',
    'ສີພາຍໃນ: Lin Wuzi, Dawn White, Platinum Brown': 'Interior colours: Lin Wuzi, Dawn White, Platinum Brown',
    'ແບັດເຕີຣີ 58.2 kWh, ສາກໄວ 10-80% ໃນ 20 ນາທີ': '58.2 kWh battery, fast charging 10-80% in 20 minutes',
    'ແບັດເຕີຣີ 71.1 kWh, ສາກໄວ 10-80% ໃນ 20 ນາທີ': '71.1 kWh battery, fast charging 10-80% in 20 minutes',
    'ໄລຍະທາງໄຟຟ້າລ້ວນ 215 km (WLTP)': '215 km electric-only range (WLTP)',
    'ເຄື່ອງປັ່ນໄຟ 1.5 L, ແບັດເຕີຣີ 37.2 kWh': '1.5 L generator, 37.2 kWh battery',
    'ເບາະໜ້າຈື່ຕຳແໜ່ງນັ່ງ': 'Front seat position memory',
    'ເບາະຫຼັງພັບແຍກໄດ້ 40:20:40': '40:20:40 split-folding rear seat',
    'ແອແຍກ 2 ເຂດ': 'Dual-zone climate control',
    'ໄຟຕົບແຕ່ງພາຍໃນ 256 ສີ': '256-colour ambient lighting',
    'ສາກໂທລະສັບໄຮ້ສາຍ ພ້ອມລະບົບເຢັນ': 'Cooled wireless phone charging',
    'ລິ້ນຊັກເກັບເຄື່ອງໃຕ້ເບາະ': 'Under-seat storage drawer',
    'ໄຟໜ້າ LED': 'LED headlights',
    'ປະຕູບໍ່ມີຂອບແກ້ວ': 'Frameless doors',
    'ຄວບຄຸມຄວາມໄວຕາມລົດຄັນໜ້າ': 'Adaptive cruise control',
    'ເບຣກສຸກເສີນອັດຕະໂນມັດ': 'Automatic emergency braking',
    'ເຕືອນຈຸດບອດ': 'Blind-spot monitoring',
    'ຈ່າຍໄຟອອກໃຊ້ນອກລົດໄດ້ (V2L)': 'Power supply for external devices (V2L)',
    'ປ່ຽນເລນອັດຕະໂນມັດ': 'Automatic lane change',
    'ລະບົບຫຼຸດສຽງລົບກວນ': 'Active noise cancellation',
    'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 7.5 ວິນາທີ': '0-100 km/h in 7.5 seconds',
    'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 6.6 ວິນາທີ': '0-100 km/h in 6.6 seconds',
    'ຂັບເຄື່ອນ 4 ລໍ້, 0-100 km/h ໃນ 4.98 ວິນາທີ': 'All-wheel drive, 0-100 km/h in 4.98 seconds',
    'ລໍ້ຫຼັງຊ່ວຍລ້ຽວ, ລັດສະໝີວົງລ້ຽວ 5.4 m': 'Rear-wheel steering, 5.4 m turning radius',
    'ລະບົບຮອງຮັບແບບຖົງລົມ': 'Air suspension',
    'ຕູ້ເຢັນໃນລົດ ປັບອຸນຫະພູມແຍກ 2 ເຂດ': 'Dual-zone in-car fridge',
    'ຈໍກາງ 17.3 ນິ້ວ ແລະ ຈໍສະທ້ອນແກ້ວໜ້າ AR-HUD 88 ນິ້ວ': '17.3-inch centre screen and 88-inch AR head-up display',
    'ເບາະໜັງ Nappa ແຖວ 1-2: ອຸ່ນ, ລົມເຢັນ ແລະ ນວດ': 'Nappa leather in rows 1-2: heated, ventilated and massaging',
    'ແຖວ 3 ພັບໄຟຟ້າ ແລະ ເອນໄດ້ 180 ອົງສາ': 'Third row folds electrically and reclines to 180 degrees',
    'ແອແຍກ 3 ເຂດ': 'Three-zone climate control',
    'ລະບົບນ້ຳຫອມໃນລົດ': 'In-car fragrance system',
    'ສາກໂທລະສັບໄຮ້ສາຍ 50 W, 2 ບ່ອນ': 'Two 50 W wireless phone chargers',
    'ຈ່າຍໄຟນອກລົດ 6 kW (V2L) ແລະ ປັກໄຟ 220V ໃນລົດ': '6 kW external power (V2L) and a 220 V socket inside',
    'ປະຕູດູດປິດເອງ 4 ບານ': 'Soft-close on all four doors',
    'ເບາະ Zero Gravity ແຖວ 2 ຂ້າງຂວາ': 'Zero-gravity seat, second row right',
    'ຖົງລົມ 10 ໜ່ວຍ': '10 airbags',
    'ເບາະ Zero Gravity 2 ບ່ອນ (ຂ້າງຄົນຂັບ ແລະ ຫຼັງຂວາ)': 'Two zero-gravity seats (front passenger and rear right)',
    'ຖົງລົມ 11 ໜ່ວຍ': '11 airbags',
    'ແບັດເຕີຣີ 51.8 kWh, ສາກໄວ 30-80% ໃນ 26 ນາທີ': '51.8 kWh battery, fast charging 30-80% in 26 minutes',
    'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 7.4 ວິນາທີ': '0-100 km/h in 7.4 seconds',
    'ລຳໂພງ 9 ໜ່ວຍ': '9 speakers',
    'ຈໍກາງ 15.6 ນິ້ວ': '15.6-inch centre screen',
    'ເບາະໜ້າປັບໄຟຟ້າ ພ້ອມອຸ່ນ ແລະ ລົມເຢັນ': 'Powered front seats, heated and ventilated',
    'ຊ່ວຍຈອດອັດຕະໂນມັດ ແລະ ຮັກສາເລນ': 'Automatic parking and lane keeping',
    'ຖົງລົມ 6 ໜ່ວຍ': '6 airbags',
    'ສາກໄວ 10-80% ໃນ 12 ນາທີ': 'Fast charging 10-80% in 12 minutes',
    'ສາກໄວ 10-80% ໃນ 11.3 ນາທີ': 'Fast charging 10-80% in 11.3 minutes',
    'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 5.8 ວິນາທີ': '0-100 km/h in 5.8 seconds',
    'ຂັບເຄື່ອນ 4 ລໍ້, 0-100 km/h ໃນ 3.7 ວິນາທີ': 'All-wheel drive, 0-100 km/h in 3.7 seconds',
    'ເບາະໜັງ Nappa': 'Nappa leather seats',
    'ເບາະ Dinamica': 'Dinamica suede seats',
    'ປະຕູໜ້າເປີດຂຶ້ນແບບປີກ ລະບົບໄຟຟ້າ': 'Powered scissor-style front doors',
    'ຊຸດແຕ່ງຄາບອນໄຟເບີ': 'Carbon fibre trim kit',
    'ຈໍສະທ້ອນແກ້ວໜ້າ (HUD) 87 ນິ້ວ': '87-inch head-up display',
    'ຈໍກາງ 15.6 ນິ້ວ ປັບມຸມໄດ້ ແລະ ຈໍຫຼັງ 8 ນິ້ວ': '15.6-inch tilting centre screen and 8-inch rear screen',
    'ເບາະໜ້າມີນວດ, ອຸ່ນ ແລະ ລົມເຢັນ': 'Front seats with massage, heating and ventilation',
    'ເບາະຫຼັງມີລະບົບອຸ່ນ': 'Heated rear seats',
    'ລຳໂພງ 23 ໜ່ວຍ': '23 speakers',
    'ກ້າມເບຣກໜ້າ Brembo': 'Brembo front brake calipers',
    'ຈ່າຍໄຟນອກລົດ 6 kW (V2L)': '6 kW external power (V2L)',
    '7 ບ່ອນນັ່ງ': '7 seats',
    'ໄລຍະທາງໄຟຟ້າລ້ວນ 452 km (CLTC)': '452 km electric-only range (CLTC)',
    'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 7.7 ວິນາທີ': '0-100 km/h in 7.7 seconds',
    'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 8 ວິນາທີ': '0-100 km/h in 8 seconds',
    'ເບາະ Zero Gravity ແຖວ 2 ທັງ 2 ຂ້າງ': 'Zero-gravity seats on both sides of the second row',
    'ເບາະໜັງແຖວ 1-2: ອຸ່ນ, ລົມເຢັນ ແລະ ນວດ': 'Leather seats in rows 1-2: heated, ventilated and massaging',
    'ແຖວ 3 ພັບໄຟຟ້າລາບພື້ນ': 'Third row folds flat electrically',
    'ປະຕູເລື່ອນໄຟຟ້າ 2 ຂ້າງ': 'Powered sliding doors on both sides',
    'ປະຕູໜ້າດູດປິດເອງ': 'Soft-close front doors',
    'ຕູ້ເຢັນ 10.8 L ເຮັດເຢັນ ແລະ ອຸ່ນໄດ້': '10.8 L fridge that cools and warms',
    'ຈໍກາງ 17.3 ນິ້ວ ແລະ ຈໍສະທ້ອນແກ້ວໜ້າ (HUD)': '17.3-inch centre screen and head-up display',
    'ແອແຍກ 5 ເຂດ': 'Five-zone climate control',
    'ສາກໂທລະສັບໄຮ້ສາຍ 50 W, 4 ບ່ອນ': 'Four 50 W wireless phone chargers',
    'ຈ່າຍໄຟນອກລົດ (V2L) ແລະ ປັກໄຟ 220V ໃນລົດ': 'External power (V2L) and a 220 V socket inside',
    'ຖົງລົມ 9 ໜ່ວຍ': '9 airbags',
    'ລຳໂພງ XOPERA 23 ໜ່ວຍ': '23 XOPERA speakers',
    'ແບັດເຕີຣີ 86.2 kWh, ສາກໄວ 10-80% ໃນ 29 ນາທີ': '86.2 kWh battery, fast charging 10-80% in 29 minutes',
    'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 6.7 ວິນາທີ': '0-100 km/h in 6.7 seconds',
    'ເບາະໜ້າປັບໄຟຟ້າ ພ້ອມຈື່ຕຳແໜ່ງນັ່ງ': 'Powered front seats with position memory',
    'ເບາະໜ້າ ແລະ ຫຼັງມີລະບົບອຸ່ນ': 'Heated front and rear seats',
    'ຈໍກາງ 14.96 ນິ້ວ': '14.96-inch centre screen',
    'ປະຕູທ້າຍໄຟຟ້າ ພ້ອມ Kick sensor': 'Powered tailgate with kick sensor',
    'ສາກໂທລະສັບໄຮ້ສາຍ': 'Wireless phone charging',
    'ຄວບຄຸມຄວາມໄວຕາມລົດຄັນໜ້າ ແລະ ຊ່ວຍປ່ຽນເລນ': 'Adaptive cruise control and lane change assist',
    'ແບັດເຕີຣີ 66 kWh, ສາກໄວ 10-80% ໃນ 20 ນາທີ': '66 kWh battery, fast charging 10-80% in 20 minutes',
    'ແບັດເຕີຣີ 87.5 kWh, ສາກໄວ 10-80% ໃນ 20 ນາທີ': '87.5 kWh battery, fast charging 10-80% in 20 minutes',
    'ແບັດເຕີຣີ 92.2 kWh, ສາກໄວ 10-80% ໃນ 12 ນາທີ': '92.2 kWh battery, fast charging 10-80% in 12 minutes',
    'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 6.2 ວິນາທີ': '0-100 km/h in 6.2 seconds',
    'ຂັບເຄື່ອນ 4 ລໍ້, 0-100 km/h ໃນ 4.0 ວິນາທີ': 'All-wheel drive, 0-100 km/h in 4.0 seconds',
    'ຂັບເຄື່ອນ 4 ລໍ້, 0-100 km/h ໃນ 4.2 ວິນາທີ': 'All-wheel drive, 0-100 km/h in 4.2 seconds',
    'ລໍ້ 20 ນິ້ວ': '20-inch wheels',
    'ລໍ້ 21 ນິ້ວ': '21-inch wheels',
    'ເບາະໜ້າລົມເຢັນ, ເບາະໜ້າ ແລະ ຫຼັງມີລະບົບອຸ່ນ': 'Ventilated front seats, heated front and rear seats',
    'ເບາະຄົນຂັບຈື່ຕຳແໜ່ງນັ່ງ': 'Driver seat position memory',
    'ເບາະໜັງ Nappa ສີດຳ': 'Black Nappa leather seats',
    'ລຳໂພງ XOPERA 18 ໜ່ວຍ': '18 XOPERA speakers',
    'ຈໍກາງ 14.96 ນິ້ວ ແລະ ຈໍຄົນຂັບ 10.2 ນິ້ວ': '14.96-inch centre screen and 10.2-inch driver display',
    'ຈໍ 14.96 ນິ້ວ 2 ຈໍ (ກາງ ແລະ ຂ້າງຄົນຂັບ)': 'Two 14.96-inch screens (centre and front passenger)',
    'ສັ່ງງານດ້ວຍສຽງ “Hey XPENG”': '“Hey XPENG” voice assistant',
    'ອັບເດດລະບົບຜ່ານອິນເຕີເນັດ (OTA)': 'Over-the-air software updates',
    'ລໍ້ 18 ນິ້ວ': '18-inch wheels',
    'ລໍ້ 20 ນິ້ວ, ກ້າມເບຣກສີເຫຼືອງ': '20-inch wheels, yellow brake calipers',
    'ລຳໂພງ 11 ໜ່ວຍ': '11 speakers',
    'ລຳໂພງ XOPERA 20 ໜ່ວຍ': '20 XOPERA speakers',
    'ເບາະໜ້າມີລະບົບນວດ': 'Front seat massage',
    'ຈໍກາງ 15.6 ນິ້ວ ແລະ ຈໍຄົນຂັບ 8.88 ນິ້ວ': '15.6-inch centre screen and 8.88-inch driver display',
    'ຈໍສະທ້ອນແກ້ວໜ້າ (HUD) 26.8 ນິ້ວ': '26.8-inch head-up display',
    'ສັ່ງງານລົດຜ່ານແອັບ “XPENG App”': 'Control the car from the “XPENG App”',
    'Apple CarPlay ແລະ Android Auto': 'Apple CarPlay and Android Auto',
    'ຫຼັງຄາແກ້ວພາໂນຣາມາ': 'Panoramic glass roof',
    'ເບາະໜ້າປັບໄຟຟ້າ ພ້ອມລົມເຢັນ': 'Powered, ventilated front seats',
    'ປະຕູທ້າຍໄຟຟ້າ': 'Powered tailgate',
    'ກ້ອງ 360 ອົງສາ': '360-degree camera',
    'ຊ່ວຍຈອດ ແລະ ຮັກສາເລນ (XPILOT)': 'Parking and lane assistance (XPILOT)',
    'ຖົງລົມ 7 ໜ່ວຍ': '7 airbags',
    'ຊິບ Turing AI 1 ໂຕ': '1 Turing AI chip',
    'ຊິບ Turing AI 3 ໂຕ': '3 Turing AI chips',
    'ຈໍບ່ອນນັ່ງຫຼັງ 21.4 ນິ້ວ': '21.4-inch rear screen',
    'ລຳໂພງ HiFi 23 ໜ່ວຍ': '23 HiFi speakers',
    'ລຳໂພງ HiFi 33 ໜ່ວຍ': '33 HiFi speakers',
    'ແກ້ວ AI ປັບຄວາມມືດ': 'AI dimming glass',
    'ໄຟໜ້າ AI Digital Projection': 'AI digital projection headlights',
    'ເບາະອຸ່ນ': 'Heated seats',
    'ຂໍລາກພ່ວງ (1,500 kg)': 'Towbar (1,500 kg)',
    'ແຜນທີ່ໃຊ້ຂໍ້ມູນຈາກ Google': 'Navigation with Google map data',
    'ຊ່ວຍຄຸມລົດເວລາຢາງແຕກ': 'Tyre blowout stability control',
    'ຊ່ວຍລ້ຽວວົງແຄບ (ວົງລ້ຽວ 10.5 m)': 'Agile steering (10.5 m turning circle)',
    'ກ້ອງຕິດຕາມຄົນຂັບ ແລະ ເຕືອນເດັກຄ້າງໃນລົດ': 'Driver monitoring camera and child-left-behind alert'
  },
  // ລຽງຈາກໃໝ່ໄປເກົ່າໃນແຕ່ລະໝວດ. ໜ້າເວັບ ແລະ tab ສະແດງຕາມລຳດັບນີ້. ລຸ້ນໃໝ່ໃຫ້ໃສ່ໄວ້ເທິງສຸດຂອງໝວດ
  models: [
    // SUV
    { name: 'L03', type: 'SUV', testDrive: true, ready: true, stockColors: { 'Rock Gray': ['Star Gray'], 'Polar Black': ['Midnight Black'] }, interiors: [{ name: 'Gris Graphite', image: 'seat-l03-gris-graphite', color: '#55525a', stock: ['Dark Gray'] }], photos: 'l03', page: 'l03.html', side: 'side-l03', banner: 'images/cars/new-l03.jpg', compare: [
      ['ແບັດເຕີຣີ', 'Battery', ['58.2 kWh', '37.2 kWh', '71.1 kWh']],
      ['ເຄື່ອງປັ່ນໄຟ', 'Generator', [false, '1.5 L', false]],
      ['ລໍ້', 'Wheels', [['18 ນິ້ວ', '18-inch'], ['18 ນິ້ວ', '18-inch'], ['20 ນິ້ວ', '20-inch']]],
      ['ລຳໂພງ', 'Speakers', ['11', '11', '20']],
      ['ຊິບ Turing AI', 'Turing AI chips', [false, false, '3']],
      ['ເບາະໜ້ານວດ 14 ຈຸດ', '14-point front seat massage', [false, false, true]],
      ['ປ່ຽນເລນອັດຕະໂນມັດ', 'Automatic lane change', [false, false, true]],
      ['ລະບົບຫຼຸດສຽງລົບກວນ', 'Active noise cancellation', [false, false, true]],
      ['ກ້າມເບຣກສີເຫຼືອງ', 'Yellow brake calipers', [false, false, true]],
      ['ສີ Phantom Purple', 'Phantom Purple colour', [false, false, true]]
    ], versions: [
      { name: 'Standard Range', stock: 'L03|Standard Range', photos: 'l03-aero', price: 35800, range: 445, test: 'WLTP', plug: 'CCS2', colors: ['Arctic White', 'Polar Black', 'Rock Gray'],
        includes: ['ແບັດເຕີຣີ 58.2 kWh, ສາກໄວ 10-80% ໃນ 20 ນາທີ', 'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 7.5 ວິນາທີ', 'ຈ່າຍໄຟອອກໃຊ້ນອກລົດໄດ້ (V2L)', 'ລໍ້ 18 ນິ້ວ', 'ລຳໂພງ 11 ໜ່ວຍ', ...L03_INCLUDES] },
      { name: 'REEV Long Range', stock: 'L03|REEV Long Range', photos: 'l03-aero', price: 38800, range: 1017, test: 'WLTP', plug: 'CCS2', erev: true, colors: ['Arctic White', 'Polar Black', 'Rock Gray'],
        includes: ['ໄລຍະທາງໄຟຟ້າລ້ວນ 215 km (WLTP)', 'ເຄື່ອງປັ່ນໄຟ 1.5 L, ແບັດເຕີຣີ 37.2 kWh', 'ລໍ້ 18 ນິ້ວ', 'ລຳໂພງ 11 ໜ່ວຍ', ...L03_INCLUDES] },
      { name: 'Long Range Ultra', stock: 'L03|Long Range Ultra', photos: 'l03-ultra', price: 43800, range: 480, test: 'WLTP', plug: 'CCS2', colors: ['Arctic White', 'Polar Black', 'Rock Gray', 'Phantom Purple'],
        includes: ['ແບັດເຕີຣີ 71.1 kWh, ສາກໄວ 10-80% ໃນ 20 ນາທີ', 'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 6.6 ວິນາທີ', 'ຈ່າຍໄຟອອກໃຊ້ນອກລົດໄດ້ (V2L)', 'ລໍ້ 20 ນິ້ວ, ກ້າມເບຣກສີເຫຼືອງ', 'ລຳໂພງ XOPERA 20 ໜ່ວຍ', 'ເບາະໜ້າມີລະບົບນວດ', 'ຊິບ Turing AI 3 ໂຕ', 'ປ່ຽນເລນອັດຕະໂນມັດ', 'ລະບົບຫຼຸດສຽງລົບກວນ', ...L03_INCLUDES] }
    ] },
    { name: 'GX', type: 'SUV', page: 'gx.html', stockColors: { 'Mount Everest White': ['Moon White'], 'Danxiahong': ['Red Cloud Glow'], 'Cloud Desert Gold (Matte)': ['Yunmo Gold Matte'] }, interiors: [{ name: 'Lin Wuzi', image: 'seat-gx-lin-wuzi', color: '#5e424d' }, { name: 'Dawn White', image: 'seat-gx-dawn-white', color: '#d3d2cf' }, { name: 'Platinum Brown', image: 'seat-gx-platinum-brown', color: '#ad8559' }], photos: 'gx', side: 'side-gx', banner: 'images/cars/new-gx.jpg', compare: [
      ['ຊິບ Turing AI', 'Turing AI chips', ['1', '3']],
      ['ລຳໂພງ', 'Speakers', ['23', '33']],
      ['ຖົງລົມ', 'Airbags', ['10', '11']],
      ['ເບາະ Zero Gravity', 'Zero-gravity seats', [['1 ບ່ອນ', '1'], ['2 ບ່ອນ', '2']]],
      ['ເບາະໜ້ານວດ', 'Front seat massage', [['10 ຈຸດ', '10-point'], ['16 ຈຸດ', '16-point']]],
      ['ຂັ້ນໄດໄຟຟ້າອັດສະລິຍະ', 'Smart electric side steps', ['+$2,000', true]],
      ['ປະຕູໄຟຟ້າອັດສະລິຍະ', 'Smart electric doors', [false, true]],
      ['Steer-by-wire', 'Steer-by-wire', [false, true]],
      ['ແກ້ວ AI ປັບຄວາມມືດ', 'AI dimming glass', [false, true]],
      ['ໄຟໜ້າ AI Digital Projection', 'AI digital projection headlights', [false, true]]
    ], versions: [
      { name: 'Max', stock: 'GX REEV|1585 Max', price: 77600, range: 1585, test: 'CLTC', plug: 'GB/T', erev: true, colors: ['Mount Everest White', 'Polar Black'],
        extraColors: [
          { name: 'Danxiahong', price: 1500 },
          { name: 'Fjord Gray', price: 1500 },
          { name: 'Cloud Desert Gold (Matte)', price: 2000 },
          { name: 'Kunlun Cloud Realm', price: 4000 }
        ],
        wheelOptions: [
          { name: '21 ນິ້ວ Moonblade', price: 0, photos: 'gx', image: 'wheel-gx-21-moonblade' },
          { name: '22 ນິ້ວ Corona', price: 2000, photos: 'gx-ultra', image: 'wheel-gx-22-corona' }
        ],
        addOns: [
          { name: 'ຂັ້ນໄດໄຟຟ້າອັດສະລິຍະ', price: 2000 }
        ],
        includes: [
          '6 ບ່ອນນັ່ງ (2+2+2)',
          'ໄລຍະທາງໄຟຟ້າລ້ວນ 430 km (CLTC)',
          'ສາກໄວ 10-80% ໃນ 11.7 ນາທີ',
          'ສີພາຍໃນ: Lin Wuzi, Dawn White, Platinum Brown',
          'ຊິບ Turing AI 1 ໂຕ',
          'ຈໍບ່ອນນັ່ງຫຼັງ 21.4 ນິ້ວ',
          'ລຳໂພງ HiFi 23 ໜ່ວຍ',
          'ປະຕູດູດປິດເອງ 4 ບານ',
          'ເບາະ Zero Gravity ແຖວ 2 ຂ້າງຂວາ',
          'ຖົງລົມ 10 ໜ່ວຍ',
          ...GX_INCLUDES
        ] },
      { name: 'Ultra Flagship Edition', stock: 'GX REEV|1585 AWD Ultra Flagship Edition', price: 88800, range: 1585, test: 'CLTC', plug: 'GB/T', erev: true, colors: ['Mount Everest White', 'Polar Black', 'Danxiahong', 'Fjord Gray'],
        extraColors: [
          { name: 'Cloud Desert Gold (Matte)', price: 2000 },
          { name: 'Kunlun Cloud Realm', price: 4000 }
        ],
        wheelOptions: [
          { name: '21 ນິ້ວ Star Chaser', price: 0, photos: 'gx-ultra-21', image: 'wheel-gx-21-star-chaser' },
          { name: '22 ນິ້ວ Corona', price: 2000, photos: 'gx-ultra', image: 'wheel-gx-22-corona' }
        ],
        includes: [
          '6 ບ່ອນນັ່ງ (2+2+2)',
          'ໄລຍະທາງໄຟຟ້າລ້ວນ 430 km (CLTC)',
          'ສາກໄວ 10-80% ໃນ 11.7 ນາທີ',
          'ສີພາຍໃນ: Lin Wuzi, Dawn White, Platinum Brown',
          'ຊິບ Turing AI 3 ໂຕ',
          'ຈໍບ່ອນນັ່ງຫຼັງ 21.4 ນິ້ວ',
          'ລຳໂພງ HiFi 33 ໜ່ວຍ',
          'ຂັ້ນໄດໄຟຟ້າອັດສະລິຍະ',
          'ປະຕູໄຟຟ້າອັດສະລິຍະ',
          'Steer-by-wire',
          'ແກ້ວ AI ປັບຄວາມມືດ',
          'ໄຟໜ້າ AI Digital Projection',
          'ເບາະ Zero Gravity 2 ບ່ອນ (ຂ້າງຄົນຂັບ ແລະ ຫຼັງຂວາ)',
          'ຖົງລົມ 11 ໜ່ວຍ',
          ...GX_INCLUDES
        ] }
    ] },
    { name: 'G6', type: 'SUV', testDrive: true, page: 'g6.html', spin: false, ready: true, stockColors: { 'Midnight Black': ['Jet Black'], 'Fiery Orange': ['Orange'] }, interiors: [{ name: 'Black Leather', image: 'seat-g6-black', color: '#2b2b2e' }], photos: 'g6', side: 'side-g6', compare: [
      ['ແບັດເຕີຣີ', 'Battery', ['66 kWh', '87.5 kWh', '87.5 kWh']],
      ['0-100 km/h', '0-100 km/h', [['6.6 ວິນາທີ', '6.6 s'], ['6.2 ວິນາທີ', '6.2 s'], ['4.0 ວິນາທີ', '4.0 s']]],
      ['ແຮງມ້າ', 'Horsepower', ['258', '286', '476']],
      ['ຂັບເຄື່ອນ', 'Drive', [['ລໍ້ຫຼັງ', 'Rear-wheel'], ['ລໍ້ຫຼັງ', 'Rear-wheel'], ['4 ລໍ້', 'All-wheel']]],
      ['ກຳລັງສາກໄວສູງສຸດ', 'Peak fast charging', ['215 kW', '280 kW', '280 kW']]
    ], versions: [
      { name: 'Standard', stock: 'G6|RWD Standard Range', price: 49500, range: 435, test: 'WLTP', plug: 'CCS2', colors: ['Arctic White', 'Midnight Black'],
        includes: ['ແບັດເຕີຣີ 66 kWh, ສາກໄວ 10-80% ໃນ 20 ນາທີ', 'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 6.6 ວິນາທີ', ...G6_INCLUDES] },
      { name: 'Long Range', stock: 'G6|RWD Long Range', price: 53900, range: 570, test: 'WLTP', plug: 'CCS2', colors: ['Arctic White', 'Fiery Orange'],
        includes: ['ແບັດເຕີຣີ 87.5 kWh, ສາກໄວ 10-80% ໃນ 20 ນາທີ', 'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 6.2 ວິນາທີ', ...G6_INCLUDES] },
      { name: 'Performance', stock: 'G6|AWD Performance', price: 56800, range: 550, test: 'WLTP', plug: 'CCS2', colors: ['Midnight Black'],
        includes: ['ແບັດເຕີຣີ 87.5 kWh, ສາກໄວ 10-80% ໃນ 20 ນາທີ', 'ຂັບເຄື່ອນ 4 ລໍ້, 0-100 km/h ໃນ 4.0 ວິນາທີ', ...G6_INCLUDES] }
    ] },
    { name: 'G9', type: 'SUV', testDrive: true, page: 'g9.html', ready: true, stockColors: { 'Black Edition': ['Midnight Black'] }, interiors: [{ name: 'Black Nappa Leather', image: 'seat-g9-black-nappa', color: '#2b2b2e' }], photos: 'g9', side: 'side-g9', versions: [
      { name: 'Performance', stock: 'G9|680 AWD Max', price: 74300, range: 540, test: 'WLTP', plug: 'CCS2', colors: ['Black Edition'],
        includes: [
          'ແບັດເຕີຣີ 92.2 kWh, ສາກໄວ 10-80% ໃນ 12 ນາທີ',
          'ຂັບເຄື່ອນ 4 ລໍ້, 0-100 km/h ໃນ 4.2 ວິນາທີ',
          'ລະບົບຮອງຮັບແບບຖົງລົມ',
          'ລໍ້ 21 ນິ້ວ',
          'ເບາະໜັງ Nappa ສີດຳ',
          'ເບາະໜ້າລົມເຢັນ, ເບາະໜ້າ ແລະ ຫຼັງມີລະບົບອຸ່ນ',
          'ເບາະໜ້າຈື່ຕຳແໜ່ງນັ່ງ',
          'ຈໍ 14.96 ນິ້ວ 2 ຈໍ (ກາງ ແລະ ຂ້າງຄົນຂັບ)',
          'Apple CarPlay ແລະ Android Auto',
          'ຫຼັງຄາແກ້ວພາໂນຣາມາ',
          'ແອແຍກ 2 ເຂດ',
          'ປະຕູທ້າຍໄຟຟ້າ',
          'ສັ່ງງານລົດຜ່ານແອັບ “XPENG App”',
          'ສັ່ງງານດ້ວຍສຽງ “Hey XPENG”',
          'ອັບເດດລະບົບຜ່ານອິນເຕີເນັດ (OTA)',
          'ຈ່າຍໄຟອອກໃຊ້ນອກລົດໄດ້ (V2L)',
          'ກ້ອງ 360 ອົງສາ',
          'ຊ່ວຍຈອດ ແລະ ຮັກສາເລນ (XPILOT)',
          'ຄວບຄຸມຄວາມໄວຕາມລົດຄັນໜ້າ',
          'ເບຣກສຸກເສີນອັດຕະໂນມັດ',
          'ເຕືອນຈຸດບອດ',
          'ຖົງລົມ 7 ໜ່ວຍ'
        ] }
    ] },

    // Sedan
    { name: 'MONA M03', type: 'Sedan', testDrive: true, page: 'mona.html', ready: true, stockColors: { 'Star Beige': ['Star Gray'], 'Stellar Purple': ['Roland Purple'] }, interiors: [{ name: 'Night Gray', image: 'seat-m03-night-gray', color: '#4a494d' }, { name: 'Morning Gray', image: 'seat-m03-morning-gray', color: '#b8b2ab' }, { name: 'Dawn Purple', image: 'seat-m03-dawn-purple', color: '#b59b98' }, { name: 'Light Gray', image: 'seat-m03-light-gray', color: '#dcdde2' }], photos: 'm03', side: 'side-m03', versions: [
      { name: 'Long Range Plus', stock: 'M03|540 Long Range Plus', price: 29800, range: 540, test: 'CLTC', plug: 'GB/T', colors: ['Nebula White', 'Midnight Black', 'Star Beige'],
        extraColors: [
          { name: 'Avocado Green', price: 1000 },
          { name: 'Stellar Purple', price: 1000 },
          { name: 'Yingluo Pink', note: 'ພ້ອມລໍ້ສີບົວ', price: 2000 }
        ],
        includes: [
          'ແບັດເຕີຣີ 51.8 kWh, ສາກໄວ 30-80% ໃນ 26 ນາທີ',
          'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 7.4 ວິນາທີ',
          'ລຳໂພງ 9 ໜ່ວຍ',
          'ຈໍກາງ 15.6 ນິ້ວ',
          'Apple CarPlay',
          'ຫຼັງຄາແກ້ວພາໂນຣາມາ',
          'ເບາະໜ້າປັບໄຟຟ້າ ພ້ອມອຸ່ນ ແລະ ລົມເຢັນ',
          'ເບາະໜ້າຈື່ຕຳແໜ່ງນັ່ງ',
          'ແອແຍກ 2 ເຂດ',
          'ໄຟຕົບແຕ່ງພາຍໃນ 256 ສີ',
          'ສາກໂທລະສັບໄຮ້ສາຍ ພ້ອມລະບົບເຢັນ',
          'ປະຕູທ້າຍໄຟຟ້າ',
          'ໄຟໜ້າ LED',
          'ຈ່າຍໄຟນອກລົດ 6 kW (V2L)',
          'ກ້ອງ 360 ອົງສາ',
          'ຊ່ວຍຈອດອັດຕະໂນມັດ ແລະ ຮັກສາເລນ',
          'ເບຣກສຸກເສີນອັດຕະໂນມັດ',
          'ເຕືອນຈຸດບອດ',
          'ຖົງລົມ 6 ໜ່ວຍ'
        ] }
    ] },
    { name: 'The Next P7', type: 'Sedan', page: 'next-p7.html', ready: true, stockColors: { 'Star Knight Red': ['Starshine Red'], 'Crescent Silver (Matte)': ['Moon Matte Silver'] }, interiors: [{ name: 'Lava Grey', image: 'seat-next-p7-lava-grey', color: 'linear-gradient(150deg,#5b585d 47%,#c22b33 48% 56%,#5b585d 57%)' }, { name: 'Gravity Red', image: 'seat-next-p7-gravity-red', color: '#a02430' }, { name: 'Space Grey', image: 'seat-next-p7-space-grey', color: 'linear-gradient(150deg,#5b585d 47%,#b9d52c 48% 56%,#5b585d 57%)' }], photos: 'next-p7', side: 'side-next-p7', compare: [
      ['ຂັບເຄື່ອນ', 'Drive', [['ລໍ້ຫຼັງ', 'Rear-wheel'], ['4 ລໍ້', 'All-wheel']]],
      ['0-100 km/h', '0-100 km/h', [['5.8 ວິນາທີ', '5.8 s'], ['3.7 ວິນາທີ', '3.7 s']]],
      ['ສາກໄວ 10-80%', 'Fast charging 10-80%', [['12 ນາທີ', '12 min'], ['11.3 ນາທີ', '11.3 min']]],
      ['ຊິບ Turing AI', 'Turing AI chips', ['1', '3']],
      ['ວັດສະດຸເບາະ', 'Seat material', ['Nappa', 'Dinamica']],
      ['ປະຕູໜ້າແບບປີກ ໄຟຟ້າ', 'Powered scissor-style front doors', [false, true]],
      ['ປະຕູດູດປິດເອງ', 'Soft-close doors', [false, true]],
      ['ຊຸດແຕ່ງຄາບອນໄຟເບີ', 'Carbon fibre trim kit', [false, true]]
    ], versions: [
      { name: '702 Max', stock: 'Next P7|702 Max', price: 48000, range: 702, test: 'CLTC', plug: 'GB/T', colors: ['Star Knight Red', 'Midnight Black', 'Crescent Silver', 'Nebula White', 'Star Gray', 'Star Dusk Purple', 'Rhythm Yellow'],
        extraColors: [
          { name: 'Dusk Gold Gray', ask: true },
          { name: 'Dawn Pink', ask: true },
          { name: 'Star Green', ask: true }
        ],
        wheelOptions: [
          { name: '20 ນິ້ວ Six-Spoke', price: 0, photos: 'next-p7-20', image: 'wheel-next-p7-20-six-spoke', only: P7_KNIGHT },
          { name: '20 ນິ້ວ Sport', price: 0, photos: 'next-p7-20s', image: 'wheel-next-p7-20-sport', except: P7_KNIGHT },
          { name: '21 ນິ້ວ Forged', ask: true, photos: 'next-p7', image: 'wheel-next-p7-21-forged' }
        ],
        includes: ['ສາກໄວ 10-80% ໃນ 12 ນາທີ', 'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 5.8 ວິນາທີ', 'ຊິບ Turing AI 1 ໂຕ', 'ເບາະໜັງ Nappa', 'ປະຕູບໍ່ມີຂອບແກ້ວ', ...P7_INCLUDES] },
      { name: 'Wing Edition', stock: 'Next P7|750 AWD Wing Edition', ask: true, range: 750, test: 'CLTC', plug: 'GB/T', colors: ['Crescent Silver (Matte)'],
        wheelOptions: [
          { name: '20 ນິ້ວ Sport', price: 0, photos: 'next-p7-wing-20', image: 'wheel-next-p7-20-sport' },
          { name: '21 ນິ້ວ Forged (Matte Gray)', ask: true, photos: 'next-p7-wing', image: 'wheel-next-p7-21-matte' }
        ],
        includes: ['ສາກໄວ 10-80% ໃນ 11.3 ນາທີ', 'ຂັບເຄື່ອນ 4 ລໍ້, 0-100 km/h ໃນ 3.7 ວິນາທີ', 'ຊິບ Turing AI 3 ໂຕ', 'ປະຕູໜ້າເປີດຂຶ້ນແບບປີກ ລະບົບໄຟຟ້າ', 'ຊຸດແຕ່ງຄາບອນໄຟເບີ', 'ເບາະ Dinamica', 'ປະຕູດູດປິດເອງ 4 ບານ', ...P7_INCLUDES],
        interiors: [{ name: 'Special Space Grey', image: 'seat-next-p7-special-space-grey', color: 'linear-gradient(150deg,#5b585d 47%,#e07b2c 48% 56%,#5b585d 57%)' }] }
    ] },
    { name: 'P7', type: 'Sedan', page: 'p7.html', ready: true, interiors: [{ name: 'Red Nappa Leather', image: 'seat-p7-red', color: '#9c2a2a' }], photos: 'p7', side: 'side-p7', versions: [
      { name: 'Long Range', stock: 'P7|RWD Long Range', price: 52300, oldPrice: 57500, range: 576, test: 'WLTP', plug: 'CCS2', colors: ['Arctic White', 'Jet Black'],
        includes: [
          'ແບັດເຕີຣີ 86.2 kWh, ສາກໄວ 10-80% ໃນ 29 ນາທີ',
          'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 6.7 ວິນາທີ',
          'ລໍ້ 18 ນິ້ວ',
          'ເບາະໜ້າປັບໄຟຟ້າ ພ້ອມຈື່ຕຳແໜ່ງນັ່ງ',
          'ເບາະໜ້າ ແລະ ຫຼັງມີລະບົບອຸ່ນ',
          'ຈໍກາງ 14.96 ນິ້ວ',
          'ຫຼັງຄາແກ້ວພາໂນຣາມາ',
          'ປະຕູທ້າຍໄຟຟ້າ ພ້ອມ Kick sensor',
          'ແອແຍກ 2 ເຂດ',
          'ສາກໂທລະສັບໄຮ້ສາຍ',
          'ຈ່າຍໄຟອອກໃຊ້ນອກລົດໄດ້ (V2L)',
          'ສັ່ງງານລົດຜ່ານແອັບ “XPENG App”',
          'ສັ່ງງານດ້ວຍສຽງ “Hey XPENG”',
          'ອັບເດດລະບົບຜ່ານອິນເຕີເນັດ (OTA)',
          'ກ້ອງ 360 ອົງສາ',
          'ຊ່ວຍຈອດອັດຕະໂນມັດ ແລະ ຮັກສາເລນ',
          'ຄວບຄຸມຄວາມໄວຕາມລົດຄັນໜ້າ ແລະ ຊ່ວຍປ່ຽນເລນ',
          'ເບຣກສຸກເສີນອັດຕະໂນມັດ',
          'ເຕືອນຈຸດບອດ',
          'ຖົງລົມ 7 ໜ່ວຍ'
        ] }
    ] },

    // MPV
    { name: 'New X9', type: 'MPV', testDrive: true, page: 'x9.html', ready: true, stockColors: { 'Midnight Black': ['Polar Black'] }, interiors: [{ name: 'Moon Shadow Coffee', image: 'seat-x9-moon-shadow-coffee', color: '#85705f' }, { name: 'Cosmic Gray', image: 'seat-x9-cosmic-gray', color: '#dfe0e3' }, { name: 'Cloud Rose Brown', image: 'seat-x9-cloud-rose-brown', color: 'linear-gradient(150deg,#dcd8d2 49.5%,#5b3a3a 50.5%)' }], photos: 'x9', side: 'side-x9', compare: [
      ['ໄລຍະທາງໄຟຟ້າລ້ວນ (CLTC)', 'Electric-only range (CLTC)', ['665 km', '750 km', '452 km']],
      ['ແບັດເຕີຣີ', 'Battery', ['94.8 kWh', '110 kWh', '63.3 kWh']],
      ['ເຄື່ອງປັ່ນໄຟ', 'Generator', [false, false, '1.5T']],
      ['0-100 km/h', '0-100 km/h', [['7.7 ວິນາທີ', '7.7 s'], ['7.7 ວິນາທີ', '7.7 s'], ['8 ວິນາທີ', '8 s']]],
      ['ຂັບເຄື່ອນ', 'Drive', [['ລໍ້ໜ້າ', 'Front-wheel'], ['ລໍ້ໜ້າ', 'Front-wheel'], ['ລໍ້ຫຼັງ', 'Rear-wheel']]],
      ['ຊິບ Turing AI', 'Turing AI chips', ['1', '3', '1']]
    ], versions: [
      { name: 'Long Range Max', stock: 'X9|665 Max', price: 69900, range: 665, test: 'CLTC', plug: 'GB/T', colors: ['Nebula White', 'Midnight Black'], ...X9_OPTIONS,
        includes: ['7 ບ່ອນນັ່ງ', 'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 7.7 ວິນາທີ', 'ຊິບ Turing AI 1 ໂຕ', ...X9_INCLUDES] },
      { name: 'Super Long Range', stock: 'X9|750 Ultra', price: 77600, range: 750, test: 'CLTC', plug: 'GB/T', colors: ['Nebula White', 'Midnight Black'], ...X9_OPTIONS,
        includes: ['7 ບ່ອນນັ່ງ', 'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 7.7 ວິນາທີ', 'ຊິບ Turing AI 3 ໂຕ', ...X9_INCLUDES] },
      { name: 'EREV', stock: 'X9 REEV|1602 Max', price: 77600, range: 1602, test: 'CLTC', plug: 'GB/T', erev: true, colors: ['Nebula White', 'Midnight Black'], ...X9_OPTIONS,
        includes: ['7 ບ່ອນນັ່ງ', 'ໄລຍະທາງໄຟຟ້າລ້ວນ 452 km (CLTC)', 'ອັດຕາເລັ່ງ 0-100 km/h ໃນ 8 ວິນາທີ', 'ຊິບ Turing AI 1 ໂຕ', ...X9_INCLUDES] }
    ] }
  ]
};
