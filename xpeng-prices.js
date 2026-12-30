// ລາຄາ XPENG ທັງໝົດຢູ່ໄຟລ໌ນີ້ໄຟລ໌ດຽວ. ແກ້ບ່ອນນີ້ ແລ້ວໜ້າ xpeng-price.html ຈະປ່ຽນຕາມ.
//   price     ລາຄາຂາຍ (USD)          oldPrice  ລາຄາກ່ອນຫຼຸດ (ໃສ່ສະເພາະລຸ້ນທີ່ມີ Flash Sale)
//   range     ໄລຍະທາງ (km)           test      ມາດຕະຖານ WLTP ຫຼື CLTC
//   plug      ຫົວສາກ                 erev      true ຖ້າເປັນ Extended Range (ມີເຄື່ອງປັ່ນໄຟ)
//   photos    ໃສ່ໃນລຸ້ນຍ່ອຍ ຖ້າລໍ້ຂອງ Spec ນັ້ນຕ່າງຈາກລຸ້ນຍ່ອຍອື່ນ (ໃຊ້ຮູບຄົນລະຊຸດ)
//   wheels    ຂະໜາດລໍ້ (ນິ້ວ), ໃສ່ເມື່ອຢາກໃຫ້ສະແດງ
//   extraColors   ສີທີ່ຕ້ອງຈ່າຍເພີ່ມ: ຊື່, ລາຄາເພີ່ມ ແລະ note (ຄຳອະທິບາຍ, ບໍ່ໃສ່ກໍໄດ້)
//   wheelOptions  ລໍ້ໃຫ້ເລືອກ: ຊື່, ລາຄາເພີ່ມ (0 = ລວມແລ້ວ), ຊຸດຮູບລົດ ແລະ image (ຮູບລໍ້ cars/<image>.jpg). ອັນທຳອິດແມ່ນອັນທີ່ມາກັບລົດ
//   addOns        ອຸປະກອນເສີມທີ່ເລືອກເພີ່ມໄດ້: ຊື່ ແລະ ລາຄາ
//   includes      ອຸປະກອນທີ່ລວມໃນລາຄາ
//   type      ໝວດໃນເມນູ: SUV, Sedan ຫຼື MPV
//   side      ຮູບດ້ານຂ້າງໃນ tab ເມນູ: cars/<side>.jpg (700×300). ບໍ່ໃສ່ກໍໄດ້, ຈະໃຊ້ຮູບລົດປົກກະຕິແທນ
//   banner    ຮູບໃຫຍ່ຂ້າງເທິງໜ້າ. ໃສ່ໃຫ້ລຸ້ນໃດ ລຸ້ນນັ້ນຈະຂຶ້ນປ້າຍ "ມາໃໝ່". ລຶບອອກເມື່ອບໍ່ໃໝ່ແລ້ວ
//   colors    ຊື່ໄຟລ໌ໃນ cars/<photos>-<ສີ>.jpg. ປ່ອຍ [] ຖ້າຍັງບໍ່ຢືນຢັນສີ

// option ຂອງ X9 ທຸກລຸ້ນ. ແກ້ບ່ອນນີ້ບ່ອນດຽວ
const X9_OPTIONS = {
  extraColors: [{ name: 'Matte Gray', price: 2000 }],
  wheelOptions: [
    { name: '19 ນິ້ວ', price: 0, photos: 'x9', image: 'wheel-x9-19' },
    { name: '20 ນິ້ວ', price: 2000, photos: 'x9-20', image: 'wheel-x9-20' }
  ]
};

