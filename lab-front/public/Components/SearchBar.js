"use client";
import Image from "next/image";
import CostumBottom from "./CostumBottom";

function SearchBar({ OnClick, Value, setter }) {
  return (
    <div dir="rtl" className="flex items-center justify-center w-[96%] mb-5">
      {/* <div className="w-[85%] h-[30px] bg-black/25 mt-2 rounded-full">
      </div> */}
      <div className="w-[85%] h-[30px] bg-black/25 mt-2 pr-2 rounded-full flex items-center justify-start">
        <Image
          src={"/Images/icons/loupe.png"}
          width={25}
          height={25}
          alt="search"
        />
        <input
          dir="rtl"
          className="w-[100%] h-[30px] rounded-full"
          value={Value}
          onChange={(e) => setter(e.target.value)}
        />
      </div>
      <CostumBottom
        OnClick={OnClick}
        text={"جست و جو"}
        Styles={
          "bg-[rgba(139,171,199,0.7)] px-2 rounded-full h-[30px] mt-2 mr-1 text-xs grow text-bold text-center pt-1 cursor-pointer"
        }
      />
    </div>
  );
}

export default SearchBar;
