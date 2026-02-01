"use client";
import { useEffect, useState } from "react";
import CostumBottom from "../../../public/Components/CostumBottom";
import DailyReportPopup from "../../../public/Components/DailyReportPopup";
import FilterBox from "../../../public/Components/FilterBox";
import NewWorkReportPopup from "../../../public/Components/NewWorkReportPopup";
import OrderBox from "../../../public/Components/OrderBox";
import OrderPopUp from "../../../public/Components/OrderPopUp";
import SearchBar from "../../../public/Components/SearchBar";
import UserInfoBox from "../../../public/Components/UserInfoBox";
import WorkReportBox from "../../../public/Components/WorkReportBox";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import WorkReportPopup from "../../../public/Components/WorkReportPopup";
import WorkReportEditPopUp from "../../../public/Components/WorkReportEditPopUp";
import EmpDetailBox from "../../../public/Components/EmpDetailBox";
function page() {
  const [UsersReports, setUsersReports] = useState([]);

  const UserData = useSelector((state) => state.authReducer);
  const Router = useRouter();
  useEffect(function () {
    async function Fetching() {
      const data = await fetch(
        "http://localhost:8000/api/Users/all?admin=true"
      );
      const res = await data.json();
      console.log(res);
      setUsersReports(res);
      return res;
    }
    Fetching();
  }, []);
  return (
    <div className="w-[100vw] h-[100vh] relative flex items-center justify-center">
      <div>
        <div className="w-[100%] h-[100vh] flex flex-col items-center justify-center gap-3">
          <div className=" flex items-center justify-center h-[75%] mb-0 w-350">
            <div className="w-[60%] h-[100%] bg-black/25 flex items-center justify-between">
              <div className="w-[100%] h-[100%] bg-white/40 rounded-3xl flex items-center justify-start flex-col">
                {UsersReports.map((i) => (
                  <EmpDetailBox
                    key={i.code}
                    code={i.code}
                    name={`${i.name} ${i.lastname}`}
                    onclick={() => {
                      Router.push(
                        `/Employee-Management/${
                          i.code
                        }?userData=${encodeURIComponent(JSON.stringify(i))}`
                      );
                    }}
                  />
                ))}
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
