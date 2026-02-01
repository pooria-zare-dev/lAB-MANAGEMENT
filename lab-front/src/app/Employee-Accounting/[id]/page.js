"use client";
import { useEffect, useState } from "react";
import CostumBottom from "../../../../public/Components/CostumBottom";
import DailyReportPopup from "../../../../public/Components/DailyReportPopup";
import FilterBox from "../../../../public/Components/FilterBox";
import NewWorkReportPopup from "../../../../public/Components/NewWorkReportPopup";
import OrderBox from "../../../../public/Components/OrderBox";
import OrderPopUp from "../../../../public/Components/OrderPopUp";
import SearchBar from "../../../../public/Components/SearchBar";
import UserInfoBox from "../../../../public/Components/UserInfoBox";
import WorkReportBox from "../../../../public/Components/WorkReportBox";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import WorkReportPopup from "../../../../public/Components/WorkReportPopup";
import WorkReportEditPopUp from "../../../../public/Components/WorkReportEditPopUp";
import EmpDetailBox from "../../../../public/Components/EmpDetailBox";
import ShamsiDatePicker from "../../../../public/Components/ShamsiDatePicker";
import React from "react";
function page({ params }) {
  console.log(params, "inam paramse");
  const [UserReports, setUserReports] = useState({});
  const [isLoading, setisLoading] = useState(true);
  const [Year, setYear] = useState(0);
  const [Month, setMonth] = useState(0);
  const UserData = useSelector((state) => state.authReducer);
  const Router = useRouter();
  // async function GetUserMonthlyReport(user, month, year) {
  //   const Res = await fetch(
  //     `http://localhost:8000/api/Reports/CalculateUser?UserCode=${user}&Year=${year}&Month=${month}`
  //   );
  //   const Data = await Res.json();
  //   setUserReports(Data);
  // }
  async function GetUserMonthlyReport(user, month, year) {
    try {
      setisLoading(true);
      const res = await fetch(
        `http://localhost:8000/api/Reports/CalculateUser?UserCode=${user}&Year=${year}&Month=${month}`
      );
      const data = await res.json();
      console.log(data);
      setUserReports(data);
    } catch (error) {
      console.error("Error fetching user report:", error);
    } finally {
      setisLoading(false);
    }
  }
  const resolvedParams = React.use(params);
  const Id = resolvedParams.id;
  return (
    <div className="w-[100vw] h-[100vh] relative flex items-center justify-center">
      <div>
        <div className="w-[100%] h-[100vh] flex flex-col items-center justify-center gap-3">
          <div className=" flex items-center justify-center h-[75%] mb-0 w-350">
            <div className="w-[60%] h-[100%] bg-black/25 flex items-center justify-between">
              <div className="w-[67%] h-[100%]  bg-white/40 rounded-3xl flex items-center justify-start flex-col">
                {!isLoading && (
                  <div className="m-0 w-[95%] ">
                    {Object.entries(UserReports.items).map(
                      ([name, details]) => (
                        <div
                          dir="rtl"
                          key={name}
                          className="flex items-center justify-between bg-black/25 rounded-full px-2 py-2 w-[100%] my-3 text-xs"
                        >
                          <p className="bg-[rgba(139,171,199,0.5)] rounded-full px-2 py-1">
                            {name}
                          </p>
                          <p className="bg-[rgba(139,171,199,0.5)] rounded-full px-2 py-1">
                            تعداد: {details.quantity}
                          </p>
                          <p className="bg-[rgba(139,171,199,0.5)] rounded-full px-2 py-1">
                            قیمت واحد: {details.unitPrice} ریال
                          </p>
                          <p className="bg-[rgba(139,171,199,0.5)] rounded-full px-2 py-1">
                            جمع کل: {details.total} ریال
                          </p>
                        </div>
                      )
                    )}
                    <div className="bg-[rgba(139,171,199,0.5)] rounded-full px-2 py-1 text-center">
                      مجموع درآمد در این ماه : {UserReports.total} ریال
                    </div>
                  </div>
                )}
              </div>
              <div className="w-[31%] flex flex-col items-center h-[100%] bg-white/40 rounded-3xl">
                <div className="bg-black/30 mt-3 w-[95%] pb-8  rounded-xl text-white h-10">
                  <p className="text-center mt-2 text-xl">فیلتر ها</p>
                </div>
                <div
                  className="w-[95%] flex w-[95%] m-0 flex center justify-between bg-black/30 rounded-xl mt-2  pb-2 text-xs text-white text-center "
                  dir="rtl"
                >
                  <span className="text-center my-1 mr-2">سال :</span>

                  <input
                    type="number"
                    className="text-xs bg-[rgba(139,171,199,0.5)] text-center my-1 ml-2 rounded-xl h-[100%]"
                    value={Year}
                    onChange={(e) => setYear(e.target.value)}
                  />
                </div>
                <div
                  className="w-[95%] flex m-0 flex center justify-between bg-black/30 rounded-xl mt-2  pb-2  text-xs text-white text-center "
                  dir="rtl"
                >
                  <span className="text-center my-1 mr-2">ماه:</span>
                  <input
                    type="number"
                    className="text-xs bg-[rgba(139,171,199,0.5)] text-center my-1 ml-2 rounded-xl h-[100%]"
                    value={Month}
                    onChange={(e) => setMonth(e.target.value)}
                  />
                </div>
                <CostumBottom
                  onclick={() => GetUserMonthlyReport(Id, Month, Year)}
                  Styles="bg-black/30 mt-3 w-[95%] pt-1  rounded-xl text-white h-10 text-center mt-2 text-xl mb-4 cursor-pointer"
                  text={"اعمال فیلتر"}
                />
              </div>
            </div>
          </div>
          <div className="w-350 h-[6%] m-0 flex justify-center items-center mt-3">
            <div className="w-[60%] h-[100%] flex justify-between items-center">
              <CostumBottom
                Styles={
                  "  rounded-xl bg-[#DFE6E9] text-center w-[20%] h-[70px] flex items-center justify-center cursor-pointer"
                }
                text={"برگشت"}
                onclick={() => {
                  Router.back();
                }}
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
