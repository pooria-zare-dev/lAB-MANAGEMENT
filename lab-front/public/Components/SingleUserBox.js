import Image from "next/image";

function SingleUserBox() {
  return (
    <div
      dir="rtl"
      className="bg-black/25 w-[96%] h-[70px] rounded-full mt-5 flex items-center justify-between"
    >
      <div className="flex items-center justify-between w-[100%] mx-5">
        <div className="bg-[#DFE6E9] w-[85%] h-[40px] rounded-full flex items-center justify-between px-10">
          <span>
            کد : <span>01</span>
          </span>
          <span>
            نام کاربری : <span>pooria_zare</span>
          </span>
        </div>
        <div className="bg-[#DFE6E9] h-[40px] w-[50px] flex items-center justify-center rounded-full m-0">
          <Image
            src="/Images/icons/edit.png"
            width={30}
            height={30}
            alt="edit"
          />
        </div>
        <div className="bg-[#DFE6E9] h-[40px] w-[50px] flex items-center justify-center rounded-full m-0">
          <Image
            src="/Images/icons/delete.png"
            width={30}
            height={30}
            alt="edit"
          />
        </div>
      </div>
    </div>
  );
}

export default SingleUserBox;
