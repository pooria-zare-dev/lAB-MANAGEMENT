"useclient";
import Image from "next/image";
import ToothNumbers from "./ToothNumbers";
import { useEffect } from "react";

function OrderPopUp({ closeHandler, data, forEdit, setData, editFlag }) {
  const CodeForFetch = data.code;
  console.log(CodeForFetch);
  useEffect(
    function Refresh() {
      async function Fetching() {
        const newData = await fetch(
          `http://localhost:8000/api/orders/${data.code}`,
        );
        const res = await newData.json();
        setData(...res);
      }
      Fetching();
    },
    [editFlag],
  );
  return (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#DFE6E9] p-6 rounded-lg shadow-xlm-0 w-[800px] h-[600px] flex justify-center items-center">
      <div
        dir="rtl"
        className="w-[750px] h-[550px] bg-[#DFE6E9] rounded-xl border-4 "
      >
        <Image
          onClick={closeHandler}
          src={"/Images/closebutton.png"}
          alt="close"
          height={15}
          width={15}
          className="absolute top-2 right-2"
        />
        <div className="flex justify-start items-start">
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1">
            تاریخ : <span>{data.comingdate}</span>
          </div>
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1">
            کد : <span>{data.code}</span>
          </div>
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1">
            نام بیمار : <span>{`${data.firstName} ${data.lastName}`}</span>
          </div>
        </div>
        <div className="flex justify-start items-start">
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1">
            درمانگاه : <span>{data.hospital.name}</span>
          </div>
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1">
            دکتر : <span>{data.doctor.name}</span>
          </div>
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1">
            وضعیت ارسال :{" "}
            <span>
              {data.sentDate === "notSent" ? "ارسال نشده" : data.sentDate}
            </span>
          </div>
        </div>
        <div className=" w-[100%] flex items-center justify-center mt-2">
          <div
            dir="rtl"
            className="bg-[#2D3436] w-[715px] h-[390px] rounded-xl  mb-2"
          >
            <div className="flex mt-5 mx-5 items-center justify-between ">
              <div className="bg-[#DFE6E9] rounded-full px-4 py-2 w-[300px] text-center">
                نوع کار :<span>{data.type}</span>
              </div>
              <div className="bg-[#DFE6E9] rounded-full px-4 py-2 w-[300px] text-center">
                رنگ کار :<span>{data.color}</span>
              </div>
            </div>
            <ToothNumbers Teeth={data.teeth} />
            <div className=" bg-[#DFE6E9]  h-[220px] mt-3 mx-5 rounded-xl">
              <p className="mx-3">دستور کار:</p>
              <p className="mx-5 text-xs">{data.details}</p>
            </div>
          </div>
        </div>
        <div className="bg-[#2D3436] h-[50px] rounded-xl flex items-center justify-center mx-3">
          <div className="flex items-center w-[100%] justify-between mx-2">
            <div className="bg-[#DFE6E9] rounded-full px-2  w-[300px] text-center">
              {data.sentDate === "notSent"
                ? "ثبت به عنوان ارسال شده"
                : `ارسال شده در تاریخ :${data.sentDate}`}
            </div>
            <div
              className="bg-[#DFE6E9] rounded-full px-2 w-[100px] text-center cursor-pointer"
              onClick={() => forEdit(data.code)}
            >
              ویرایش
            </div>
            <div
              className="bg-[#DFE6E9] rounded-full px-2 w-[100px] text-center"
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

export default OrderPopUp;
