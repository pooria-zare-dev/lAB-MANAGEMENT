"use client";
import { toJalaali } from "jalaali-js";
import { Literata } from "next/font/google";
import Image from "next/image";
import { useEffect, useState } from "react";

function SingleReportBox({ data, setPrice }) {
  const [Worklist, setWorklist] = useState([]);
  const [loadingFetch, setLoadingFetch] = useState(0);
  const today = new Date();
  const jalaliDate = toJalaali(
    today.getFullYear(),
    today.getMonth() + 1,
    today.getDate()
  );
  const formattedDate = `${jalaliDate.jy}/${jalaliDate.jm}/${jalaliDate.jd}`;
  useEffect(function () {
    async function Fetching() {
      const WorksTypes = await fetch(
        `http://localhost:8000/api/contracts/getallworktypes?date=${formattedDate}`
      );
      const WorksTypesList = await WorksTypes.json();
      setWorklist(WorksTypesList);
      console.log(WorksTypesList);
      setLoadingFetch(1);
    }
    Fetching();
  }, []);
  function CalcSingleReport(name, number, list) {
    console.log(`name :${name} , number : ${number} list :`, list);
    // const price = 10;
    const price = list.filter((item) => item.name === name)[0].price;
    console.log(list.filter((item) => item.name === name)[0].price);
    const res = price * number;
    return res;
  }
  useEffect(
    function () {
      if (loadingFetch) {
        setPrice((i) => i + CalcSingleReport(data.name, data.number, Worklist));
      }
    },
    [loadingFetch]
  );

  console.log("data ine", data);
  return (
    <div className="w-[100%] flex items-center justify-center">
      <div className="w-[100%] mt-5 flex items-center justify-center text-sm text-[#0984E3] ">
        <div className="bg-[#DFE6E9] w-[90%] flex items-center justify-between rounded-full px-2 h-[25px]">
          <span>
            شرح کار : <span>{data.name}</span>
          </span>
          <span>
            تعداد : <span>{data.number}</span>
          </span>
          <span>
            مجموع درآمد :{" "}
            <span>
              {loadingFetch
                ? CalcSingleReport(data.name, data.number, Worklist)
                : "loading"}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default SingleReportBox;
