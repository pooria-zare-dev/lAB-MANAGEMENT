function FilterCheckBox({ text = "test", setter, Field }) {
  const handleCheckboxChange = (e) => {
    const isChecked = e.target.checked;
    setter((prev) => {
      if (isChecked) {
        // اضافه کردن به آرایه اگر چک شده باشد
        return [...prev, text];
      } else {
        // حذف از آرایه اگر چک برداشته شود
        return prev.filter((item) => item !== text);
      }
    });
  };

  return (
    <div className="bg-[rgba(139,171,199,0.5)] flex items-center justify-center w-full px-1 mb-1 rounded-sm text-white">
      <input
        type="checkbox"
        name={text}
        className="ml-1"
        onChange={handleCheckboxChange}
        checked={Field.includes(text)}
      />
      {text}
    </div>
  );
}

export default FilterCheckBox;
