function ShamsiToDays(jalaliDate) {
  // جدول تعداد روزهای هر ماه شمسی (سال عادی)
  const jalaliMonthDays = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 29];

  // جدول تعداد روزهای هر ماه شمسی (سال کبیسه)
  const jalaliMonthDaysLeap = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 30];

  // جدا کردن روز، ماه و سال از رشته ورودی
  const [year, month, day] = jalaliDate.split("/").map(Number);

  // بررسی کبیسه بودن سال (سال شمسی کبیسه است اگر باقیمانده تقسیم آن بر 33 برابر با 1، 5، 9، 13، 17، 22، 26 یا 30 باشد)
  const isLeapYear = [1, 5, 9, 13, 17, 22, 26, 30].includes(year % 33);

  // انتخاب جدول مناسب بر اساس کبیسه بودن یا نبودن سال
  const monthDays = isLeapYear ? jalaliMonthDaysLeap : jalaliMonthDays;

  // محاسبه تعداد روزهای سال‌های کامل
  const fullYears = year - 1300;
  let totalDays = fullYears * 365;

  // اضافه کردن روزهای سال‌های کبیسه (هر 33 سال حدود 8 سال کبیسه است)
  const leapYears =
    Math.floor((year - 1300) / 33) * 8 +
    [1, 5, 9, 13, 17, 22, 26, 30].filter((y) => y <= (year - 1300) % 33).length;

  totalDays += leapYears;

  // اضافه کردن روزهای ماه‌های کامل قبل از ماه جاری
  for (let i = 0; i < month - 1; i++) {
    totalDays += monthDays[i];
  }

  // اضافه کردن روزهای ماه جاری
  totalDays += day;

  return totalDays;
}
module.exports = ShamsiToDays;
