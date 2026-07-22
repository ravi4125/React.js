import React from "react";
import { useState } from "react";

const App = () => {
  // const ans = useState(0);
  //  ans[0] = value
  //  ans[1] = function(){}

  // const ans = useState({ name: "Ravi" });
  // console.log(ans[0]); // {name: 'Ravi'}
  // ans[1]

  // const [score, setScore] = useState(100);
  // const [banned, setBanned] = useState(false);

  // ==================================================================

  // const [val, setVal] = useState(12);

  // ==================================================================

  // const [val, setVal] = useState({ name: "Ravi", isBanned: false });

  // 06 - Mastering useState() ======================================

  // const [val, setVal] = useState({ name: "Ravi", isBanned: false });

  // ==================================================================

  // const [val, setVal] = useState([1, 2, 3, 4, 5, 6]);

  // ==================================================================

  const [val, setVal] = useState([
    {
      name: "Ravi",
      age: 21,
    },
    {
      name: "Om",
      age: 21,
    },
    {
      name: "Sumit",
      age: 27,
    },
  ]);

  return (
    // <div className="p-4 flex gap-10">
    //   <div>
    //     <h1>{score}</h1>
    //     <button
    //       onClick={() => setScore(200)}
    //       className="px-2 py-1 mt-2 rounded-full text-xs bg-blue-500 text-white"
    //     >
    //       Change
    //     </button>
    //   </div>

    //   <div>
    //     <h1>{banned.toString()}</h1>
    //     <button
    //       onClick={() => setBanned(!banned)}
    //       className="px-2 py-1 mt-2 rounded-full text-xs bg-blue-500 text-white"
    //     >
    //       Bann karo
    //     </button>
    //   </div>
    // </div>

    // ==================================================================

    // <div className="p-4">
    //   <h1>{val}</h1>
    //   <button
    //     onClick={() => setVal((prev) => prev + 1)}
    //     className="px-3 py-1 bg-blue-400 rounded-full"
    //   >
    //     Change Karo
    //   </button>
    // </div>

    // ==================================================================

    // <div className="p-4">
    //   <h1>name: {val.name}</h1>
    //   <h2>Banned: {val.isBanned.toString()}</h2>
    //   <button
    //     onClick={() => setVal({ ...val, isBanned: !val.isBanned })}
    //     className="px-3 py-1 bg-blue-500 rounded-full text-white"
    //   >
    //     Change
    //   </button>
    // </div>

    // 06 - Mastering useState() ======================================

    // <div className="p-4">
    //   <h1>name: {val.name}</h1>
    //   <h2>Banned: {val.isBanned.toString()}</h2>
    //   <button
    //     onClick={() => setVal({ ...val, isBanned: !val.isBanned })}
    //     className={`px-3 py-1 ${val.isBanned ? "bg-blue-500" : "bg-red-500"} rounded-full text-white`}
    //   >
    //     Change
    //   </button>
    // </div>

    // ==================================================================

    // <div>
    //   <button
    //     onClick={() => {
    //       setVal({ ...val, gender: "male" });
    //       console.log(val);
    //     }}
    //   >
    //     Click
    //   </button>
    // </div>

    // ==================================================================

    // <div className="p-5 ">
    //   {val.map((item) => (
    //     <h1>{item}</h1>
    //   ))}
    //   <button
    //     onClick={() =>
    //       setVal(() => {
    //         return val.filter((item, index) => index != val.length - 1);
    //       })
    //     }
    //     className="px-2 py-1 text-xs text-white rounded-full bg-blue-500"
    //   >
    //     Click
    //   </button>
    // </div>

    // ==================================================================

    // <div className="p-5">
    //   {val.map((item) => {
    //     return <h1>{item}</h1>;
    //   })}
    //   <button
    //     // onClick={() => setVal(() => val.filter((item, index) => index != 2))}
    //     onClick={() => setVal(() => val.filter((item) => item % 2 !== 0))}
    //     className="px-2 py-1 text-xs text-white rounded-full bg-blue-500"
    //   >
    //     Click
    //   </button>
    // </div>

    // ==================================================================

    // <div className="p-5">
    //   {val.map((item) => (
    //     <h1>{item}</h1>
    //   ))}
    //   <button
    //     onClick={() => setVal([...val, 7])}
    //     className="px-2 py-1 text-xs text-white rounded-full bg-blue-500"
    //   >
    //     Click
    //   </button>
    // </div>

    // ==================================================================

    <div className="p-5">
      {val.map((item) => (
        <div>
          <h1>{item.name}</h1>
          <h2>{item.age}</h2>
        </div>
      ))}
      <button
        onClick={() =>
          setVal(() =>
            val.map((item) =>
              item.name === "Sumit" ? { name: "Sumit", age: 28 } : item,
            ),
          )
        }
        className="px-2 py-1 text-xs text-white rounded-full bg-blue-500"
      >
        Click
      </button>
    </div>
  );
};

export default App;
