"use client";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

function NewSingleReportBox({
  setReportsList,
  reportslist,
  index,
  List,
  Delete,
  fullreportlist,
}) {
  const [WorkTypes, setWorkTypes] = useState([]);
  const [NewReport, setNewReport] = useState({});
  const [NumberOfWork, setNumberOfWork] = useState(0); // Changed from [0] to 0
  const [TypeOfWork, setTypeOfWork] = useState(""); // Changed from [""] to ""
  const [SalaryOfWork, setSalaryOfWork] = useState(0); // Changed from [0] to 0

  useEffect(function () {
    async function Fetching() {
      const WorksTypes = await fetch(
        "http://localhost:8000/api/contracts/getallworktypes?date=1403/10/02"
      );
      const WorksTypesList = await WorksTypes.json();
      setWorkTypes(WorksTypesList);
      if (WorksTypesList.length > 0) {
        setTypeOfWork(WorksTypesList[0].name); // Removed array wrapper
      }
    }
    Fetching();
  }, []);

  return (
    <div className="w-[100%] flex items-center justify-center">
      <div className="w-[90%] mt-5 flex items-center justify-between text-sm text-[#0984E3] ">
        <div className="bg-[#DFE6E9] w-[90%] flex items-center justify-between rounded-full px-2 h-[40px]">
          <span>
            شرح کار :
            <span>
              <select
                id="Types"
                name="Types"
                value={TypeOfWork}
                className="border-1 rounded-full"
                onChange={(e) => {
                  const newType = e.target.value;
                  setTypeOfWork(newType);
                  setReportsList({ name: newType, Number: NumberOfWork || 0 });
                  setSalaryOfWork(
                    NumberOfWork *
                      List.find((item) => item.name === newType).price
                  );
                }}
              >
                {List.map((i) => (
                  <option value={i.name} key={i.name}>
                    {i.name}
                  </option>
                ))}
              </select>
              {/* <select
                id="Types"
                name="Types"
                value={TypeOfWork}
                className="border-1 rounded-full"
                onChange={(e) => {
                  const newType = e.target.value;
                  setTypeOfWork(newType);
                  setReportsList({ name: newType, Number: NumberOfWork || 0 });
                  setSalaryOfWork(
                    NumberOfWork *
                      List.filter((item) => item.name === newType)[0].price
                  );
                  console.log({ name: newType, Number: NumberOfWork || 0 });
                }}
              >
                {List.map((i) => (
                  <option value={i.name} key={i.name}>
                    {i.name}
                  </option>
                ))}
              </select> */}
            </span>
          </span>
          <span>
            تعداد :
            <input
              type="number"
              value={NumberOfWork}
              className="border-1 rounded-full pr-3"
              onChange={(e) => {
                const newNumber = Number(e.target.value) || 0;
                setNumberOfWork(newNumber);
                setReportsList({ name: TypeOfWork, Number: newNumber });
                setSalaryOfWork(
                  newNumber *
                    List.filter((item) => item.name === TypeOfWork)[0].price
                );

                console.log(reportslist);
              }}
            />
          </span>
          <span>
            مجموع درآمد : <span>{SalaryOfWork}</span>
          </span>
        </div>
        <div className="bg-[#DFE6E9] h-[40px] w-[40px] flex items-center justify-center rounded-full cursor-pointer">
          <Image
            src="/Images/icons/delete.png"
            width={18}
            height={18}
            alt="delete"
            onClick={() => {
              Delete((i) => i.filter((item, ind) => ind !== index));
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default NewSingleReportBox;
