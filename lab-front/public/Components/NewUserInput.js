function NewUserInput({ text }) {
  return (
    <div
      dir="rtl"
      className="bg-[#DFE6E9] rounded-full h-[40px] w-[100%] flex items-center justify-between px-5"
    >
      <div className="">
        <span>{text}</span>
      </div>
      <input
        dir="ltr"
        className="bg-[#2D3436] text-white pl-2 rounded-full h-[20px] w-[60%]"
      />
    </div>
  );
}

export default NewUserInput;
