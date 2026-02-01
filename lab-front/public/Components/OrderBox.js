"useclient";
import Image from "next/image";

function OrderBox({ Code, Patient, Name, onClickFunction, onEdit }) {
  return (
    <div
      dir="rtl"
      className=" flex w-[97%] m-1 h-[50px] bg-black/25 rounded-full items-center justify-center gap-2 p-2"
    >
      <div
        dir="rtl"
        className="bg-[#DFE6E9] grid grid-cols-3 h-[30px] w-[80%] rounded-full p-1 mr-1/2 text-[#707070] font-bold cursor-pointer"
        onClick={onClickFunction}
      >
        <div className="mr-3 text-sm">{Code}</div>
        <div className="ml-3 text-sm">{Patient}</div>
        <div className="ml-3 text-sm">{Name}</div>
      </div>
      <div
        className="bg-[#DFE6E9] h-[30px] w-[30px] rounded-full flex items-center justify-center cursor-pointer"
        onClick={() => onEdit()}
      >
        <Image src="/Images/icons/edit.png" width={20} height={20} alt="edit" />
      </div>
      <div className="bg-[#DFE6E9] h-[30px] w-[30px] rounded-full flex items-center justify-center cursor-pointer">
        <Image
          src="/Images/icons/delete.png"
          width={20}
          height={20}
          alt="delete"
        />
      </div>
    </div>
  );
}

export default OrderBox;
