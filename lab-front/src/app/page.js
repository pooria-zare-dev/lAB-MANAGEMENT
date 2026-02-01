"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { logIn, logOut } from "../../public/Redux/features/auth-Slice";
import { useDispatch, useSelector } from "react-redux";

export default function Home() {
  const [User, setUser] = useState("");
  const [Password, setPassword] = useState("");
  const [error, setError] = useState(""); // حالت جدید برای ذخیره خطا
  const router = useRouter();
  const dispatch = useDispatch();

  const handleLogin = async (e, username, password) => {
    e.preventDefault();
    setError(""); // پاک کردن خطاهای قبلی

    try {
      const response = await fetch("http://localhost:8000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "خطا در ورود به سیستم");
      }

      console.log(data.user);
      dispatch(logIn(data.user));

      // ذخیره توکن یا اطلاعات کاربر در localStorage یا state مدیریت احراز هویت
      localStorage.setItem("User", JSON.stringify(data.user));

      // هدایت به صفحه اصلی یا داشبورد
      router.push("/AdminMenu");
    } catch (err) {
      console.error("Login error:", err);
      setError(err.message); // ذخیره پیغام خطا برای نمایش
    }
  };

  return (
    <div className="w-[100vw] h-[100vh] flex items-center justify-center">
      <div className="flex-col justify-center items-center w-[25vw] gap-1">
        <div className="flex items-center justify-center w-[100%]">
          <p className="bg-black/60 text-white grow text-center h-[42px] rounded-full p-0 mb-10 pt-[8px]">
            ورود کاربران
          </p>
        </div>

        {/* نمایش پیغام خطا در صورت وجود */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-center">
            {error}
            <button
              onClick={() => setError("")}
              className="mr-2 text-red-800 font-bold"
            >
              ×
            </button>
          </div>
        )}

        <div className="flex justify-start mb-1 gap-2">
          <div className="grow m-0">
            <input
              placeholder="نام کاربری"
              value={User}
              onChange={(e) => {
                setUser(e.target.value);
              }}
              className="text-white placeholder-gray-500 text-right
              bg-[#8395A7] w-full h-[45px] m-0 rounded-full px-[20px]"
            />
          </div>
          <div className="bg-[#8395A7] p-[12px] rounded-full">
            <Image
              src={"/Images/icons/profile-user.png"}
              width={25}
              height={25}
              alt="login"
            />
          </div>
        </div>
        <div className="flex justify-start gap-2 m-0">
          <div className="grow m-0">
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={Password}
              placeholder="رمز عبور"
              type="password" // اضافه کردن type password برای امنیت
              className="text-white placeholder-gray-500 text-right
              bg-[#8395A7] w-full h-[45px] m-0 rounded-full px-[20px]"
            />
          </div>
          <div className="bg-[#8395A7] p-[12px] rounded-full">
            <Image
              src={"/Images/icons/locked-computer.png"}
              width={25}
              height={25}
              alt="login"
            />
          </div>
        </div>
        <div
          className="flex items-center justify-center w-[100%] mt-10"
          onClick={(e) => handleLogin(e, User, Password)}
        >
          <p className="bg-black/60 text-white grow text-center h-[42px] rounded-full p-0 pt-[8px] cursor-pointer">
            ورود کاربران
          </p>
        </div>
      </div>
    </div>
  );
}
