import SingleReportBox from "./SingleReportBox";

function DailyReportPopup() {
  return (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#DFE6E9] p-6 rounded-lg shadow-xlm-0 w-[800px] h-[600px] bg-[#DFE6E9] rounded-xl flex justify-center items-center">
      <div
        dir="rtl"
        className="w-[750px] h-[550px] bg-[#DFE6E9] rounded-xl border-4 "
      >
        <div className="flex justify-between items-center mx-5">
          <div className="border-1 m-0 rounded-full text-xs mt-3 px-2 py-1">
            تاریخ : <span>dd/mm/yy</span>
          </div>
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1">
            کد : <span>12345678</span>
          </div>
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1">
            ثبت شده توسط: <span>پوریا زارع زردینی</span>
          </div>
        </div>
        <div className=" w-[100%] flex items-center justify-center mt-2">
          <div
            dir="rtl"
            className="bg-[#2D3436] w-[715px] h-[390px] rounded-xl  mb-2"
          >
            <SingleReportBox />
            <SingleReportBox />
            <SingleReportBox />
            <SingleReportBox />
            <SingleReportBox />
          </div>
        </div>
        <div className="bg-[#2D3436] h-[50px] rounded-xl flex items-center justify-center mx-3">
          <div className="flex items-center w-[100%] justify-between mx-2">
            <div className="bg-[#DFE6E9] rounded-full px-2  w-[300px] text-center">
              مجموع درآمد روز : <span>100000 ریال</span>
            </div>
            <div className="bg-[#DFE6E9] rounded-full px-2 w-[250px] text-center">
              ثبت شده در تاریخ : <span>dd/mm/yy</span>
            </div>
            <div className="bg-[#DFE6E9] rounded-full px-2 w-[100px] text-center">
              بازگشت
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DailyReportPopup;
