// ລາຄາ Mercedes-Benz ທັງໝົດຢູ່ໄຟລ໌ນີ້ໄຟລ໌ດຽວ. ແກ້ບ່ອນນີ້ ແລ້ວໜ້າ mercedes-price.html ແລະ mercedes-installment.html ຈະປ່ຽນຕາມ.
//   id        ຊື່ໄຟລ໌ຮູບ: benz/<id>.jpg (1920×1080) ແລະ benz/name-<id>.svg (ຊື່ລຸ້ນ)
//   year      ປີຜະລິດ              price     ລາຄາຂາຍ (USD)
//   oldPrice  ລາຄາກ່ອນຫຼຸດ         deal      ຊື່ໂປຣ, ສະແດງຄຳວ່າ "ຈົນກວ່າລົດຈະໝົດ" ໃຫ້ນຳ
//   status    ready = ພ້ອມສົ່ງ, order = ເປີດຈອງ
//   hp, accel (0-100 km/h ວິນາທີ), top (km/h), range (km, ສະເພາະລົດໄຟຟ້າ)
//   type      ໝວດ: SUV, Sedan, Electric, AMG ຫຼື MPV        brand  ໃສ່ເມື່ອບໍ່ແມ່ນ Mercedes-Benz ທຳມະດາ
//   color     [ລາວ, ອັງກິດ] ໃສ່ເມື່ອສີລົດທີ່ມີຕ່າງຈາກຮູບ
//   details   [ຫົວຂໍ້, ຄ່າ] ທີ່ເປີດເບິ່ງເພີ່ມ
window.BENZ_PRICES = {
  updated: '30/12/2026',
  whatsapp: '8562054636926',
  phone: '021 244 472',
  // ເງື່ອນໄຂຜ່ອນ. rates: ດອກເບ້ຍ % ຕໍ່ເດືອນ (ຄົງທີ່), ແຖວແມ່ນເງິນດາວຂັ້ນຕ່ຳ, ຖັນຮຽງຕາມ months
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
  // ລົດພ້ອມສົ່ງຢູ່ເທິງ, ລົດເປີດຈອງຢູ່ລຸ່ມ. ໜ້າເວັບສະແດງຕາມລຳດັບນີ້
  models: [
    { id: 'c200', name: 'C200 Sedan', type: 'Sedan', year: 2022, status: 'ready', price: 99000, oldPrice: 129000, deal: 'Flash Sale',
      hp: 204, accel: 7.3, top: 246,
      details: [['engine', '1,496 cc, L4'], ['gearbox', '9G-TRONIC'], ['use', '6.3-7.2 L/100 km'], ['fuel', 'Premium unleaded']] },
    { id: 'v250', name: 'V250 AMG', type: 'MPV', year: 2022, status: 'ready', price: 99000, oldPrice: 149000, deal: '99 Mega Deal',
      hp: 211, accel: 10.4, top: 199,
      details: [['engine', '1,991 cc, L4'], ['gearbox', '9G-TRONIC'], ['use', '6.5 L/100 km'], ['fuel', 'Premium unleaded']] },
    { id: 'glc300', name: 'GLC 300 4MATIC', type: 'SUV', year: 2023, status: 'ready', price: 149000, color: ['ລົດທີ່ມີເປັນສີເທົາ', 'The car in stock is grey'],
      hp: 258, accel: 6.2, top: 240,
      details: [['engine', '1,999 cc, L4'], ['gearbox', '9G-TRONIC'], ['use', '7.4-8.2 L/100 km'], ['fuel', 'Super Plus']] },
    { id: 'gls450', name: 'GLS 450 4MATIC', type: 'SUV', year: 2023, status: 'ready', price: 237000,
      hp: 381, accel: 6.1, top: 250,
      details: [['engine', '2,999 cc, L6'], ['gearbox', '9G-TRONIC'], ['use', '10.2-11.7 L/100 km'], ['fuel', 'Super Plus']] },
    { id: 's580', brand: 'Mercedes-Maybach', name: 'S580', type: 'Sedan', year: 2024, status: 'ready', price: 460000,
      hp: 503, accel: 4.8, top: 250,
      details: [['engine', '3,982 cc, V8'], ['gearbox', '9G-TRONIC'], ['use', '10.3-11.3 L/100 km'], ['fuel', 'Super Plus']] },
    { id: 'g63', brand: 'Mercedes-AMG', name: 'G 63', type: 'AMG', year: 2025, status: 'ready', price: 633000,
      hp: 585, accel: 4.5, top: 220,
      details: [['engine', '3,982 cc, V8'], ['gearbox', 'AMG SPEEDSHIFT TCT 9G'], ['use', '16.2 L/100 km'], ['fuel', 'Super Plus']] },
    { id: 'glc400', name: 'GLC400 4MATIC EQ', type: 'Electric', status: 'order', price: 155000,
      range: '568-715', hp: 489, accel: 4.3, details: [['top', '210 km/h']] },
    { id: 'g580', name: 'G580 EQ', type: 'Electric', status: 'order', price: 295000,
      range: '473', hp: 587, accel: 4.7, details: [['top', '180 km/h'], ['motors', '4']] },
    { id: 'gls-amg', name: 'The new GLS AMG Line', type: 'SUV', status: 'order', price: 298000,
      hp: 381, accel: 5.6, top: 250,
      details: [['engine', '2,998 cc, L6'], ['gearbox', '9G-TRONIC'], ['use', '9.9-10.9 L/100 km'], ['fuel', 'Super Plus']] },
    { id: 'gls-luxury', name: 'The new GLS Luxury', type: 'SUV', status: 'order', price: 287000,
      hp: 381, accel: 5.6, top: 250,
      details: [['engine', '2,998 cc, L6'], ['gearbox', '9G-TRONIC'], ['use', '9.9-10.9 L/100 km'], ['fuel', 'Super Plus']] },
    { id: 'gle53', brand: 'Mercedes-AMG', name: 'GLE 53 HYBRID Coupé', type: 'AMG', status: 'order', price: 275000,
      hp: 585, accel: 4.5, top: 250,
      details: [['engine', '2,998 cc, L6, plug-in hybrid'], ['ev', '90-93 km'], ['gearbox', '9G-TRONIC'], ['use', '10.4-10.6 L/100 km'], ['fuel', 'Super Plus']] },
    { id: 'gt63', brand: 'Mercedes-AMG', name: 'GT63 S E PERFORMANCE', type: 'AMG', status: 'order', price: 550000,
      hp: 816, accel: 2.8, top: 320,
      details: [['engine', '3,982 cc, V8, plug-in hybrid'], ['ev', '11 km'], ['gearbox', 'AMG SPEEDSHIFT MCT 9G'], ['use', '12.3 L/100 km'], ['fuel', 'Super Plus']] }
  ]
};
