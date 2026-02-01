"use client";
import { useEffect, useState } from "react";
import NewSingleReportBox from "./NewSingleReportsBox";
import { useSelector } from "react-redux";
import { toJalaali } from "jalaali-js";
import SingleReportBoxEdit from "./SingleReportBoxEdit";

function WorkReportEditPopUp({ closeHandler, data }) {
  const [NewReportList, setNewReportList] = useState(DataToList(data));
  const [Worklist, setWorklist] = useState([]);
  const UserData = useSelector((state) => state.authReducer);
  const TodaySalary = calculateTotal(NewReportList, Worklist);
  function arrayToQuery(items) {
    return items.map((item) => `${item.name}=${item.Number}`).join("&");
  }
  function arrayToQuery(items) {
    return items.map((item) => `${item.name}=${item.Number}`).join("&");
  }

  // متد اصلی آپدیت
  async function SubmitHandler() {
    try {
      const worksreports = arrayToQuery(NewReportList);
      const reportData = {
        date: data.date,
        usercode: UserData.code,
        worksreports,
      };

      const response = await fetch("http://localhost:8000/api/reports/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reportData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "خطا در آپدیت گزارش");
      }

      alert("گزارش با موفقیت آپدیت شد!");
      closeHandler();
    } catch (error) {
      alert(`خطا: ${error.message}`);
    }
  }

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
  function DataToList(Val) {
    const NewList = Object.keys(Val.worksreports).map((item, index) => ({
      name: item,
      Number: Val.worksreports[item],
    }));
    console.log("new List is :", NewList);
    return NewList;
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
    DataToList(data);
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
            کد : <span>{data.date}</span>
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
            {NewReportList.map((item, index) => {
              return (
                <SingleReportBoxEdit
                  Delete={setNewReportList}
                  key={index}
                  index={index}
                  List={Worklist}
                  data={item}
                  value={{ name: item.name, count: item.Number || 0 }}
                  setReportsList={(i) => {
                    setNewReportList((prev) => {
                      console.log(prev);
                      return !prev.map((pitem) => pitem.name).includes(i.name)
                        ? prev.map((it, ind) =>
                            ind === index ? { ...i } : { ...it }
                          )
                        : prev.map((it, ind) =>
                            ind === index ? { ...i } : { ...it }
                          );
                    });
                  }}
                  reportslist={NewReportList[index]}
                  fullreportlist={NewReportList}
                />
              );
            })}
            <div
              className="w-[90%] h-[30px] rounded-full bg-[#DFE6E9] mr-9 text-center mt-3 mb-3"
              onClick={() => {
                setNewReportList((i) => [...i, {}]);
              }}
            >
              add
            </div>
          </div>
        </div>
        <div className="bg-[#2D3436] h-[50px] rounded-xl flex items-center justify-center mx-3">
          <div className="flex items-center w-[100%] justify-between mx-2">
            <div className="bg-[#DFE6E9] rounded-full px-2  w-[300px] text-center">
              مجموع درآمد روز : <span>{TodaySalary}ریال</span>
            </div>
            <div
              className="bg-[#DFE6E9] rounded-full px-2 w-[250px] text-center cursor-pointer"
              onClick={() => SubmitHandler(data)}
            >
              ثبت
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

export default WorkReportEditPopUp;
