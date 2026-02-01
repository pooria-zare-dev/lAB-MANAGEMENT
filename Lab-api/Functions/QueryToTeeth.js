function QueryToTeeth(dataString) {
  // شیء اولیه با آرایه‌های پر از صفر
  const result = {
    tr: [0, 0, 0, 0, 0, 0, 0, 0],
    tl: [0, 0, 0, 0, 0, 0, 0, 0],
    br: [0, 0, 0, 0, 0, 0, 0, 0],
    bl: [0, 0, 0, 0, 0, 0, 0, 0],
  };

  // اگر رشته خالی بود، همان شیء اولیه را برگردان
  if (!dataString) return result;

  // تقسیم رشته به جفت‌های کلید=مقدار
  const pairs = dataString.split("&");

  for (const pair of pairs) {
    const [key, valueStr] = pair.split("=");

    // اگر مقدار خالی بود (مثلاً `tr=`)، از آن صرف‌نظر کن
    if (!valueStr) continue;

    // اعداد را به صورت رشته جدا کرده و به عدد تبدیل کن
    const numbers = valueStr.split("").map(Number);

    // برای هر عدد، اندیس مربوطه در آرایه را ۱ کن
    numbers.forEach((num) => {
      if (num >= 1 && num <= 8) {
        // فقط اعداد ۱ تا ۸ معتبرند
        result[key][num - 1] = 1; // چون اندیس آرایه از ۰ شروع می‌شود
      }
    });
  }

  return result;
}
const Data = "tr=12345&tl=1234&br=1234&bl=453";
// QueryToTeeth(Data);
module.exports = QueryToTeeth;
