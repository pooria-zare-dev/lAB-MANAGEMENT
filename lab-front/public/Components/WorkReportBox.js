import CostumBottom from "./CostumBottom";

function WorkReportBox({ data, onclick, dataSet }) {
  return (
    <div
      dir="rtl"
      className="bg-black/25 rounded-full w-[95%] h-[35px] mt-2 flex items-center justify-center"
    >
      <div className="bg-[#DFE6E9] rounded-full mx-2 h-[25px] grow-1 text-xs flex items-center justify-between">
        <div className="flex items-center justify-start mr-3">
          <span>
            ثبت شده در تاریخ : <span>{data.date ? data.date : "Nadare"}</span>
          </span>
        </div>
        <CostumBottom
          text={"مشاهده جزییات"}
          Styles={
            "bg-black/25 rounded-full text-center px-5 mr-10 text-white ml-3 cursor-pointer"
          }
          onclick={() => {
            onclick();
            dataSet(data);
          }}
        />
      </div>
    </div>
  );
}

export default WorkReportBox;
