"use client";

import Image from "next/image";
import UserInfoBox from "../../../public/Components/UserInfoBox";
import CostumBottom from "../../../public/Components/CostumBottom";
import { useSelector, useDispatch } from "react-redux";
import { logOut } from "../../../public/Redux/features/auth-Slice";
import Link from "next/link";
import { useRouter } from "next/navigation";
export default function Page() {
  const Router = useRouter();
  const dispatch = useDispatch();
  const UserData = useSelector((state) => state.authReducer);
  console.log(UserData);
  return (
    <div className="flex w-[100vw] h-[100vh] flex-col items-center justify-center">
      <div className="w-[40%]">
        <Link href={"/Orders"}>
          <p className="cursor-pointer bg-black/60 w-[100%] p-[10px] h-[30px] pb-[30px] text-white text-center rounded-full mb-5">
            مدیریت لیست کارها
          </p>
        </Link>
      </div>
      <div className="w-[40%]">
        <Link href={"/Labrator-Accounting"}>
          <p className="cursor-pointer bg-white/60 w-[100%] p-[10px] h-[30px] pb-[30px] text-white text-center rounded-full mb-5">
            حسابداری مجموعه
          </p>
        </Link>
      </div>
      <div className="w-[40%]">
        <Link href={"/Employee-Accounting"}>
          <p className="cursor-pointer bg-black/60 w-[100%] p-[10px] h-[30px] pb-[30px] text-white text-center rounded-full mb-5">
            حسابداری کاربران
          </p>
        </Link>
      </div>
      <div className="w-[40%]">
        <Link href={"/Employee-Management"}>
          <p className="cursor-pointer bg-black/60 w-[100%] p-[10px] h-[30px] pb-[30px] text-white text-center rounded-full mb-5">
            مدیریت کاربران
          </p>
        </Link>
      </div>
      <div className="w-[40%]">
        <Link href={"/DailyReports"}>
          <p className="cursor-pointer bg-white/60 w-[100%] p-[10px] h-[30px] pb-[30px] text-white text-center rounded-full mb-5">
            چک کردن گذارشات
          </p>
        </Link>
      </div>
      <div className="flex w-[40%] items-center justify-between mr-0">
        <CostumBottom
          Styles={
            "w-[35%] h-[50px] m-0 text-black text-sm text-m bg-[#DFE6E9] rounded-xl flex items-center justify-center h-[70px] cursor-pointer"
          }
          text={"خروج"}
          onclick={() => {
            dispatch(logOut());
            Router.push("/");
          }}
        />
        <UserInfoBox
          UserName={UserData.username}
          Styles={"w-[62%] text-right m-0 rounded-xl bg-[#DFE6E9] h-[70px]"}
        />
      </div>
    </div>
  );
}
