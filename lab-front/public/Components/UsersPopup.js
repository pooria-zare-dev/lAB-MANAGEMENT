import Image from "next/image";
import NewUserInput from "./NewUserInput";
import CostumBottom from "./CostumBottom";

function UsersPopup() {
  return (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#DFE6E9] p-6 rounded-lg shadow-xlm-0 w-[800px] h-[500px] bg-[#DFE6E9] rounded-xl flex justify-center items-center">
      <div
        dir="rtl"
        className="w-[750px] h-[450px] bg-[#DFE6E9] rounded-xl border-4 "
      >
        <div className="flex justify-center items-center bg-[#2D3436] h-[80px] rounded-xl mx-5 mt-5 text-center text-white text-2xl">
          ثبت کارمند جدید
        </div>
        <div className=" w-[100%] flex items-center justify-center mt-2">
          <div
            dir="rtl"
            className="bg-[#2D3436] w-[100%] h-[250px] rounded-xl mx-5 mb-2"
          >
            <div className="mt-3">
              <div className="h-[100%] mx-3 flex items-center justify-between">
                <div className="bg-[#DFE6E9] rounded-full w-[180px] text-center h-[40px] flex items-center justify-center">
                  <span>
                    نوع کاربر : <span>کارمند</span>
                  </span>
                </div>
                <div className="bg-[#DFE6E9] rounded-full w-[180px] text-center h-[40px] flex items-center justify-center">
                  <span>
                    کد کاربر : <span>06</span>
                  </span>
                </div>
              </div>
              <div className="mx-3 ">
                <div className="mt-3 flex items-center justify-center w-[100%]">
                  <NewUserInput text="نام کاربری :" />
                </div>
                <div className="mt-3 flex items-center justify-center  w-[100%]">
                  <NewUserInput text="رمز عبور:" />
                </div>
                <div className="mt-3 flex items-center justify-center  w-[100%]">
                  <NewUserInput text="تکرار رمز عبور :" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#2D3436] h-[50px] rounded-xl flex items-center justify-center mx-5">
          <div className="flex items-center w-[100%] justify-between mx-2">
            <div className="bg-[#DFE6E9] rounded-full px-2  w-[80%] text-center">
              <CostumBottom text={"ثبت"} />
            </div>
            <CostumBottom
              text="بازگشت"
              Styles="bg-[#DFE6E9] rounded-full px-2 w-[17%] text-center"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default UsersPopup;
