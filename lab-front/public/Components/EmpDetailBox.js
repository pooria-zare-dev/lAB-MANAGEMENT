"use client";
import Image from "next/image";
function EmpDetailBox({ name, code, onclick }) {
  return (
    <div
      className="bg-black/25 rounded-full w-[95%] h-[10%] mt-2 flex items-center justify-between px-4"
      dir="rtl"
    >
      <div className="h-[80%] aspect-square relative">
        <Image src="/Images/icons/employee.png" alt="Emp icon" fill />
      </div>
      <div className="bg-white/25 w-[25%] h-[80%] mx-2 px-3 rounded-full flex items-center">
        <span>اسم : {name}</span>
      </div>
      <div className="bg-white/25 w-[10%] h-[80%] mx-2 px-3 rounded-full flex items-center">
        <span>کد : {code}</span>
      </div>
      <div
        className="bg-[#3e92cc]/25 w-[25%] h-[80%] mx-2 px-3 rounded-full flex items-center justify-center cursor-pointer"
        onClick={onclick}
      >
        <span>مشاهده جزییات</span>
      </div>
    </div>
  );
}

export default EmpDetailBox;
