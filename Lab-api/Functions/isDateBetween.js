const ShamsiToDays = require("./ShamsiToDays");

function isDateBetween(DateToCheck, StartDate, EndDate) {
  // تبدیل تمام تاریخ‌ها به تعداد روز از مبدا 1300
  const daysToCheck = ShamsiToDays(DateToCheck);
  const daysStart = ShamsiToDays(StartDate);
  const daysEnd = ShamsiToDays(EndDate);
  console.log(
    `daysToCheck : ${daysToCheck} , daysStart:${daysStart} , daysEnd:${daysEnd}`
  );
  // بررسی آیا تاریخ مورد نظر در بازه قرار دارد
  return daysToCheck >= daysStart && daysToCheck <= daysEnd;
}
module.exports = isDateBetween;
