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

function page() {
  const [UsersReports, setUsersReports] = useState([]);
  const [OpenDetail, setOpenDetail] = useState(0);
  const [OpenAndEdit, setOpenAndEdit] = useState(0);
  const [NewReportPopOpen, setNewReportPopOpen] = useState(0);
  const [isLoading, setisLoading] = useState(1);
  const [Data, setData] = useState({});
  const UserData = useSelector((state) => state.authReducer);
  const Router = useRouter();
  async function Fetching() {
    const data = await fetch(`http://localhost:8000/api/reports/user/${2}`);
    const res = await data.json();
    console.log(res);
    setUsersReports(res);
    setisLoading(0);
  }
  useEffect(function () {
    Fetching();
  }, []);
  function WorkReportHandler() {
    setOpenDetail((i) => (!i ? 1 : 0));
    console.log("an");
  }
  function NewReportHandler() {
    // setNewReportPopOpen((i) => (i ? 1 : 0));
    setOpenDetail(0);
  }
  return (
    <div className="w-[100vw] h-[100vh] relative flex items-center justify-center">
      <div>
        {OpenDetail && (
          <WorkReportPopup
            closeHandler={WorkReportHandler}
            data={Data}
            setEditMode={setOpenAndEdit}
          />
        )}
        {OpenAndEdit && (
          <WorkReportEditPopUp
            closeHandler={() => {
              setOpenAndEdit(0);
            }}
            data={Data}
            ExitEditMode={setOpenAndEdit}
          />
        )}
        {NewReportPopOpen && (
          <NewWorkReportPopup
            closeHandler={() => setNewReportPopOpen(0)}
            Refresh={Fetching}
          />
        )}
        <div className="w-[100%] h-[100vh] flex flex-col items-center justify-center gap-3">
          <div className=" flex items-center justify-center h-[75%] mb-0 w-350">
            <div className="w-[60%] h-[100%] bg-black/25 flex items-center justify-between">
              <div className="w-[67%] h-[100%]  bg-white/40 rounded-3xl flex items-center justify-start flex-col">
                {UsersReports.map((i) => (
                  <WorkReportBox
                    key={i.date}
                    data={i}
                    onclick={WorkReportHandler}
                    dataSet={setData}
                  />
                ))}
              </div>
              <div className="w-[31%] flex flex-col items-center h-[100%] bg-white/40 rounded-3xl">
                <div className="bg-black/30 mt-3 w-[95%] pb-8  rounded-xl text-white h-10">
                  <p className="text-center mt-2 text-xl">فیلتر ها</p>
                </div>
                <FilterBox />

                <CostumBottom
                  Styles="bg-black/30 mt-3 w-[95%] pt-1  rounded-xl text-white h-10 text-center mt-2 text-xl mt-25"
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
              <CostumBottom
                Styles={
                  " rounded-xl bg-[#DFE6E9] text-center w-[20%] h-[70px] flex items-center justify-center cursor-pointer"
                }
                text={"ثبت کار جدید"}
                onclick={() => setNewReportPopOpen(1)}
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
