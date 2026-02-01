import { useState, useEffect } from "react";
import FilterCheckBox from "./FilterCheckBox";

function FilterBox({
  Text,
  List = ["دکتر1", "دکتر2", "دکتر3", "دکتر4", "دکتر5", "دکتر6", "دکتر7"],
  onSelectionChange, // تابع callback برای دریافت لیست انتخاب‌ها
}) {
  const [selectedItems, setSelectedItems] = useState([]);

  // ارسال لیست انتخاب‌ها به کامپوننت والد هنگام تغییر
  useEffect(() => {
    if (onSelectionChange) {
      onSelectionChange(selectedItems);
    }
  }, [selectedItems, onSelectionChange]);

  return (
    <div className="w-[95%] h-[60%] pb-3 bg-black/30 rounded-xl mt-5 text-xs">
      <p className="text-right mr-3 mb-2 mt-1 text-white">:{Text}</p>
      <div className="overflow-y-scroll scrollbar-hide">
        <label
          dir="rtl"
          className="grid grid-cols-2 justify-items-end pl-3 gap-1 mr-2"
        >
          {List.map((i) => (
            <FilterCheckBox
              key={i}
              text={i}
              setter={setSelectedItems}
              Field={selectedItems}
            />
          ))}
        </label>
      </div>
    </div>
  );
}

export default FilterBox;
