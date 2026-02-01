"useclient";
import Image from "next/image";
import ToothNumbers from "./ToothNumbers";
import { useEffect, useState } from "react";
import DatePicker from "./DatePicker";
import TeethPicker from "./TeethPicker";
import AlertModal from "./AlertModal";
import ShamsiDatePicker from "./ShamsiDatePicker";

function OrderEditPopUp({ closeHandler, data, Refresher, backToOrder }) {
  const [cmngY, cmngM, cmngD] = data.comingdate.split("/");
  const [sntY, sntM, sntD] = data.sentDate.split("/");
  const [isLoading, setisLoading] = useState(1);
  const [Types, setTypes] = useState([]);
  const [Colors, setColors] = useState([]);
  const [Doctors, setDoctors] = useState([]);
  const [Hospitals, setHospitals] = useState([]);
  const [HospitalCode, setHospitalCode] = useState(data.hospital.code);
  const [HospitalName, setHospitalName] = useState(data.hospital.name);
  const [Name, setName] = useState(data.firstName);
  const [LastName, setLastName] = useState(data.lastName);
  const [Code, setCode] = useState(data.code);
  const [Teeth, setTeeth] = useState("");
  const [ComingDate, setComingDate] = useState(data.comingdate);
  const [ComingDay, setComingDay] = useState(cmngD);
  const [ComingMonth, setComingMonth] = useState(cmngM);
  const [ComingYear, setComingYear] = useState(cmngY);
  const [DoctorCode, setDoctorCode] = useState(data.doctor.code);
  const [DoctorName, setDoctorName] = useState(data.doctor.name);
  const [SentDate, setSentDate] = useState(data.sentdate);
  const [SentDay, setSentDay] = useState(sntD);
  const [SentMonth, setSentMonth] = useState(sntM);
  const [SentYear, setSentYear] = useState(sntY);
  const [Type, setType] = useState(data.type);
  const [Color, setColor] = useState(data.color);
  const [Details, setDetails] = useState(data.details);
  const [ShowSaveAlert, setShowAlert] = useState(0);
  function convertDateNumbers(date, toPersian = false) {
    if (!date) return "";

    // تعریف کاراکترهای عددی
    const persianNumbers = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
    const englishNumbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

    // تعیین جهت تبدیل
    const fromNumbers = toPersian ? englishNumbers : persianNumbers;
    const toNumbers = toPersian ? persianNumbers : englishNumbers;

    // تبدیل هر کاراکتر
    return date
      .toString()
      .split("")
      .map((char) => {
        const index = fromNumbers.indexOf(char);
        return index !== -1 ? toNumbers[index] : char;
      })
      .join("");
  }
  async function ApplyChanges(
    HospitalCode,
    Name,
    LastName,
    Code,
    Teeth,
    ComingDate,
    DoctorCode,
    SentDate,
    Type,
    Color,
    Details
  ) {
    const formData = {
      firstName: Name,
      lastName: LastName,
      code: Code,
      teeth: Teeth,
      type: Type,
      color: Color,
      details: Details,
      hospital: HospitalCode, // اگر در مدل عددی است، باید به عدد تبدیل شود
      doctor: DoctorCode, // اگر در مدل عددی است، باید به عدد تبدیل شود
      comingdate: convertDateNumbers(ComingDate), //تبدیل اعداد فارسی به انگلیسی
      sentDate: convertDateNumbers(SentDate), //تبدیل اعداد فارسی به انگلیسی
    };
    console.log(JSON.stringify(formData));
    try {
      const response = await fetch(`http://localhost:8000/api/orders/${Code}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(
          response.status === 404 ? "سفارش یافت نشد" : "خطا در بروزرسانی"
        );
      }
      if (response.ok) setShowAlert(1);

      return await response.json();
    } catch (error) {
      console.error("Error updating order:", error);
      throw error;
    } finally {
      Refresher((i) => i * -1);
    }
  }
  useEffect(
    function getTypes() {
      async function getData() {
        const Types = await fetch(
          "http://localhost:8000/api/contracts/getalltypes"
        );
        const Colors = await fetch(
          "http://localhost:8000/api/contracts/getallcolors"
        );
        const Doctors = await fetch("http://localhost:8000/api/doctors/all");
        const Hospitalss = await fetch(
          "http://localhost:8000/api/hospitals/all"
        );
        const FinalDoctors = await Doctors.json();
        const FinalHospitals = await Hospitalss.json();
        const FinalColors = await Colors.json();
        const FinalTypes = await Types.json();
        console.log(FinalTypes);
        //   console.log(FinalHospitals);
        //   console.log(FinalDoctors);
        setTypes(FinalTypes);
        setColors(FinalColors);
        setHospitals(FinalHospitals);
        setDoctors(FinalDoctors);
        setisLoading(0);
      }
      getData();
    },
    [isLoading]
  );
  useEffect(() => {
    setComingDate(`${ComingYear}/${ComingMonth}/${ComingDay}`);
    console.log(ComingDate);
  }, [ComingYear, ComingMonth, ComingDay]);
  useEffect(() => {
    setSentDate(`${SentYear}/${SentMonth}/${SentDay}`);
    console.log(SentDate);
  }, [SentYear, SentMonth, SentDay]);
  const [isSent, setisSent] = useState(
    data.comingdate === "notSent" ? false : true
  );
  return isLoading ? (
    <p>Loading...</p>
  ) : (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#DFE6E9] p-6 rounded-lg shadow-xlm-0 w-[800px] h-[600px] bg-[#DFE6E9] rounded-xl flex justify-center items-center">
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
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1 flex ">
            تاریخ :
            <span>
              <ShamsiDatePicker
                onChange={setComingDate}
                currentDate={data.comingdate}
                Style={"m-0 p-0 text-xs"}
              />
            </span>
          </div>
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1">
            کد :{" "}
            <span>
              <input
                type="text"
                className="border-1 ml-1 rounded-full pr-1"
                value={Code}
                onChange={(e) => setCode(e.target.value)}
              />
            </span>
          </div>
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1 flex h-min">
            نام بیمار :
            <span className="flex h-min">
              {" "}
              <input
                type="text"
                value={Name}
                onChange={(e) => setName(e.target.value)}
                className="border-1 ml-1 rounded-full pr-1 w-[80px]"
              />{" "}
              <input
                type="text"
                value={LastName}
                onChange={(e) => setLastName(e.target.value)}
                className="border-1 ml-1 rounded-full pr-1 w-[80px]"
              />
            </span>
          </div>
        </div>
        <div className="flex justify-start items-start">
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1">
            درمانگاه :{" "}
            <span>
              <select
                name="Hospitals"
                id="Hospitals"
                value={HospitalCode}
                onChange={(e) => {
                  setHospitalCode(e.target.value);
                }}
              >
                {Hospitals.map((i) => {
                  return (
                    <option key={i.name} value={i.code}>
                      {i.name}
                    </option>
                  );
                })}
              </select>
            </span>
          </div>
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1">
            دکتر :
            <span>
              <select
                name="Doctors"
                id="Doctors"
                value={DoctorCode}
                onChange={(e) => setDoctorCode(e.target.value)}
              >
                {Doctors.map((i) => {
                  if (Number(HospitalCode) === Number(i.hospital))
                    return (
                      <option key={i.name} value={i.code}>
                        {i.name}
                      </option>
                    );
                })}
              </select>
            </span>
          </div>
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1 flex">
            <span className="mt-1">وضعیت ارسال :</span>
            <span>
              {isSent ? (
                <span onClick={console.log("sent date ine :", SentDate)}>
                  <ShamsiDatePicker
                    onChange={setSentDate}
                    currentDate={data.sentDate}
                    Style={"m-0 p-0 text-xs"}
                  />
                </span>
              ) : (
                // <DatePicker
                //   currentDate={data.sentDate}
                //   setDay={setSentDay}
                //   setMonth={setSentMonth}
                //   setYear={setSentYear}
                // />
                ""
              )}
            </span>
            <div className="flex center justify-center">
              <input
                type="checkbox"
                id="issent"
                name="issent"
                checked={isSent}
                onChange={(e) => {
                  setisSent(e.target.checked);
                }}
              />
              <span className="text-center mt-1">ارسال شده</span>
            </div>
          </div>
        </div>
        <div className=" w-[100%] flex items-center justify-center mt-2">
          <div
            dir="rtl"
            className="bg-[#2D3436] w-[715px] h-[370px] rounded-xl  mb-2"
          >
            <div className="flex mt-5 mx-5 items-center justify-between ">
              <div className="bg-[#DFE6E9] rounded-full px-4 py-2 w-[300px] text-center">
                نوع کار :
                <span>
                  <select
                    name="Types"
                    id="Types"
                    dir="rtl"
                    value={Type}
                    onChange={(e) => setType(e.target.value)}
                  >
                    {Types.map((i) => {
                      return (
                        <option value={i.toLowerCase()} key={i}>
                          {i.toLowerCase()}
                        </option>
                      );
                    })}
                  </select>
                </span>
              </div>
              <div className="bg-[#DFE6E9] rounded-full px-4 py-2 w-[300px] text-center">
                رنگ کار :
                <span>
                  <select
                    value={Color}
                    onChange={(e) => setColor(e.target.value)}
                  >
                    {Colors.map((i) => {
                      return (
                        <option key={i} value={i}>
                          {i}
                        </option>
                      );
                    })}
                  </select>
                </span>
              </div>
            </div>
            <TeethPicker Teeth={data.teeth} setTeeth={setTeeth} />
            <div className=" bg-[#DFE6E9]  h-[210px] mt-3 mx-5 rounded-xl">
              <p className="mx-3">دستور کار:</p>
              <p className="mx-5 text-xs w-100 h-100">
                <textarea
                  value={Details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-[650px] h-[170px] border-1 m-0 rounded-xl text-xs pr-3 pt-3 "
                />
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#2D3436] h-[50px] rounded-xl flex items-center justify-center mx-3">
          <div className="flex items-center w-[100%] justify-between mx-2">
            <div className="bg-[#DFE6E9] rounded-full px-2  w-[300px] text-center">
              در حال ویرایش سفارش هستید
            </div>
            {ShowSaveAlert ? (
              <AlertModal
                message={"تغییرات انجام شذ"}
                onClose={() => {
                  setShowAlert(0);
                  backToOrder();
                }}
              />
            ) : (
              ""
            )}
            <div
              className="bg-[#DFE6E9] rounded-full px-2 w-[100px] text-center select-none touch-call-none"
              onClick={() => {
                ApplyChanges(
                  HospitalCode,
                  Name,
                  LastName,
                  Code,
                  Teeth,
                  ComingDate,
                  DoctorCode,
                  SentDate,
                  Type,
                  Color,
                  Details
                );
              }}
            >
              تایید
            </div>
            <div
              className="bg-[#DFE6E9] rounded-full px-2 w-[100px] text-center select-none touch-call-none"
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

export default OrderEditPopUp;
