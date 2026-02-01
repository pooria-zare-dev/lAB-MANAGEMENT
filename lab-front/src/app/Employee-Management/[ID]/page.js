"use client";
import { useEffect, useState } from "react";
import CostumBottom from "../../../../public/Components/CostumBottom";
import UserInfoBox from "../../../../public/Components/UserInfoBox";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";

function Page({ params }) {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState(null);
  const [editedData, setEditedData] = useState({});
  const [saveLoading, setSaveLoading] = useState(false);
  const currentUserData = useSelector((state) => state.authReducer);
  const router = useRouter();

  useEffect(() => {
    const dataParam = searchParams.get("userData");
    if (dataParam) {
      try {
        const decodedData = JSON.parse(decodeURIComponent(dataParam));
        setUserData(decodedData);
        setEditedData(decodedData); // مقدار اولیه برای ویرایش
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    }
    setLoading(false);
  }, [searchParams]);

  const handleInputChange = (field, value) => {
    setEditedData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = async () => {
    setSaveLoading(true);
    try {
      const response = await fetch(
        `http://localhost:8000/api/Users/${userData._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(editedData),
        }
      );

      if (!response.ok) {
        throw new Error("خطا در بروزرسانی کاربر");
      }

      const updatedUser = await response.json();
      setUserData(updatedUser);
      setIsEditing(false);
      alert("اطلاعات با موفقیت بروزرسانی شد");
    } catch (error) {
      console.error("Error updating user:", error);
      alert(error.message);
    } finally {
      setSaveLoading(false);
    }
  };

  const handleCancel = () => {
    setEditedData(userData); // بازگرداندن مقادیر اصلی
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="w-[100vw] h-[100vh] flex items-center justify-center">
        <div>در حال بارگذاری...</div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="w-[100vw] h-[100vh] flex items-center justify-center">
        <div>کاربری یافت نشد</div>
      </div>
    );
  }

  return (
    <div className="w-[100vw] h-[100vh] relative flex items-center justify-center">
      <div>
        <div className="w-[100%] h-[100vh] flex flex-col items-center justify-center gap-3">
          <div className="flex items-center justify-center h-[75%] mb-0 w-350">
            <div className="w-[60%] h-[100%] bg-black/25 flex items-center justify-between">
              <div className="w-[100%] h-[100%] bg-white/40 rounded-3xl flex flex-col items-center justify-start p-6 overflow-y-auto">
                <div className="w-full mb-4 p-4 bg-white/70 rounded-xl shadow-md">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-center">
                      مشخصات کاربر
                    </h2>
                    {!isEditing ? (
                      <button
                        onClick={() => setIsEditing(true)}
                        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                      >
                        ویرایش
                      </button>
                    ) : (
                      <div className="flex gap-2">
                        <button
                          onClick={handleSave}
                          disabled={saveLoading}
                          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 disabled:bg-gray-400"
                        >
                          {saveLoading ? "در حال ذخیره..." : "تایید"}
                        </button>
                        <button
                          onClick={handleCancel}
                          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                        >
                          کنسل
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries({
                      code: "کد کاربری",
                      username: "نام کاربری",
                      name: "نام",
                      lastname: "نام خانوادگی",
                      email: "ایمیل",
                      phone: "تلفن",
                      role: "نقش",
                    }).map(([field, label]) => (
                      <div key={field} className="flex flex-col">
                        <span className="text-gray-600 font-medium">
                          {label}:
                        </span>
                        {isEditing ? (
                          <input
                            type="text"
                            value={editedData[field] || ""}
                            onChange={(e) =>
                              handleInputChange(field, e.target.value)
                            }
                            className="border border-gray-300 rounded px-2 py-1 text-gray-800"
                          />
                        ) : (
                          <span className="text-gray-800">
                            {userData[field]}
                          </span>
                        )}
                      </div>
                    ))}

                    <div className="flex flex-col">
                      <span className="text-gray-600 font-medium">ID:</span>
                      <span className="text-gray-800 text-xs">
                        {userData._id}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-350 h-[6%] m-0 flex justify-center items-center mt-3">
            <div className="w-[60%] h-[100%] flex justify-between items-center">
              <CostumBottom
                Styles={
                  "rounded-xl bg-[#DFE6E9] text-center w-[20%] h-[70px] flex items-center justify-center cursor-pointer"
                }
                text={"برگشت"}
                onclick={() => {
                  router.back();
                }}
              />

              <UserInfoBox
                UserName={currentUserData.username}
                Styles={"w-[55%] h-[70px] rounded-xl"}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
