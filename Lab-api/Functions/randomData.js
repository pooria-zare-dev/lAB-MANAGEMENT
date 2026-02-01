const fs = require("fs");

// —— لیست اسامی و نام‌های خانوادگی ایرانی ——
const firstNames = [
  "محمد",
  "فاطمه",
  "علی",
  "زهرا",
  "امیر",
  "نرگس",
  "حسین",
  "مریم",
  "مهدی",
  "سارا",
];
const lastNames = [
  "رضایی",
  "محمدی",
  "حسینی",
  "کریمی",
  "جعفری",
  "امینی",
  "قاسمی",
  "کاظمی",
  "مرادی",
  "نجفی",
];

// —— توابع تبدیل تاریخ ——
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function gregorianToJalali(gy, gm, gd) {
  const gDaysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (isLeapYear(gy)) gDaysInMonth[1] = 29;

  let dayCount = 0;
  for (let i = 0; i < gm - 1; i++) {
    dayCount += gDaysInMonth[i];
  }
  dayCount += gd;

  const jalaliYear = gy - 621;
  const jalaliMonth =
    dayCount <= 79
      ? Math.floor((dayCount + 286) / 30)
      : Math.floor((dayCount - 79) / 30);
  const jalaliDay =
    dayCount <= 79 ? (dayCount + 286) % 30 : (dayCount - 79) % 30;

  return {
    jy: jalaliYear,
    jm: jalaliMonth,
    jd: jalaliDay || 30,
  };
}

function jalaliToGregorian(jy, jm, jd) {
  const jalaliDaysInMonth = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 29];
  if (
    jy % 33 === 1 ||
    jy % 33 === 5 ||
    jy % 33 === 9 ||
    jy % 33 === 13 ||
    jy % 33 === 17 ||
    jy % 33 === 22 ||
    jy % 33 === 26 ||
    jy % 33 === 30
  ) {
    jalaliDaysInMonth[11] = 30;
  }

  let dayCount = jd;
  for (let i = 0; i < jm - 1; i++) {
    dayCount += jalaliDaysInMonth[i];
  }

  const gregorianYear = jy + 621;
  const gregorianDay = dayCount <= 286 ? dayCount + 79 : dayCount - 286;

  let month = 0;
  const gDaysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (isLeapYear(gregorianYear)) gDaysInMonth[1] = 29;

  let remainingDays = gregorianDay;
  while (remainingDays > gDaysInMonth[month]) {
    remainingDays -= gDaysInMonth[month];
    month++;
  }

  return {
    gy: gregorianYear,
    gm: month + 1,
    gd: remainingDays,
  };
}

// —— توابع کمکی ——
function generateRandomDate() {
  const start = new Date(2023, 0, 1); // شروع 1402
  const end = new Date(2024, 11, 31); // پایان 1403
  const randomDate = new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  );

  const { jy, jm, jd } = gregorianToJalali(
    randomDate.getFullYear(),
    randomDate.getMonth() + 1,
    randomDate.getDate()
  );

  return `${jy}/${jm.toString().padStart(2, "0")}/${jd
    .toString()
    .padStart(2, "0")}`;
}

function calculateComingDate(sentDate) {
  const [jy, jm, jd] = sentDate.split("/").map(Number);
  const { gy, gm, gd } = jalaliToGregorian(jy, jm, jd);

  const gregDate = new Date(gy, gm - 1, gd);
  gregDate.setDate(gregDate.getDate() - (4 + Math.floor(Math.random() * 7)));

  const {
    jy: newJy,
    jm: newJm,
    jd: newJd,
  } = gregorianToJalali(
    gregDate.getFullYear(),
    gregDate.getMonth() + 1,
    gregDate.getDate()
  );

  return `${newJy}/${newJm.toString().padStart(2, "0")}/${newJd
    .toString()
    .padStart(2, "0")}`;
}

const generateCode = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

const generateTeeth = () =>
  ["tr", "tl", "br", "bl"]
    .map(
      (pos) =>
        `${pos}=${Array.from(
          { length: Math.floor(Math.random() * 5) + 1 },
          () => Math.floor(Math.random() * 8) + 1
        ).join("")}`
    )
    .join("&");

// —— تولید داده‌ها ——
const orders = Array.from({ length: 100 }, () => {
  const sentDate = generateRandomDate();
  return {
    code: generateCode(),
    doctor: Math.floor(Math.random() * 2) + 1,
    hospital: Math.floor(Math.random() * 2) + 1,
    teeth: generateTeeth(),
    type: ["pfm", "post", "zc", "post npg"][Math.floor(Math.random() * 4)],
    color: ["a2", "a3", "b2", "b3", "d2", "d3"][Math.floor(Math.random() * 6)],
    details: [
      "ترمیم دندان آسیاب",
      "دندان قدامی شکسته",
      "نیاز به ایمپلنت",
      "روکش موقت",
      "پست و کور ضروری",
    ][Math.floor(Math.random() * 5)],
    sentDate: sentDate,
    comingdate: calculateComingDate(sentDate),
    firstName: firstNames[Math.floor(Math.random() * firstNames.length)],
    lastName: lastNames[Math.floor(Math.random() * lastNames.length)],
  };
});

// —— ذخیره فایل ——
fs.writeFileSync("orders_final.json", JSON.stringify(orders, null, 2));
console.log("✅ فایل orders_final.json با موفقیت ایجاد شد");
