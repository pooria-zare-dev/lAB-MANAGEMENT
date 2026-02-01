"use client";
import { useEffect, useState } from "react";
import CostumBottom from "../../../public/Components/CostumBottom";

import UserInfoBox from "../../../public/Components/UserInfoBox";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";

function page() {
  const [LabReports, setLabReports] = useState({});
  const [isLoading, setisLoading] = useState(true);
  const [Year, setYear] = useState(1403);
  const [Month, setMonth] = useState(5);
  const UserData = useSelector((state) => state.authReducer);
  const Router = useRouter();
  // async function GetUserMonthlyReport(user, month, year) {
  //   const Res = await fetch(
  //     `http://localhost:8000/api/Reports/CalculateUser?UserCode=${user}&Year=${year}&Month=${month}`
  //   );
  //   const Data = await Res.json();
  //   setLabReports(Data);
  // }
  async function GetUserMonthlyReport(month, year) {
    try {
      setisLoading(true);
      const res = await fetch(
        `http://localhost:8000/api/orders/calculate?Date=${year}/${month}/1`
      );
      const data = await res.json();
      console.log(data);
      setLabReports(data);
    } catch (error) {
      console.error("Error fetching user report:", error);
    } finally {
      setisLoading(false);
    }
  }

  return (
    <div className="w-[100vw] h-[100vh] relative flex items-center justify-center">
      <div>
        <div className="w-[100%] h-[100vh] flex flex-col items-center justify-center gap-3">
          <div className=" flex items-center justify-center h-[75%] mb-0 w-350">
            <div className="w-[60%] h-[100%] bg-black/25 flex items-center justify-between">
              <div className="w-[67%] h-[100%] bg-white/40 rounded-3xl flex items-center justify-start flex-col">
                {!isLoading && (
                  <div className="m-0 w-[95%] overflow-y-scroll">
                    {Object.entries(LabReports["divided by hospitals"]).map(
                      ([name, hospitalData]) => (
                        <div
                          dir="rtl"
                          key={name}
                          className="flex flex-col items-center justify-between bg-black/25 rounded-2xl px-4 py-3 w-[100%] my-3 text-xs "
                        >
                          <p className="bg-[rgba(139,171,199,0.5)] rounded-full px-4 py-2 mb-2 font-bold">
                            {name}
                          </p>

                          <div className="w-full grid overflow-y-scroll grid-cols-2 gap-2">
                            {Object.entries(hospitalData).map(
                              ([WorkName, WorkDetail]) => {
                                if (WorkName !== "Price") {
                                  return (
                                    <div
                                      key={WorkName}
                                      className="bg-[rgba(139,171,199,0.3)] rounded-xl p-3 flex justify-between items-center"
                                    >
                                      <span className="font-medium">
                                        اسم: {WorkName}
                                      </span>
                                      <span className="bg-[rgba(139,171,199,0.5)] rounded-full px-3 py-1">
                                        تعداد: {WorkDetail}
                                      </span>
                                    </div>
                                  );
                                } else {
                                  return (
                                    <div
                                      key={WorkName}
                                      className="bg-[rgba(139,171,199,0.3)] rounded-xl p-3 flex justify-between items-center col-span-full"
                                    >
                                      <span className="font-medium">
                                        مجموع هزینه:
                                      </span>
                                      <span className="bg-[rgba(139,171,199,0.5)] rounded-full px-3 py-1">
                                        {WorkDetail} ریال
                                      </span>
                                    </div>
                                  );
                                }
                              }
                            )}
                          </div>
                        </div>
                      )
                    )}

                    <div className="mt-6 h-[25%] overflow-y-scroll">
                      <p className="bg-[rgba(139,171,199,0.5)] rounded-full px-4 py-2 mb-4 font-bold text-xs text-center">
                        مجموع
                      </p>
                      <div className="w-full grid grid-cols-2 gap-2">
                        {Object.entries(LabReports["all data"]).map(
                          ([name, detail]) => (
                            <div
                              key={name}
                              className="bg-[rgba(139,171,199,0.3)] rounded-xl p-1 flex justify-between items-center"
                            >
                              <span className="text-xs">اسم: {name}</span>
                              <span className="bg-[rgba(139,171,199,0.5)] rounded-full px-3 py-1">
                                تعداد: {detail}
                              </span>
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    <div className="bg-[rgba(139,171,199,0.5)] rounded-full px-4 py-2 text-center font-bold mt-4">
                      مجموع درآمد در این ماه : {LabReports["whole month"]} ریال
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
                  onclick={() => GetUserMonthlyReport(Month, Year)}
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
