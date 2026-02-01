import Image from "next/image";
export default function UserInfoBox({ Styles, UserName }) {
  return (
    <div
      className={`bg-[#DFE6E9] h-[50px] rounded-full flex items-center justify-around px-5 m-0 ${Styles}`}
    >
      <p className="bg-[#2D3436] p-3 px-6 text-white rounded-full text-xs mr-2">
        {UserName}
      </p>
      <div className="flex items-center justify-center">
        <p className="text-sm mr-1">: وارد شده به عنوان </p>
        <Image
          src={"/Images/icons/profile-user.png"}
          width={35}
          height={35}
          alt="User"
        />
      </div>
    </div>
  );
}
