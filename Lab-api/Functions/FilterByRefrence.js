function filterByReference(referenceObj, dataArray) {
  // ایجاد یک کپی از آرایه ورودی
  let filteredArray = [...dataArray];

  // حلقه بر روی کلیدهای شیء مرجع
  for (const key in referenceObj) {
    if (referenceObj.hasOwnProperty(key)) {
      const values = referenceObj[key];

      // فیلتر کردن بر اساس هر کلید
      filteredArray = filteredArray.filter((item) => {
        // اگر آیتم این خاصیت را نداشت، آن را حذف نمی‌کنیم
        if (!item.hasOwnProperty(key)) return true;

        // اگر مقدار خاصیت در آرایه مقادیر مجاز وجود داشت
        return values.includes(item[key]);
      });
    }
  }

  return filteredArray;
}
module.exports = filterByReference;
