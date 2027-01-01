# ເວັບ smpauto.la

ເວັບລາຄາລົດ ແລະ ເກມກິດຈະກຳຂອງ XPENG Laos ແລະ Mercedes-Benz Laos.
ແກ້ໄຟລ໌ໃນ `main` ແລ້ວ ເວັບຈະປ່ຽນເອງພາຍໃນປະມານ 10 ນາທີ.

## ຢາກແກ້ຫຍັງ ໄປໄຟລ໌ໃດ

| ຢາກແກ້ | ໄຟລ໌ |
|---|---|
| **ລາຄາລົດ ແລະ ອອບຊັນ** | Google Sheet "Car Prices - XPENG" ແລະ "Car Prices - Mercedes-Benz" (ບໍ່ຢູ່ GitHub). ລາຄາໃນ `js/` ເປັນລາຄາສຳຮອງ ເມື່ອ Google ບໍ່ຕອບ |
| ສີ, ໄລຍະທາງ, ອຸປະກອນ, ດອກເບ້ຍ XPENG | `js/xpeng-prices.js` |
| ສະເປັກໃນໜ້າທຽບລົດ XPENG | `js/xpeng-specs.js` |
| ລຸ້ນ ແລະ ດອກເບ້ຍ Mercedes-Benz | `js/mercedes-prices.js` |
| ເມນູ ☰ ຂອງໜ້າ XPENG | `js/xpeng-menu.js` |
| Footer ຂອງໜ້າລຸ້ນລົດ ແລະ ໜ້ານັດທົດລອງຂັບ | `js/xpeng-footer.js` |
| ເວລາເປີດ-ປິດ ແລະ ການນັດລ່ວງໜ້າຂອງການທົດລອງຂັບ | `js/test-drive.js` (ລາຍຊື່ນັດຢູ່ Google Sheet "Test Drive - XPENG") |
| ຄຳຖາມໃນເກມ | ໜ້າຂອງລຸ້ນນັ້ນ ເຊັ່ນ `game-g6.html` |

## ໜ້າເວັບ

| ໜ້າ | ໄຟລ໌ |
|---|---|
| ໜ້າຫຼັກ | `index.html` |
| ລາຄາ / ຄ່າງວດ / ທຽບລົດ XPENG | `xpeng-price.html`, `xpeng-installment.html`, `xpeng-compare.html` |
| ລາຄາ / ຄ່າງວດ Mercedes-Benz | `mercedes-price.html`, `mercedes-installment.html` |
| ໜ້າລົດສະເພາະລຸ້ນ | `l03.html`, `gx.html`, `mona.html`, `x9.html`, `next-p7.html`, `g9.html`, `p7.html`, `g6.html` (ໃຊ້ `js/model-page.js` ແລະ `css/model-page.css` ຮ່ວມກັນ) |
| ນັດທົດລອງຂັບ XPENG | `test-drive.html` (ລົດທີ່ມີໃຫ້ລອງ: `testDrive: true` ໃນ `js/xpeng-prices.js`) |
| ລົງທະບຽນຢູ່ບູດ | `booth.html` |
| ເກມ XPENG | `xpeng.html` (ລວມທຸກລຸ້ນ), `game-l03.html`, `game-gx.html`, `game-g6.html`, `game-g9.html`, `game-mona.html`, `game-next-p7.html`, `game-p7.html`, `game-x9.html` |
| ເກມ Mercedes-Benz | `mercedes-benz.html` |
| ພາລິ້ງເກົ່າໄປໜ້າລາຄາ | `pirce-xpenglaos.html` |

## ໂຟນເດີ

| ໂຟນເດີ | ຂ້າງໃນ |
|---|---|
| `js/` | ຂໍ້ມູນລາຄາ ແລະ ໂຄດທີ່ຫຼາຍໜ້າໃຊ້ຮ່ວມກັນ |
| `css/` | ການອອກແບບຂອງໜ້າລົດສະເພາະລຸ້ນ |
| `images/cars/` | ຮູບລົດ XPENG ແຕ່ລະສີ |
| `images/cars/side/` | ຮູບລົດດ້ານຂ້າງໃນເມນູ |
| `images/cars/seats/` | ຮູບເບາະໃນໜ້າລາຄາ |
| `images/cars/wheels/` | ຮູບລໍ້ |
| `images/benz/` | ຮູບລົດ ແລະ ຊື່ລຸ້ນ Mercedes-Benz |
| `images/models/<ລຸ້ນ>/` | ຮູບໃນໜ້າລົດຂອງລຸ້ນນັ້ນ: `l03`, `gx`, `g6`, `g9`, `x9`, `m03`, `p7`, `next-p7` |
| `images/models/<ລຸ້ນ>/spin/` | ຮູບ 360 ຂອງລຸ້ນນັ້ນ (72 ຮູບ) |
| `images/banners/` | ຮູບໃຫຍ່ໃນໜ້າລາຄາ |
| `images/quiz/` | ຮູບພື້ນຫຼັງໃນເກມ |
| `images/thumbs/` | ຮູບນ້ອຍໃນໜ້າຫຼັກ ແລະ ໜ້າເລືອກເກມ |
| `images/share/` | ຮູບທີ່ຂຶ້ນເວລາແຊຣ໌ລິ້ງ |
| `images/logo/` | ໂລໂກ້ ແລະ ປຸ່ມ App Store, Google Play |

## ຢ່າແຕະ

- **ຢ່າຍ້າຍ ຫຼື ປ່ຽນຊື່ໄຟລ໌ `.html`** ເພາະ QR ແລະ ລິ້ງທີ່ແຈກໄປແລ້ວຈະເປີດບໍ່ໄດ້
- **ຢ່າລຶບ `CNAME`** ເພາະ smpauto.la ຈະເປີດບໍ່ໄດ້
- repo ນີ້ເປັນ Public: ຢ່າໃສ່ຂໍ້ມູນລູກຄ້າ ຫຼື ລະຫັດຜ່ານ
