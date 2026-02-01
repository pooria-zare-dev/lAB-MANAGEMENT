import React from "react";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

function ShamsiDatePicker({ value, onChange, currentDate, Style = null }) {
  function convertDateNumbers(date, toPersian = true) {
    if (!date) return "";

    // تعریف کاراکترهای عددی
    const persianNumbers = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
    const englishNumbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

    // تعیین جهت تبدیل
    const fromNumbers = toPersian ? englishNumbers : persianNumbers;
    const toNumbers = toPersian ? persianNumbers : englishNumbers;

    // تبدیل هر کاراکتر
    return date
      .toString()
      .split("")
      .map((char) => {
        const index = fromNumbers.indexOf(char);
        return index !== -1 ? toNumbers[index] : char;
      })
      .join("");
  }
  const now = convertDateNumbers(currentDate);
  console.log(`the value :${now}`);
  return (
    <div>
      <DatePicker
        value={now}
        onChange={(date) => {
          onChange(date);
          console.log("date ine :", date);
        }}
        calendar={persian}
        locale={persian_fa}
        inputClass=""
        containerClassName={
          !Style
            ? "text-xs bg-[rgba(139,171,199,0.5)] text-center my-1 ml-2 rounded-xl h-[10px]"
            : Style
        }
        calendarPosition="bottom-right"
      />
    </div>
  );
}

export default ShamsiDatePicker;
