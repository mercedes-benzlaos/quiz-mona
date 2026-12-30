// ລາຄາ Mercedes-Benz ທັງໝົດຢູ່ໄຟລ໌ນີ້ໄຟລ໌ດຽວ. ແກ້ບ່ອນນີ້ ແລ້ວໜ້າ mercedes-price.html ແລະ mercedes-installment.html ຈະປ່ຽນຕາມ.
//   id        ຊື່ໄຟລ໌ຮູບ: benz/<id>.jpg (1920×1080) ແລະ benz/name-<id>.svg (ຊື່ລຸ້ນ)
//   year      ປີຜະລິດ              price     ລາຄາຂາຍ (USD)
//   oldPrice  ລາຄາກ່ອນຫຼຸດ         deal      ຊື່ໂປຣ, ສະແດງຄຳວ່າ "ຈົນກວ່າລົດຈະໝົດ" ໃຫ້ນຳ
//   status    ready = ພ້ອມສົ່ງ, order = ເປີດຈອງ
//   hp, accel (0-100 km/h ວິນາທີ), top (km/h), range (km, ສະເພາະລົດໄຟຟ້າ)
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
  models: [
    { id: 'c200', name: 'C200 Sedan', type: 'Sedan', year: 2022, status: 'ready', price: 99000, oldPrice: 129000, deal: 'Flash Sale',
      hp: 204, accel: 7.3, top: 246,
      details: [['engine', '1,496 cc, L4'], ['gearbox', '9G-TRONIC'], ['use', '6.3-7.2 L/100 km'], ['fuel', 'Premium unleaded']] }
  ]
};
