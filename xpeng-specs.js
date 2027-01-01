// ສະເປັກຂອງແຕ່ລະລຸ້ນ ສຳລັບໜ້າທຽບລົດ (xpeng-compare.html). ລາຄາ, ໄລຍະທາງ ແລະ ຫົວສາກ ມາຈາກ xpeng-prices.js ເອງ.
//   ຊື່ລຸ້ນ = ຄ່າ stock ໃນ xpeng-prices.js
//   true = ມີ    false = ບໍ່ມີ    null = ຍັງບໍ່ຢືນຢັນ (ໜ້າເວັບຂຽນ "ສອບຖາມ")    [ລາວ, ອັງກິດ] = ຂໍ້ຄວາມ
// ຖ້າແກ້ includes ໃນ xpeng-prices.js ໃຫ້ແກ້ບ່ອນນີ້ນຳ
window.XPENG_SPECS = {
  groups: [
    ["ແລ່ນ ແລະ ສາກ", "Driving and charging", [
      ["electric", "ໄລຍະທາງໄຟຟ້າລ້ວນ", "Electric-only range"],
      ["battery", "ແບັດເຕີຣີ", "Battery"],
      ["generator", "ເຄື່ອງປັ່ນໄຟ", "On-board generator"],
      ["accel", "0-100 km/h", "0-100 km/h"],
      ["drive", "ຂັບເຄື່ອນ", "Drive"],
      ["charge", "ສາກໄວ 10-80%", "Fast charging 10-80%"],
      ["air", "ລະບົບຮອງຮັບຖົງລົມ", "Air suspension"],
      ["wheels", "ລໍ້", "Wheels"],
      ["v2l", "ຈ່າຍໄຟນອກລົດ (V2L)", "External power (V2L)"]
    ]],
    ["ຫ້ອງໂດຍສານ", "Cabin", [
      ["seats", "ບ່ອນນັ່ງ", "Seats"],
      ["vent", "ເບາະໜ້າລົມເຢັນ", "Ventilated front seats"],
      ["massage", "ເບາະໜ້ານວດ", "Front seat massage"],
      ["zero", "ເບາະ Zero Gravity", "Zero-gravity seats"],
      ["climate", "ແອແຍກເຂດ", "Climate zones"],
      ["roof", "ຫຼັງຄາແກ້ວ", "Glass roof"],
      ["tailgate", "ປະຕູທ້າຍໄຟຟ້າ", "Powered tailgate"],
      ["soft", "ປະຕູດູດປິດເອງ", "Soft-close doors"],
      ["fridge", "ຕູ້ເຢັນ", "Fridge"]
    ]],
    ["ໜ້າຈໍ ແລະ ສຽງ", "Screens and sound", [
      ["screen", "ຈໍກາງ", "Centre screen"],
      ["hud", "ຈໍສະທ້ອນແກ້ວໜ້າ (HUD)", "Head-up display"],
      ["rear", "ຈໍຫຼັງ", "Rear screen"],
      ["speakers", "ລຳໂພງ", "Speakers"],
      ["carplay", "Apple CarPlay", "Apple CarPlay"],
      ["android", "Android Auto", "Android Auto"],
      ["app", "“XPENG App”", "“XPENG App”"]
    ]],
    ["ຄວາມປອດໄພ", "Safety", [
      ["airbags", "ຖົງລົມ", "Airbags"],
      ["camera", "ກ້ອງ 360 ອົງສາ", "360-degree camera"],
      ["assist", "ຊ່ວຍຈອດ ແລະ ຮັກສາເລນ", "Parking and lane assist"],
      ["chips", "ຊິບ Turing AI", "Turing AI chips"]
    ]]
  ],
  cars: {
    "L03|Standard Range": { battery: "58.2 kWh", generator: false, accel: ["7.5 ວິນາທີ", "7.5 s"], drive: ["ລໍ້ຫຼັງ", "Rear-wheel"], charge: ["20 ນາທີ", "20 min"], air: false, wheels: ["18 ນິ້ວ", "18-inch"], v2l: true, seats: ["5 ບ່ອນ", "5"], vent: true, massage: false, zero: false, climate: ["2 ເຂດ", "2 zones"], roof: true, tailgate: true, soft: false, fridge: false, screen: ["15.6 ນິ້ວ", "15.6-inch"], hud: ["26.8 ນິ້ວ", "26.8-inch"], rear: false, speakers: "11", carplay: true, android: true, app: true, airbags: "7", camera: true, assist: true, chips: false },
    "L03|REEV Long Range": { electric: "215 km", battery: "37.2 kWh", generator: "1.5 L", accel: null, drive: null, charge: null, air: false, wheels: ["18 ນິ້ວ", "18-inch"], v2l: null, seats: ["5 ບ່ອນ", "5"], vent: true, massage: false, zero: false, climate: ["2 ເຂດ", "2 zones"], roof: true, tailgate: true, soft: false, fridge: false, screen: ["15.6 ນິ້ວ", "15.6-inch"], hud: ["26.8 ນິ້ວ", "26.8-inch"], rear: false, speakers: "11", carplay: true, android: true, app: true, airbags: "7", camera: true, assist: true, chips: false },
    "L03|Long Range Ultra": { battery: "71.1 kWh", generator: false, accel: ["6.6 ວິນາທີ", "6.6 s"], drive: ["ລໍ້ຫຼັງ", "Rear-wheel"], charge: ["20 ນາທີ", "20 min"], air: false, wheels: ["20 ນິ້ວ", "20-inch"], v2l: true, seats: ["5 ບ່ອນ", "5"], vent: true, massage: true, zero: false, climate: ["2 ເຂດ", "2 zones"], roof: true, tailgate: true, soft: false, fridge: false, screen: ["15.6 ນິ້ວ", "15.6-inch"], hud: ["26.8 ນິ້ວ", "26.8-inch"], rear: false, speakers: "20", carplay: true, android: true, app: true, airbags: "7", camera: true, assist: true, chips: "3" },
    "GX REEV|1585 Max": { electric: "430 km", battery: "63.3 kWh", generator: "1.5T", accel: ["4.98 ວິນາທີ", "4.98 s"], drive: ["4 ລໍ້", "All-wheel"], charge: ["11.7 ນາທີ", "11.7 min"], air: true, wheels: ["21 ນິ້ວ", "21-inch"], v2l: true, seats: ["6 ບ່ອນ", "6"], vent: true, massage: true, zero: ["1 ບ່ອນ", "1"], climate: ["3 ເຂດ", "3 zones"], roof: true, tailgate: true, soft: true, fridge: true, screen: ["17.3 ນິ້ວ", "17.3-inch"], hud: ["88 ນິ້ວ", "88-inch"], rear: ["21.4 ນິ້ວ", "21.4-inch"], speakers: "23", carplay: true, android: false, app: null, airbags: "10", camera: true, assist: true, chips: "1" },
    "GX REEV|1585 AWD Ultra Flagship Edition": { electric: "430 km", battery: "63.3 kWh", generator: "1.5T", accel: ["4.98 ວິນາທີ", "4.98 s"], drive: ["4 ລໍ້", "All-wheel"], charge: ["11.7 ນາທີ", "11.7 min"], air: true, wheels: ["21 ນິ້ວ", "21-inch"], v2l: true, seats: ["6 ບ່ອນ", "6"], vent: true, massage: true, zero: ["2 ບ່ອນ", "2"], climate: ["3 ເຂດ", "3 zones"], roof: true, tailgate: true, soft: true, fridge: true, screen: ["17.3 ນິ້ວ", "17.3-inch"], hud: ["88 ນິ້ວ", "88-inch"], rear: ["21.4 ນິ້ວ", "21.4-inch"], speakers: "33", carplay: true, android: false, app: null, airbags: "11", camera: true, assist: true, chips: "3" },
    "G6|RWD Standard Range": { battery: "66 kWh", generator: false, accel: ["6.6 ວິນາທີ", "6.6 s"], drive: ["ລໍ້ຫຼັງ", "Rear-wheel"], charge: ["20 ນາທີ", "20 min"], air: false, wheels: ["20 ນິ້ວ", "20-inch"], v2l: true, seats: ["5 ບ່ອນ", "5"], vent: true, massage: false, zero: false, climate: ["2 ເຂດ", "2 zones"], roof: true, tailgate: true, soft: false, fridge: false, screen: ["14.96 ນິ້ວ", "14.96-inch"], hud: false, rear: false, speakers: "18", carplay: true, android: true, app: true, airbags: "7", camera: true, assist: true, chips: false },
    "G6|RWD Long Range": { battery: "87.5 kWh", generator: false, accel: ["6.2 ວິນາທີ", "6.2 s"], drive: ["ລໍ້ຫຼັງ", "Rear-wheel"], charge: ["20 ນາທີ", "20 min"], air: false, wheels: ["20 ນິ້ວ", "20-inch"], v2l: true, seats: ["5 ບ່ອນ", "5"], vent: true, massage: false, zero: false, climate: ["2 ເຂດ", "2 zones"], roof: true, tailgate: true, soft: false, fridge: false, screen: ["14.96 ນິ້ວ", "14.96-inch"], hud: false, rear: false, speakers: "18", carplay: true, android: true, app: true, airbags: "7", camera: true, assist: true, chips: false },
    "G6|AWD Performance": { battery: "87.5 kWh", generator: false, accel: ["4.0 ວິນາທີ", "4.0 s"], drive: ["4 ລໍ້", "All-wheel"], charge: ["20 ນາທີ", "20 min"], air: false, wheels: ["20 ນິ້ວ", "20-inch"], v2l: true, seats: ["5 ບ່ອນ", "5"], vent: true, massage: false, zero: false, climate: ["2 ເຂດ", "2 zones"], roof: true, tailgate: true, soft: false, fridge: false, screen: ["14.96 ນິ້ວ", "14.96-inch"], hud: false, rear: false, speakers: "18", carplay: true, android: true, app: true, airbags: "7", camera: true, assist: true, chips: false },
    "G9|680 AWD Max": { battery: "92.2 kWh", generator: false, accel: ["4.2 ວິນາທີ", "4.2 s"], drive: ["4 ລໍ້", "All-wheel"], charge: ["12 ນາທີ", "12 min"], air: true, wheels: ["21 ນິ້ວ", "21-inch"], v2l: true, seats: ["5 ບ່ອນ", "5"], vent: true, massage: false, zero: false, climate: ["2 ເຂດ", "2 zones"], roof: true, tailgate: true, soft: null, fridge: false, screen: ["14.96 ນິ້ວ", "14.96-inch"], hud: false, rear: false, speakers: null, carplay: true, android: true, app: true, airbags: "7", camera: true, assist: true, chips: false },
    "M03|540 Long Range Plus": { battery: "51.8 kWh", generator: false, accel: ["7.4 ວິນາທີ", "7.4 s"], drive: ["ລໍ້ໜ້າ", "Front-wheel"], charge: ["26 ນາທີ (30-80%)", "26 min (30-80%)"], air: false, wheels: ["18 ນິ້ວ", "18-inch"], v2l: true, seats: ["5 ບ່ອນ", "5"], vent: true, massage: false, zero: false, climate: ["2 ເຂດ", "2 zones"], roof: true, tailgate: true, soft: false, fridge: false, screen: ["15.6 ນິ້ວ", "15.6-inch"], hud: false, rear: false, speakers: "9", carplay: true, android: false, app: null, airbags: "6", camera: true, assist: true, chips: false },
    "Next P7|702 Max": { battery: null, generator: false, accel: ["5.8 ວິນາທີ", "5.8 s"], drive: ["ລໍ້ຫຼັງ", "Rear-wheel"], charge: ["12 ນາທີ", "12 min"], air: true, wheels: ["20 ນິ້ວ", "20-inch"], v2l: true, seats: ["5 ບ່ອນ", "5"], vent: true, massage: true, zero: false, climate: null, roof: true, tailgate: true, soft: false, fridge: false, screen: ["15.6 ນິ້ວ", "15.6-inch"], hud: ["87 ນິ້ວ", "87-inch"], rear: ["8 ນິ້ວ", "8-inch"], speakers: "23", carplay: true, android: false, app: null, airbags: null, camera: true, assist: true, chips: "1" },
    "Next P7|750 AWD Wing Edition": { battery: null, generator: false, accel: ["3.7 ວິນາທີ", "3.7 s"], drive: ["4 ລໍ້", "All-wheel"], charge: ["11.3 ນາທີ", "11.3 min"], air: true, wheels: ["20 ນິ້ວ", "20-inch"], v2l: true, seats: ["5 ບ່ອນ", "5"], vent: true, massage: true, zero: false, climate: null, roof: true, tailgate: true, soft: true, fridge: false, screen: ["15.6 ນິ້ວ", "15.6-inch"], hud: ["87 ນິ້ວ", "87-inch"], rear: ["8 ນິ້ວ", "8-inch"], speakers: "23", carplay: true, android: false, app: null, airbags: null, camera: true, assist: true, chips: "3" },
    "P7|RWD Long Range": { battery: "86.2 kWh", generator: false, accel: ["6.7 ວິນາທີ", "6.7 s"], drive: ["ລໍ້ຫຼັງ", "Rear-wheel"], charge: ["29 ນາທີ", "29 min"], air: false, wheels: ["18 ນິ້ວ", "18-inch"], v2l: true, seats: ["5 ບ່ອນ", "5"], vent: null, massage: false, zero: false, climate: ["2 ເຂດ", "2 zones"], roof: true, tailgate: true, soft: null, fridge: false, screen: ["14.96 ນິ້ວ", "14.96-inch"], hud: false, rear: false, speakers: null, carplay: null, android: null, app: true, airbags: "7", camera: true, assist: true, chips: false },
    "X9|665 Max": { battery: "94.8 kWh", generator: false, accel: ["7.7 ວິນາທີ", "7.7 s"], drive: ["ລໍ້ໜ້າ", "Front-wheel"], charge: ["11.7 ນາທີ", "11.7 min"], air: true, wheels: ["19 ນິ້ວ", "19-inch"], v2l: true, seats: ["7 ບ່ອນ", "7"], vent: true, massage: true, zero: ["2 ບ່ອນ", "2"], climate: ["5 ເຂດ", "5 zones"], roof: true, tailgate: true, soft: ["ປະຕູໜ້າ", "Front doors"], fridge: true, screen: ["17.3 ນິ້ວ", "17.3-inch"], hud: true, rear: ["21.4 ນິ້ວ", "21.4-inch"], speakers: "23", carplay: true, android: false, app: null, airbags: "9", camera: true, assist: true, chips: "1" },
    "X9|750 Ultra": { battery: "110 kWh", generator: false, accel: ["7.7 ວິນາທີ", "7.7 s"], drive: ["ລໍ້ໜ້າ", "Front-wheel"], charge: ["11.7 ນາທີ", "11.7 min"], air: true, wheels: ["19 ນິ້ວ", "19-inch"], v2l: true, seats: ["7 ບ່ອນ", "7"], vent: true, massage: true, zero: ["2 ບ່ອນ", "2"], climate: ["5 ເຂດ", "5 zones"], roof: true, tailgate: true, soft: ["ປະຕູໜ້າ", "Front doors"], fridge: true, screen: ["17.3 ນິ້ວ", "17.3-inch"], hud: true, rear: ["21.4 ນິ້ວ", "21.4-inch"], speakers: "23", carplay: true, android: false, app: null, airbags: "9", camera: true, assist: true, chips: "3" },
    "X9 REEV|1602 Max": { electric: "452 km", battery: "63.3 kWh", generator: "1.5T", accel: ["8 ວິນາທີ", "8 s"], drive: ["ລໍ້ຫຼັງ", "Rear-wheel"], charge: ["11.7 ນາທີ", "11.7 min"], air: true, wheels: ["19 ນິ້ວ", "19-inch"], v2l: true, seats: ["7 ບ່ອນ", "7"], vent: true, massage: true, zero: ["2 ບ່ອນ", "2"], climate: ["5 ເຂດ", "5 zones"], roof: true, tailgate: true, soft: ["ປະຕູໜ້າ", "Front doors"], fridge: true, screen: ["17.3 ນິ້ວ", "17.3-inch"], hud: true, rear: ["21.4 ນິ້ວ", "21.4-inch"], speakers: "23", carplay: true, android: false, app: null, airbags: "9", camera: true, assist: true, chips: "1" }
  }
};