window.XPENG_PRICES = {
  updated: '30/12/2026',
  whatsapp: '8562059977422',
  phone: '020 5997 7422',
  finance: ['ຈ່າຍກ່ອນ 20%', 'ໄລຍະ 5 ປີ (60 ເດືອນ)', 'ດອກເບ້ຍ 0.71%'],
  sections: [
    {
      title: 'ພ້ອມສົ່ງ', titleEn: 'Ready for delivery',
      models: [
        { name: 'MONA M03', type: 'Sedan', photos: 'm03', side: 'side-m03', versions: [
          { name: 'Long Range Plus', price: 29800, range: 540, test: 'CLTC', plug: 'GB/T', colors: ['Nebula White', 'Midnight Black', 'Star Beige'],
            extraColors: [
              { name: 'Avocado Green', price: 1000 },
              { name: 'Stellar Purple', price: 1000 },
              { name: 'Yingluo Pink', note: 'ພ້ອມລໍ້ສີບົວ', price: 2000 }
            ] }
        ] },
        { name: 'G6', type: 'SUV', photos: 'g6', side: 'side-g6', versions: [
          { name: 'Standard', price: 49500, range: 435, test: 'WLTP', plug: 'CCS2', colors: ['Arctic White', 'Midnight Black'] },
          { name: 'Long Range', price: 53900, range: 570, test: 'WLTP', plug: 'CCS2', colors: ['Arctic White', 'Fiery Orange'] },
          { name: 'Performance', price: 56800, range: 550, test: 'WLTP', plug: 'CCS2', colors: ['Midnight Black'] }
        ] },
        { name: 'G9', type: 'SUV', photos: 'g9', side: 'side-g9', versions: [
          { name: 'Performance', price: 74300, range: 520, test: 'WLTP', plug: 'CCS2', colors: ['Black Edition'] }
        ] },
        { name: 'P7', type: 'Sedan', photos: 'p7', side: 'side-p7', versions: [
          { name: 'Long Range', price: 52300, oldPrice: 57500, range: 576, test: 'WLTP', plug: 'CCS2', colors: ['Arctic White', 'Jet Black'] }
        ] },
        { name: 'The Next P7', type: 'Sedan', photos: 'next-p7', side: 'side-next-p7', versions: [
          { name: '', price: 48600, range: 720, test: 'CLTC', plug: 'GB/T', colors: ['Star Knight Red'] }
        ] },
        { name: 'New X9', type: 'MPV', photos: 'x9', side: 'side-x9', versions: [
          { name: 'Long Range Max', price: 69800, range: 665, test: 'CLTC', plug: 'GB/T', colors: ['Nebula White', 'Midnight Black'], ...X9_OPTIONS },
          { name: 'Super Long Range', price: 77600, range: 750, test: 'CLTC', plug: 'GB/T', colors: ['Nebula White', 'Midnight Black'], ...X9_OPTIONS },
          { name: 'EREV', price: 77600, range: 1602, test: 'CLTC', plug: 'GB/T', erev: true, colors: ['Nebula White', 'Midnight Black'], ...X9_OPTIONS }
        ] }
      ]
    },
    {
      title: 'ມາໃໝ່ 12/2026', titleEn: 'New arrival',
      models: [
        { name: 'L03', type: 'SUV', photos: 'l03', side: 'side-l03', banner: 'cars/new-l03.jpg', versions: [
          { name: 'Standard Range', photos: 'l03-aero', price: 35800, range: 445, test: 'WLTP', plug: 'CCS2', colors: ['Arctic White', 'Polar Black', 'Rock Gray'] },
          { name: 'REEV Long Range', photos: 'l03-aero', price: 38800, range: 1017, test: 'WLTP', plug: 'CCS2', erev: true, colors: ['Arctic White', 'Polar Black', 'Rock Gray'] },
          { name: 'Long Range Ultra', photos: 'l03-ultra', price: 43800, range: 520, test: 'WLTP', plug: 'CCS2', colors: ['Arctic White', 'Polar Black', 'Rock Gray', 'Phantom Purple'] }
        ] },
        { name: 'GX', type: 'SUV', photos: 'gx', side: 'side-gx', banner: 'cars/new-gx.jpg', versions: [
          { name: 'Max', price: 77600, range: 1585, test: 'CLTC', plug: 'GB/T', erev: true, colors: ['Mount Everest White', 'Polar Black'],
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
              'ລຳໂພງ HiFi 23 ໜ່ວຍ'
            ] },
          { name: 'Ultra Flagship Edition', price: 88800, range: 1585, test: 'CLTC', plug: 'GB/T', erev: true, colors: ['Mount Everest White', 'Polar Black', 'Danxiahong', 'Fjord Gray'],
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
              'ໄຟໜ້າ AI Digital Projection'
            ] }
        ] }
      ]
    }
  ]
};
