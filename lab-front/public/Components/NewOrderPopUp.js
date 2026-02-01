"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import DatePicker from "./DatePicker";
import TeethPicker from "./TeethPicker";
import AlertModal from "./AlertModal";
import ShamsiDatePicker from "./ShamsiDatePicker";

function NewOrderPopUp({ closeHandler, Refresher }) {
  const [isLoading, setisLoading] = useState(true);
  const [Types, setTypes] = useState([]);
  const [Colors, setColors] = useState([]);
  const [Doctors, setDoctors] = useState([]);
  const [Hospitals, setHospitals] = useState([]);
  const [HospitalCode, setHospitalCode] = useState("");
  const [Name, setName] = useState("");
  const [LastName, setLastName] = useState("");
  const [Code, setCode] = useState("");
  const [Teeth, setTeeth] = useState({ tr: [], tl: [], br: [], bl: [] });
  const [ComingDate, setComingDate] = useState("");
  const [ComingDay, setComingDay] = useState("");
  const [ComingMonth, setComingMonth] = useState("");
  const [ComingYear, setComingYear] = useState("");
  const [DoctorCode, setDoctorCode] = useState("");
  const [SentDate, setSentDate] = useState("");
  const [SentDay, setSentDay] = useState("");
  const [SentMonth, setSentMonth] = useState("");
  const [SentYear, setSentYear] = useState("");
  const [Type, setType] = useState("");
  const [Color, setColor] = useState("");
  const [Details, setDetails] = useState("");
  const [ShowSaveAlert, setShowAlert] = useState(false);
  const [isSent, setisSent] = useState(false);
  const today = new Date().toLocaleDateString("fa-IR");
  async function CreateNewOrder() {
    const formData = {
      firstName: Name,
      lastName: LastName,
      code: Code,
      teeth: Teeth,
      type: Type,
      color: Color,
      details: Details,
      hospital: HospitalCode,
      doctor: DoctorCode,
      comingdate: convertDateNumbers(ComingDate),
      sentDate: isSent ? convertDateNumbers(SentDate) : "notSent",
    };

    try {
      const response = await fetch("http://localhost:8000/api/orders/addnew", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("خطا در ایجاد سفارش");
      }

      setShowAlert(true);
      return await response.json();
    } catch (error) {
      console.error("Error creating order:", error);
      throw error;
    } finally {
      Refresher((i) => i * -1);
    }
  }

  useEffect(function getInitialData() {
    async function getData() {
      try {
        const [typesRes, colorsRes, doctorsRes, hospitalsRes] =
          await Promise.all([
            fetch("http://localhost:8000/api/contracts/getalltypes"),
            fetch("http://localhost:8000/api/contracts/getallcolors"),
            fetch("http://localhost:8000/api/doctors/all"),
            fetch("http://localhost:8000/api/hospitals/all"),
          ]);

        const [FinalTypes, FinalColors, FinalDoctors, FinalHospitals] =
          await Promise.all([
            typesRes.json(),
            colorsRes.json(),
            doctorsRes.json(),
            hospitalsRes.json(),
          ]);

        setTypes(FinalTypes);
        setColors(FinalColors);
        setHospitals(FinalHospitals);
        setDoctors(FinalDoctors);

        // Set default values
        if (FinalTypes.length > 0) setType(FinalTypes[0]);
        if (FinalColors.length > 0) setColor(FinalColors[0]);
        if (FinalHospitals.length > 0) setHospitalCode(FinalHospitals[0].code);
      } catch (error) {
        console.error("Error fetching initial data:", error);
      } finally {
        setisLoading(false);
      }
    }
    getData();
  }, []);

  useEffect(() => {
    if (ComingYear && ComingMonth && ComingDay) {
      setComingDate(`${ComingYear}/${ComingMonth}/${ComingDay}`);
    }
  }, [ComingYear, ComingMonth, ComingDay]);

  useEffect(() => {
    if (SentYear && SentMonth && SentDay) {
      setSentDate(`${SentYear}/${SentMonth}/${SentDay}`);
    }
  }, [SentYear, SentMonth, SentDay]);

  useEffect(() => {
    if (HospitalCode && Doctors.length > 0) {
      const hospitalDoctors = Doctors.filter(
        (d) => Number(d.hospital) === Number(HospitalCode)
      );
      if (hospitalDoctors.length > 0) {
        setDoctorCode(hospitalDoctors[0].code);
      }
    }
  }, [HospitalCode, Doctors]);

  return isLoading ? (
    <p>Loading...</p>
  ) : (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#DFE6E9] p-6 rounded-lg shadow-xlm-0 w-[800px] h-[600px] bg-[#DFE6E9] rounded-xl flex justify-center items-center">
      <div
        dir="rtl"
        className="w-[750px] h-[550px] bg-[#DFE6E9] rounded-xl border-4"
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
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1 flex">
            تاریخ :
            <span>
              <ShamsiDatePicker
                onChange={setComingDate}
                currentDate={today}
                Style={"m-0 p-0 text-xs"}
              />
            </span>
          </div>

          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1">
            کد :{" "}
            <input
              type="text"
              className="border-1 ml-1 rounded-full pr-1"
              value={Code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="کد بیمار"
            />
          </div>

          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1 flex h-min">
            نام بیمار :
            <input
              type="text"
              value={Name}
              onChange={(e) => setName(e.target.value)}
              className="border-1 ml-1 rounded-full pr-1 w-[80px]"
              placeholder="نام"
            />
            <input
              type="text"
              value={LastName}
              onChange={(e) => setLastName(e.target.value)}
              className="border-1 ml-1 rounded-full pr-1 w-[80px]"
              placeholder="نام خانوادگی"
            />
          </div>
        </div>

        <div className="flex justify-start items-start">
          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1">
            درمانگاه :{" "}
            <select
              name="Hospitals"
              id="Hospitals"
              value={HospitalCode}
              onChange={(e) => setHospitalCode(e.target.value)}
            >
              {Hospitals.map((i) => (
                <option key={i.code} value={i.code}>
                  {i.name}
                </option>
              ))}
            </select>
          </div>

          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 mb-1 px-2 py-1">
            دکتر :
            <select
              name="Doctors"
              id="Doctors"
              value={DoctorCode}
              onChange={(e) => setDoctorCode(e.target.value)}
            >
              {Doctors.filter(
                (i) => Number(HospitalCode) === Number(i.hospital)
              ).map((i) => (
                <option key={i.code} value={i.code}>
                  {i.name}
                </option>
              ))}
            </select>
          </div>

          <div className="border-1 m-0 rounded-full text-xs mt-3 mr-3 px-2 py-1 flex items-center">
            وضعیت ارسال :
            <input
              type="checkbox"
              id="issent"
              name="issent"
              checked={isSent}
              onChange={(e) => setisSent(e.target.checked)}
              className="ml-1"
            />
            {isSent && (
              <span>
                <ShamsiDatePicker
                  onChange={setSentDate}
                  currentDate={today}
                  Style={"m-0 p-0 text-xs"}
                />
              </span>
            )}
          </div>
        </div>

        <div className="w-[100%] flex items-center justify-center mt-2">
          <div
            dir="rtl"
            className="bg-[#2D3436] w-[715px] h-[390px] rounded-xl mb-2"
          >
            <div className="flex mt-5 mx-5 items-center justify-between">
              <div className="bg-[#DFE6E9] rounded-full px-4 py-2 w-[300px] text-center">
                نوع کار :
                <select
                  name="Types"
                  id="Types"
                  dir="rtl"
                  value={Type}
                  onChange={(e) => setType(e.target.value)}
                >
                  {Types.map((i) => (
                    <option value={i.toLowerCase()} key={i}>
                      {i.toLowerCase()}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-[#DFE6E9] rounded-full px-4 py-2 w-[300px] text-center">
                رنگ کار :
                <select
                  value={Color}
                  onChange={(e) => setColor(e.target.value)}
                >
                  {Colors.map((i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <TeethPicker setTeeth={setTeeth} />

            <div className="bg-[#DFE6E9] h-[220px] mt-3 mx-5 rounded-xl">
              <p className="mx-3">دستور کار:</p>
              <textarea
                value={Details}
                onChange={(e) => setDetails(e.target.value)}
                className="w-[650px] h-[170px] border-1 m-0 rounded-xl text-xs pr-2 pt-3 mr-3"
                placeholder="توضیحات و دستورات کار را وارد کنید..."
              />
            </div>
          </div>
        </div>

        <div className="bg-[#2D3436] h-[50px] rounded-xl flex items-center justify-center mx-3">
          <div className="flex items-center w-[100%] justify-between mx-2">
            <div className="bg-[#DFE6E9] rounded-full px-2 w-[300px] text-center">
              در حال ایجاد سفارش جدید هستید
            </div>

            {ShowSaveAlert && (
              <AlertModal
                message={"سفارش با موفقیت ایجاد شد"}
                onClose={() => {
                  setShowAlert(false);
                  closeHandler();
                }}
              />
            )}

            <div
              className="bg-[#DFE6E9] rounded-full px-2 w-[100px] text-center select-none touch-call-none cursor-pointer"
              onClick={CreateNewOrder}
            >
              ایجاد
            </div>

            <div
              className="bg-[#DFE6E9] rounded-full px-2 w-[100px] text-center select-none touch-call-none cursor-pointer"
              onClick={closeHandler}
            >
              انصراف
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewOrderPopUp;
