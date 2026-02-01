"use client";
import { useEffect, useState } from "react";
import NewSingleReportBox from "./NewSingleReportsBox";
import { useSelector } from "react-redux";
import { toJalaali } from "jalaali-js";
import SingleReportBox from "./SingleReportBox";

function WorkReportPopup({ closeHandler, data, setEditMode }) {
  const [NewReportList, setNewReportList] = useState([]);
  const [Worklist, setWorklist] = useState([]);
  const [TotalPrice, setTotalPrice] = useState(0);
  const UserData = useSelector((state) => state.authReducer);
  const TodaySalary = calculateTotal(NewReportList, Worklist);
  function arrayToQuery(items) {
    return items.map((item) => `${item.name}=${item.Number}`).join("&");
  }
  console.log(`data ine :`, data);

  function calculateTotal(items, prices) {
    console.log(Worklist, NewReportList);
    let total = 0;

    for (const item of items) {
      // پیدا کردن قیمت متناظر با نام آیتم
      const priceItem = prices.find((p) => p.name === item.name);

      if (priceItem) {
        // ضرب تعداد در قیمت و اضافه کردن به مجموع
        total += item.Number * priceItem.price;
      } else {
        console.warn(`قیمتی برای آیتم ${item.name} یافت نشد`);
      }
    }

    return total;
  }
  useEffect(function () {
    async function Fetching() {
      const WorksTypes = await fetch(
        `http://localhost:8000/api/contracts/getallworktypes?date=${data.date}`
      );
      const WorksTypesList = await WorksTypes.json();
      setWorklist(WorksTypesList);
      console.log(WorksTypesList);
    }
    console.log(UserData);
    Fetching();
  }, []);
  return (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#DFE6E9] p-6 rounded-lg shadow-xlm-0 w-[800px] h-[600px] bg-[#DFE6E9] rounded-xl flex justify-center items-center">
      <div
        dir="rtl"
        className="w-[750px] h-[550px] bg-[#DFE6E9] rounded-xl border-4 "
      >
        <div className="flex justify-between items-center mx-5">
          <div className="border-1 m-0 rounded-full text-xs mt-3 px-2 py-1">
            تاریخ : <span>{data.date}</span>
          </div>
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1">
            کد : <span>{UserData.code}</span>
          </div>
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1">
            ثبت شده توسط: <span>{UserData.username}</span>
          </div>
        </div>
        <div className=" w-[100%] flex items-center justify-center mt-2">
          <div
            dir="rtl"
            className="bg-[#2D3436] w-[715px] h-[390px] rounded-xl  mb-2 overflow-y-scroll"
          >
            {Object.keys(data.worksreports).map((item, index) => {
              return (
                <SingleReportBox
                  data={{ number: data.worksreports[item], name: item }}
                  setPrice={setTotalPrice}
                />
              );
            })}
          </div>
        </div>
        <div className="bg-[#2D3436] h-[50px] rounded-xl flex items-center justify-center mx-3">
          <div className="flex items-center w-[100%] justify-between mx-2">
            <div className="bg-[#DFE6E9] rounded-full px-2  w-[300px] text-center">
              مجموع درآمد روز : <span>{TotalPrice}ریال</span>
            </div>
            <div
              className="bg-[#DFE6E9] rounded-full px-2 w-[250px] text-center cursor-pointer"
              onClick={() => {
                setEditMode(1);
                closeHandler();
              }}
            >
              ویرایش
            </div>
            <div
              className="bg-[#DFE6E9] rounded-full px-2 w-[100px] text-center cursor-pointer"
              onClick={closeHandler}
            >
              بازگشت
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WorkReportPopup;
