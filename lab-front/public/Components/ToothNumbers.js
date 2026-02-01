"use client";
import Image from "next/image";

function ToothNumbers({ Teeth }) {
  const { tr, tl, br, bl } = Teeth;

  // console.log(`tr is : ${tr}`);
  return (
    <div className="flex items-center justify-center mt-3 bg-[#DFE6E9] mx-5 py-1 rounded-full">
      <div className="relative">
        <Image src={"/Images/tooth.png"} height={50} width={500} alt="Tooths" />
      </div>
      <div className="absolute top-27/80 left-13/20 transform -translate-x-1/2 -translate-y-1/2">
        <span
          className={`rounded-full ${
            tr[0] ? "bg-[#427aa1]" : "bg-[#DFE6E9]"
          } mx-1 px-1 border-2`}
        >
          {console.log(
            `rounded-full bg-[#${
              tr[0] ? "427aa1" : "DFE6E9"
            }] mx-1 px-1 border-2`,
          )}
          1
        </span>
        <span
          className={`rounded-full bg-[#${
            tr[1] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          2
        </span>
        <span
          className={`rounded-full bg-[#${
            tr[2] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          3
        </span>
        <span
          className={`rounded-full bg-[#${
            tr[3] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          4
        </span>
        <span
          className={`rounded-full bg-[#${
            tr[4] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          5
        </span>
        <span
          className={`rounded-full bg-[#${
            tr[5] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          6
        </span>
        <span
          className={`rounded-full bg-[#${
            tr[6] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          7
        </span>
        <span
          className={`rounded-full bg-[#${
            tr[7] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          8
        </span>
      </div>
      <div className="absolute top-27/80 left-7/20 transform -translate-x-1/2 -translate-y-1/2">
        <span
          className={`rounded-full bg-[#${
            tl[0] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          1
        </span>
        <span
          className={`rounded-full bg-[#${
            tl[1] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          2
        </span>
        <span
          className={`rounded-full bg-[#${
            tl[2] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          3
        </span>
        <span
          className={`rounded-full bg-[#${
            tl[3] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          4
        </span>
        <span
          className={`rounded-full bg-[#${
            tl[4] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          5
        </span>
        <span
          className={`rounded-full bg-[#${
            tl[5] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          6
        </span>
        <span
          className={`rounded-full bg-[#${
            tl[6] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          7
        </span>
        <span
          className={`rounded-full bg-[#${
            tl[7] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          8
        </span>
      </div>
      <div className="absolute top-31/80 left-13/20 transform -translate-x-1/2 -translate-y-1/2">
        <span
          className={`rounded-full bg-[#${
            br[0] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          1
        </span>
        <span
          className={`rounded-full bg-[#${
            br[1] ? "427AA1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          2
        </span>
        <span
          className={`rounded-full bg-[#${
            br[2] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          3
        </span>
        <span
          className={`rounded-full bg-[#${
            br[3] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          4
        </span>
        <span
          className={`rounded-full bg-[#${
            br[4] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          5
        </span>
        <span
          className={`rounded-full bg-[#${
            br[5] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          6
        </span>
        <span
          className={`rounded-full bg-[#${
            br[6] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          7
        </span>
        <span
          className={`rounded-full bg-[#${
            br[7] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          8
        </span>
      </div>
      <div className="absolute top-31/80 left-7/20 transform -translate-x-1/2 -translate-y-1/2">
        <span
          className={`rounded-full bg-[#${
            bl[0] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          1
        </span>
        <span
          className={`rounded-full bg-[#${
            bl[1] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          2
        </span>
        <span
          className={`rounded-full bg-[#${
            bl[2] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          3
        </span>
        <span
          className={`rounded-full bg-[#${
            bl[3] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          4
        </span>
        <span
          className={`rounded-full bg-[#${
            bl[4] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          5
        </span>
        <span
          className={`rounded-full bg-[#${
            bl[5] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          6
        </span>
        <span
          className={`rounded-full bg-[#${
            bl[6] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          7
        </span>
        <span
          className={`rounded-full bg-[#${
            bl[7] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2`}
        >
          8
        </span>
      </div>
    </div>
  );
}

export default ToothNumbers;
