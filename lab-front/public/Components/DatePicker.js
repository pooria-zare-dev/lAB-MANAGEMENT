import { useState, useEffect } from "react";

function DatePicker({ currentDate = "00/00/00", setDay, setMonth, setYear }) {
  const [currentYear, currentMonth, currentDay] = currentDate.split("/");
  const [day, setLocalDay] = useState(currentDay);
  const [month, setLocalMonth] = useState(currentMonth);
  const [year, setLocalYear] = useState(currentYear);
  const [isValid, setIsValid] = useState({
    day: true,
    month: true,
    year: true,
  });

  // اعتبارسنجی روز
  const validateDay = (value) => {
    const dayNum = parseInt(value);
    if (isNaN(dayNum)) return false;

    if (month) {
      const monthNum = parseInt(month);
      if (monthNum >= 1 && monthNum <= 6) return dayNum <= 31;
      if (monthNum >= 7 && monthNum <= 11) return dayNum <= 30;
      if (monthNum === 12) {
        const isLeapYear = parseInt(year) % 4 === 3;
        return isLeapYear ? dayNum <= 30 : dayNum <= 29;
      }
    }
    return dayNum >= 1 && dayNum <= 31;
  };

  // اعتبارسنجی ماه
  const validateMonth = (value) => {
    const monthNum = parseInt(value);
    return !isNaN(monthNum) && monthNum >= 1 && monthNum <= 12;
  };

  // اعتبارسنجی سال
  const validateYear = (value) => {
    const yearNum = parseInt(value);
    return !isNaN(yearNum) && yearNum >= 1300 && yearNum <= 1500;
  };

  // اعتبارسنجی هنگام تغییر مقادیر
  useEffect(() => {
    setIsValid({
      day: validateDay(day),
      month: validateMonth(month),
      year: validateYear(year),
    });

    if (validateDay(day) && validateMonth(month) && validateYear(year)) {
      setDay(day);
      setMonth(month);
      setYear(year);
    }
  }, [day, month, year]);

  // فرمت‌دهی ورودی‌ها به صورت فارسی و جلوگیری از ورود کاراکترهای غیرعدد
  const handleInputChange = (e, setter) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    setter(value);
  };

  return (
    <div className="flex items-center">
      <span className="ml-2">روز:</span>
      <input
        className={`w-10 border rounded px-1 mx-1 ${
          !isValid.day ? "bg-red-100" : ""
        }`}
        value={day}
        onChange={(e) => handleInputChange(e, setLocalDay)}
        maxLength={2}
      />
      <span className="ml-1">ماه:</span>
      <input
        className={`w-10 border rounded px-1 mx-1 ${
          !isValid.month ? "bg-red-100" : ""
        }`}
        value={month}
        onChange={(e) => handleInputChange(e, setLocalMonth)}
        maxLength={2}
      />
      <span className="ml-1">سال:</span>
      <input
        className={`w-14 border rounded px-1 mx-1 ${
          !isValid.year ? "bg-red-100" : ""
        }`}
        value={year}
        onChange={(e) => handleInputChange(e, setLocalYear)}
        maxLength={4}
      />
    </div>
  );
}

export default DatePicker;
