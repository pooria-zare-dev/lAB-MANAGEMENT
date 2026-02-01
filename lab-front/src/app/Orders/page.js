"use client";

import { useEffect, useState } from "react";
import CostumBottom from "../../../public/Components/CostumBottom";
import FilterBox from "../../../public/Components/FilterBox";
import OrderBox from "../../../public/Components/OrderBox";
import OrderPopUp from "../../../public/Components/OrderPopUp";
import SearchBar from "../../../public/Components/SearchBar";
import UserInfoBox from "../../../public/Components/UserInfoBox";
import { UseSelector, useSelector } from "react-redux";
import OrderEditPopUp from "../../../public/Components/OrderEditPopUp";
import { useRouter } from "next/navigation";
import NewOrderPopUp from "../../../public/Components/NewOrderPopUp";
import ShamsiDatePicker from "../../../public/Components/ShamsiDatePicker";
function page() {
  const Router = useRouter();
  const [Orders, setOrder] = useState([]);
  const [OrderDataOpen, setOrderDataOpen] = useState(0);
  const [SingleOrderData, setSingleOrderData] = useState("");
  const [Refresher, setRefresher] = useState(1);
  const [EditMode, setEditMode] = useState(0);
  const [CreateNew, setCreateNew] = useState(0);
  const [Doctors, setDoctors] = useState([]);
  const [Hospitals, setHospitals] = useState([]);
  const [Types, setTypes] = useState([]);
  const [DoctorsFilter, setDoctorsFilter] = useState([]);
  const [HospitalsFilter, setHospitalsFilter] = useState([]);
  const [TypesFilter, setTypesFilter] = useState([]);
  const [FromDate, setFromDate] = useState("");
  const [ToDate, setToDate] = useState("");
  const [SearchStr, setSearchStr] = useState("");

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
  async function Filtering(
    FromDate,
    ToDate,
    DoctorsFilter,
    HospitalsFilter,
    TypesFilter,
    Search = null
  ) {
    const NewFrom = convertDateNumbers(FromDate);
    const NewTo = convertDateNumbers(ToDate);
    console.log(`${NewFrom} : fromdate`);
    console.log(`${NewTo} : todate`);
    const NewDocs = getNameCodes(DoctorsFilter, Doctors);
    const NewHosp = getNameCodes(HospitalsFilter, Hospitals);
    // ساخت URL با پارامترهای فیلتر
    const filters = {};

    if (DoctorsFilter.length > 0) {
      filters.doctor = NewDocs;
    }

    if (HospitalsFilter.length > 0) {
      filters.hospital = NewHosp;
    }

    if (TypesFilter.length > 0) {
      filters.type = TypesFilter;
    }

    let url = "http://localhost:8000/api/orders/all";

    if (Object.keys(filters).length > 0) {
      url += `?filters=${JSON.stringify(filters)}`;
    }

    if (FromDate && ToDate) {
      const dateFilter = {
        dateField: "comingdate",
        startDate: NewFrom,
        endDate: NewTo,
      };
      url += `${
        Object.keys(filters).length > 0 ? "&" : "?"
      }dateFilter=${JSON.stringify(dateFilter)}`;
    }
    console.log("url ine:", url);
    const Orders = await fetch(url);
    const OrdersFinal = await Orders.json();
    setOrder(OrdersFinal);

    if (Search) {
      const Searched = OrdersFinal.filter((item) => {
        const itemValues = [
          String(item.code || ""),
          String(item.firstName || ""),
          String(item.lastName || ""),
        ];

        return itemValues.some((value) => value.includes(Search));
      });
      setOrder(Searched);
    }
  }
  useEffect(
    function () {
      async function getOrders() {
        try {
          const Orders = await fetch("http://localhost:8000/api/orders/all");
          const OrdersFinal = await Orders.json();
          setOrder(OrdersFinal);
          // دریافت سفارشات با فیلترهای اعمال شده
          const [typesRes, doctorsRes, hospitalsRes] = await Promise.all([
            fetch("http://localhost:8000/api/contracts/getalltypes"),
            fetch("http://localhost:8000/api/doctors/all"),
            fetch("http://localhost:8000/api/hospitals/all"),
          ]);

          const [FinalTypes, FinalDoctors, FinalHospitals] = await Promise.all([
            typesRes.json(),
            doctorsRes.json(),
            hospitalsRes.json(),
          ]);

          setTypes(FinalTypes.map((i) => i.toLowerCase()));
          setHospitals(FinalHospitals);
          setDoctors(FinalDoctors);
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      }

      getOrders();
    },
    [Refresher]
  );
  function getNameCodes(Names, List) {
    return Names.map((name) => {
      const found = List.find((i) => i.name === name);
      return found ? found.code : null;
    }).filter((code) => code !== null);
  }
  async function OrderClickHandler(Code) {
    const Data = await fetch(`http://localhost:8000/api/orders/${Code}`);
    const FinalData = await Data.json();
    setSingleOrderData(FinalData[0]);
    setEditMode(0);
    setOrderDataOpen(1);

    // console.log(...FinalData);
  }
  async function OrderEditClickHandler(Code) {
    const Data = await fetch(`http://localhost:8000/api/orders/${Code}`);
    const FinalData = await Data.json();
    setSingleOrderData(FinalData[0]);
    setOrderDataOpen(0);
    setEditMode(1);
    // console.log(...FinalData);
  }
  function CloseEditOpenOrder() {
    setEditMode(0);
    setOrderDataOpen(1);
  }
  const UserData = useSelector((state) => state.authReducer);
  return (
    <div className="w-[100vw] h-[100vh] relative flex items-center justify-center">
      <div>
        <div className="w-[100%] h-[100vh] flex flex-col items-center justify-center gap-3">
          <div className=" flex items-center justify-center h-[75%] mb-0 w-350">
            <div className="w-[60%] h-[100%] bg-black/25 flex items-center justify-between">
              {EditMode ? (
                <OrderEditPopUp
                  data={SingleOrderData}
                  closeHandler={() => setEditMode(0)}
                  Refresher={setRefresher}
                  backToOrder={CloseEditOpenOrder}
                />
              ) : (
                ""
              )}
              {OrderDataOpen ? (
                <OrderPopUp
                  data={SingleOrderData}
                  setData={setSingleOrderData}
                  closeHandler={() => setOrderDataOpen(0)}
                  forEdit={OrderEditClickHandler}
                  editFlag={EditMode}
                />
              ) : (
                ""
              )}
              {CreateNew ? (
                <NewOrderPopUp
                  closeHandler={() => setCreateNew(0)}
                  Refresher={setRefresher}
                />
              ) : (
                ""
              )}
              <div className="w-[67%] h-[100%]  bg-white/40 rounded-3xl flex items-center justify-start flex-col ">
                <SearchBar
                  OnClick={() =>
                    Filtering(
                      FromDate,
                      ToDate,
                      DoctorsFilter,
                      HospitalsFilter,
                      TypesFilter,
                      SearchStr
                    )
                  }
                  setter={setSearchStr}
                  Value={SearchStr}
                />
                <div className="w-full overflow-y-scroll">
                  {Orders.map((i) => {
                    // console.log(i.code);
                    return (
                      <OrderBox
                        key={i.code}
                        Code={i.code}
                        Name={`${i.firstName} ${i.lastName}`}
                        Patient={i.type}
                        onClickFunction={() => OrderClickHandler(i.code)}
                        onEdit={() => OrderEditClickHandler(i.code)}
                      />
                    );
                  })}
                </div>
              </div>
              <div className="w-[31%] flex flex-col items-center h-[100%] bg-white/40 rounded-3xl">
                <div className="bg-black/30 mt-3 w-[95%] pb-8  rounded-xl text-white h-10">
                  <p className="text-center mt-2 text-xl">فیلتر ها</p>
                </div>
                <div
                  className="w-[95%] flex w-[95%] m-0 flex center justify-between bg-black/30 rounded-xl mt-2  text-xs text-white text-center "
                  dir="rtl"
                >
                  <span className="text-center my-1 mr-2">تاریخ شروع :</span>

                  <ShamsiDatePicker onChange={setFromDate} value={FromDate} />
                </div>
                <div
                  className="w-[95%] flex m-0 flex center justify-between bg-black/30 rounded-xl mt-2  text-xs text-white text-center "
                  dir="rtl"
                >
                  <span className="text-center my-1 mr-2">تاریخ پایان :</span>

                  <ShamsiDatePicker onChange={setToDate} value={ToDate} />
                </div>
                <FilterBox
                  List={Types}
                  Text={"نوع کار"}
                  onSelectionChange={setTypesFilter}
                />
                {console.log(DoctorsFilter)}

                <FilterBox
                  List={Doctors.map((i) => i.name)}
                  Text="دکتر"
                  onSelectionChange={setDoctorsFilter}
                />
                {console.log(HospitalsFilter)}

                <FilterBox
                  List={Hospitals.map((i) => i.name)}
                  Text="درمانگاه"
                  onSelectionChange={setHospitalsFilter}
                />
                <CostumBottom
                  onclick={() =>
                    Filtering(
                      FromDate,
                      ToDate,
                      DoctorsFilter,
                      HospitalsFilter,
                      TypesFilter
                    )
                  }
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
                  "bg-white  rounded-xl bg-[#DFE6E9] text-center w-[20%] h-[70px] flex items-center justify-center cursor-pointer"
                }
                text={"برگشت"}
                onclick={() => Router.push("AdminMenu")}
              />
              <CostumBottom
                Styles={
                  "bg-white  rounded-xl bg-[#DFE6E9] text-center w-[20%] h-[70px] flex items-center justify-center cursor-pointer"
                }
                text={"ثبت کار جدید"}
                onclick={() => {
                  setCreateNew(1);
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
