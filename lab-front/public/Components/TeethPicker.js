import Image from "next/image";
import { useEffect, useState } from "react";

function TeethPicker({
  Teeth = {
    tr: [0, 0, 0, 0, 0, 0, 0, 0],
    tl: [0, 0, 0, 0, 0, 0, 0, 0],
    br: [0, 0, 0, 0, 0, 0, 0, 0],
    bl: [0, 0, 0, 0, 0, 0, 0, 0],
  },
  setTeeth,
}) {
  const { tr, tl, br, bl } = Teeth;
  const [Tr, setTr] = useState(tr);
  const [Tl, setTl] = useState(tl);
  const [Br, setBr] = useState(br);
  const [Bl, setBl] = useState(bl);
  function createFinalString(tr, tl, br, bl) {
    let finalString = "tr=";
    tr.map((value, index) => {
      if (value === 1) finalString += index + 1;
    });
    finalString += "&tl=";
    tl.map((value, index) => {
      if (value === 1) finalString += index + 1;
    });
    finalString += "&br=";
    br.map((value, index) => {
      if (value === 1) finalString += index + 1;
    });
    finalString += "&bl=";
    bl.map((value, index) => {
      if (value === 1) finalString += index + 1;
    });
    return finalString;
  }
  useEffect(() => {
    const Resault = createFinalString(Tr, Tl, Br, Bl);
    setTeeth(Resault);
    console.log(Resault);
  }, [Tr, Tl, Br, Bl]);
  //   useEffect(() => {
  //     setTr();
  //     setTl();
  //     setBr();
  //     setBl(bl);
  //   }, [Teeth]);

  return (
    <div className="flex items-center justify-center mt-3 bg-[#DFE6E9] mx-5 py-1 rounded-full select-none touch-call-none">
      <div className="relative">
        <Image src={"/Images/tooth.png"} height={50} width={500} alt="Tooths" />
      </div>

      {/* Top Right */}
      <div className="absolute top-59/160 left-13/20 transform -translate-x-1/2 -translate-y-1/2">
        <span
          onClick={() => {
            Tr[0]
              ? setTr((i) => [0, i[1], i[2], i[3], i[4], i[5], i[6], i[7]])
              : setTr((i) => [1, i[1], i[2], i[3], i[4], i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Tr[0] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          1
        </span>
        <span
          onClick={() => {
            Tr[1]
              ? setTr((i) => [i[0], 0, i[2], i[3], i[4], i[5], i[6], i[7]])
              : setTr((i) => [i[0], 1, i[2], i[3], i[4], i[5], i[6], i[7]]);
            console.log(Tr);
          }}
          className={`rounded-full bg-[#${
            Tr[1] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          2
        </span>
        <span
          onClick={() => {
            Tr[2]
              ? setTr((i) => [i[0], i[1], 0, i[3], i[4], i[5], i[6], i[7]])
              : setTr((i) => [i[0], i[1], 1, i[3], i[4], i[5], i[6], i[7]]);
            console.log(Tr);
          }}
          className={`rounded-full bg-[#${
            Tr[2] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          3
        </span>
        <span
          onClick={() => {
            Tr[3]
              ? setTr((i) => [i[0], i[1], i[2], 0, i[4], i[5], i[6], i[7]])
              : setTr((i) => [i[0], i[1], i[2], 1, i[4], i[5], i[6], i[7]]);
            console.log(Tr);
          }}
          className={`rounded-full bg-[#${
            Tr[3] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          4
        </span>
        <span
          onClick={() => {
            Tr[4]
              ? setTr((i) => [i[0], i[1], i[2], i[3], 0, i[5], i[6], i[7]])
              : setTr((i) => [i[0], i[1], i[2], i[3], 1, i[5], i[6], i[7]]);
            console.log(Tr);
          }}
          className={`rounded-full bg-[#${
            Tr[4] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          5
        </span>
        <span
          onClick={() => {
            Tr[5]
              ? setTr((i) => [i[0], i[1], i[2], i[3], i[4], 0, i[6], i[7]])
              : setTr((i) => [i[0], i[1], i[2], i[3], i[4], 1, i[6], i[7]]);
            console.log(Tr);
          }}
          className={`rounded-full bg-[#${
            Tr[5] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          6
        </span>
        <span
          onClick={() => {
            Tr[6]
              ? setTr((i) => [i[0], i[1], i[2], i[3], i[4], i[5], 0, i[7]])
              : setTr((i) => [i[0], i[1], i[2], i[3], i[4], i[5], 1, i[7]]);
            console.log(Tr);
          }}
          className={`rounded-full bg-[#${
            Tr[6] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          7
        </span>
        <span
          onClick={() => {
            Tr[7]
              ? setTr((i) => [i[0], i[1], i[2], i[3], i[4], i[5], i[6], 0])
              : setTr((i) => [i[0], i[1], i[2], i[3], i[4], i[5], i[6], 1]);
            console.log(Tr);
          }}
          className={`rounded-full bg-[#${
            Tr[7] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          8
        </span>
        {/* بقیه دندان‌های TR به همین صورت */}
      </div>

      {/* Top Left */}
      <div className="absolute top-59/160 left-7/20 transform -translate-x-1/2 -translate-y-1/2">
        <span
          onClick={() => {
            Tl[0]
              ? setTl((i) => [0, i[1], i[2], i[3], i[4], i[5], i[6], i[7]])
              : setTl((i) => [1, i[1], i[2], i[3], i[4], i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Tl[0] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          1
        </span>
        <span
          onClick={() => {
            Tl[1]
              ? setTl((i) => [i[0], 0, i[2], i[3], i[4], i[5], i[6], i[7]])
              : setTl((i) => [i[0], 1, i[2], i[3], i[4], i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Tl[1] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          2
        </span>
        <span
          onClick={() => {
            Tl[2]
              ? setTl((i) => [i[0], i[1], 0, i[3], i[4], i[5], i[6], i[7]])
              : setTl((i) => [i[0], i[1], 1, i[3], i[4], i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Tl[2] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          3
        </span>
        <span
          onClick={() => {
            Tl[3]
              ? setTl((i) => [i[0], i[1], i[2], 0, i[4], i[5], i[6], i[7]])
              : setTl((i) => [i[0], i[1], i[2], 1, i[4], i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Tl[3] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          4
        </span>
        <span
          onClick={() => {
            Tl[4]
              ? setTl((i) => [i[0], i[1], i[2], i[3], 0, i[5], i[6], i[7]])
              : setTl((i) => [i[0], i[1], i[2], i[3], 1, i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Tl[4] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          5
        </span>
        <span
          onClick={() => {
            Tl[5]
              ? setTl((i) => [i[0], i[1], i[2], i[3], i[4], 0, i[6], i[7]])
              : setTl((i) => [i[0], i[1], i[2], i[3], i[4], 1, i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Tl[5] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          6
        </span>
        <span
          onClick={() => {
            Tl[6]
              ? setTl((i) => [i[0], i[1], i[2], i[3], i[4], i[5], 0, i[7]])
              : setTl((i) => [i[0], i[1], i[2], i[3], i[4], i[5], 1, i[7]]);
          }}
          className={`rounded-full bg-[#${
            Tl[6] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          7
        </span>
        <span
          onClick={() => {
            Tl[7]
              ? setTl((i) => [i[0], i[1], i[2], i[3], i[4], i[5], i[6], 0])
              : setTl((i) => [i[0], i[1], i[2], i[3], i[4], i[5], i[6], 1]);
          }}
          className={`rounded-full bg-[#${
            Tl[7] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          8
        </span>
      </div>

      {/* Bottom Right */}
      <div className="absolute top-34/80 left-13/20 transform -translate-x-1/2 -translate-y-1/2">
        <span
          onClick={() => {
            Br[0]
              ? setBr((i) => [0, i[1], i[2], i[3], i[4], i[5], i[6], i[7]])
              : setBr((i) => [1, i[1], i[2], i[3], i[4], i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Br[0] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          1
        </span>
        <span
          onClick={() => {
            Br[1]
              ? setBr((i) => [i[0], 0, i[2], i[3], i[4], i[5], i[6], i[7]])
              : setBr((i) => [i[0], 1, i[2], i[3], i[4], i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Br[1] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          2
        </span>
        <span
          onClick={() => {
            Br[2]
              ? setBr((i) => [i[0], i[1], 0, i[3], i[4], i[5], i[6], i[7]])
              : setBr((i) => [i[0], i[1], 1, i[3], i[4], i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Br[2] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          3
        </span>
        <span
          onClick={() => {
            Br[3]
              ? setBr((i) => [i[0], i[1], i[2], 0, i[4], i[5], i[6], i[7]])
              : setBr((i) => [i[0], i[1], i[2], 1, i[4], i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Br[3] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          4
        </span>
        <span
          onClick={() => {
            Br[4]
              ? setBr((i) => [i[0], i[1], i[2], i[3], 0, i[5], i[6], i[7]])
              : setBr((i) => [i[0], i[1], i[2], i[3], 1, i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Br[4] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          5
        </span>
        <span
          onClick={() => {
            Br[5]
              ? setBr((i) => [i[0], i[1], i[2], i[3], i[4], 0, i[6], i[7]])
              : setBr((i) => [i[0], i[1], i[2], i[3], i[4], 1, i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Br[5] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          6
        </span>
        <span
          onClick={() => {
            Br[6]
              ? setBr((i) => [i[0], i[1], i[2], i[3], i[4], i[5], 0, i[7]])
              : setBr((i) => [i[0], i[1], i[2], i[3], i[4], i[5], 1, i[7]]);
          }}
          className={`rounded-full bg-[#${
            Br[6] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          7
        </span>
        <span
          onClick={() => {
            Br[7]
              ? setBr((i) => [i[0], i[1], i[2], i[3], i[4], i[5], i[6], 0])
              : setBr((i) => [i[0], i[1], i[2], i[3], i[4], i[5], i[6], 1]);
          }}
          className={`rounded-full bg-[#${
            Br[7] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          8
        </span>
      </div>

      {/* Bottom Left */}
      <div className="absolute top-34/80 left-7/20 transform -translate-x-1/2 -translate-y-1/2">
        <span
          onClick={() => {
            Bl[0]
              ? setBl((i) => [0, i[1], i[2], i[3], i[4], i[5], i[6], i[7]])
              : setBl((i) => [1, i[1], i[2], i[3], i[4], i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Bl[0] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          1
        </span>
        <span
          onClick={() => {
            Bl[1]
              ? setBl((i) => [i[0], 0, i[2], i[3], i[4], i[5], i[6], i[7]])
              : setBl((i) => [i[0], 1, i[2], i[3], i[4], i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Bl[1] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          2
        </span>
        <span
          onClick={() => {
            Bl[2]
              ? setBl((i) => [i[0], i[1], 0, i[3], i[4], i[5], i[6], i[7]])
              : setBl((i) => [i[0], i[1], 1, i[3], i[4], i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Bl[2] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          3
        </span>
        <span
          onClick={() => {
            Bl[3]
              ? setBl((i) => [i[0], i[1], i[2], 0, i[4], i[5], i[6], i[7]])
              : setBl((i) => [i[0], i[1], i[2], 1, i[4], i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Bl[3] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          4
        </span>
        <span
          onClick={() => {
            Bl[4]
              ? setBl((i) => [i[0], i[1], i[2], i[3], 0, i[5], i[6], i[7]])
              : setBl((i) => [i[0], i[1], i[2], i[3], 1, i[5], i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Bl[4] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          5
        </span>
        <span
          onClick={() => {
            Bl[5]
              ? setBl((i) => [i[0], i[1], i[2], i[3], i[4], 0, i[6], i[7]])
              : setBl((i) => [i[0], i[1], i[2], i[3], i[4], 1, i[6], i[7]]);
          }}
          className={`rounded-full bg-[#${
            Bl[5] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          6
        </span>
        <span
          onClick={() => {
            Bl[6]
              ? setBl((i) => [i[0], i[1], i[2], i[3], i[4], i[5], 0, i[7]])
              : setBl((i) => [i[0], i[1], i[2], i[3], i[4], i[5], 1, i[7]]);
          }}
          className={`rounded-full bg-[#${
            Bl[6] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          7
        </span>
        <span
          onClick={() => {
            Bl[7]
              ? setBl((i) => [i[0], i[1], i[2], i[3], i[4], i[5], i[6], 0])
              : setBl((i) => [i[0], i[1], i[2], i[3], i[4], i[5], i[6], 1]);
          }}
          className={`rounded-full bg-[#${
            Bl[7] ? "427aa1" : "DFE6E9"
          }] mx-1 px-1 border-2 cursor-pointer`}
        >
          8
        </span>
      </div>
    </div>
  );
}

export default TeethPicker;
