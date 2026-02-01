function DataQueryToData(queryString) {
  const result = {};
  const array = [];
  let i = 0;
  // تقسیم رشته به جفت‌های کلید-مقدار
  const pairs = queryString.split("&");

  for (const pair of pairs) {
    // تقسیم هر جفت به کلید و مقدار
    const [key, value] = pair.split("=");

    // تبدیل مقدار به عدد و ذخیره در شیء نتیجه
    result[key] = Number(value);

    // اگر تبدیل به عدد ناموفق بود (NaN)، مقدار اصلی را نگه دارید
    if (isNaN(result[key])) {
      result[key] = value;
    }
  }
  console.log("array is :", result.length);
  return result;
}
module.exports = DataQueryToData;
