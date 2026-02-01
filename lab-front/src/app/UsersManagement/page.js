"use client";

import { useSelector } from "react-redux";
import CostumBottom from "../../../public/Components/CostumBottom";
import DailyReportPopup from "../../../public/Components/DailyReportPopup";
import FilterBox from "../../../public/Components/FilterBox";
import OrderBox from "../../../public/Components/OrderBox";
import OrderPopUp from "../../../public/Components/OrderPopUp";
import SearchBar from "../../../public/Components/SearchBar";
import SingleUserBox from "../../../public/Components/SingleUserBox";
import UserInfoBox from "../../../public/Components/UserInfoBox";
import UsersPopup from "../../../public/Components/UsersPopup";
import WorkReportBox from "../../../public/Components/WorkReportBox";

function page() {
  const UserData = useSelector((state) => state.authReducer);
  return (
    <div className="w-[100vw] h-[100vh] relative flex items-center justify-center">
      <div>
        {/* <UsersPopup /> */}
        <div className="w-[100%] h-[100vh] flex flex-col items-center justify-center gap-3">
          <div className=" flex items-center justify-center h-[75%] mb-0 w-350">
            <div className="w-[60%] h-[100%] bg-black/25 flex items-center justify-between">
              <div className="w-[100%] h-[100%]  bg-white/40 rounded-3xl flex items-center justify-start flex-col">
                <SearchBar />

                <SingleUserBox />
                <SingleUserBox />
                <SingleUserBox />
              </div>
            </div>
          </div>
          <div className="w-350 h-[6%] m-0 flex justify-center items-center mt-3">
            <div className="w-[60%] h-[100%] flex justify-between items-center">
              <CostumBottom
                Styles={
                  "bg-white bg-[#DFE6E9] rounded-xl text-center w-[20%] h-[70px] flex items-center justify-center "
                }
                text={"برگشت"}
              />
              <CostumBottom
                Styles={
                  "bg-white bg-[#DFE6E9] rounded-xl text-center w-[20%] h-[70px] flex items-center justify-center "
                }
                text={"اضافه کردن کاربر"}
              />
              <UserInfoBox
                UserName={UserData.username}
                Styles={"w-[55%] h-[70px] rounded-xl"}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
