import React from "react";
import Card from "./Components/Card";
import Cards from "./Components/Cards";

function App() {
  // console.log("Hello");

  // const name = "Ravi";
  // const name2 = "Panchal";

  // const calc = (12 * 13) / 18;

  // const data = ["ravi", "om", "sumit", "priya"];

  // ========================

  // const data = ["ravi", "om", "sumit", "mayank"];

  return (
    // <div>
    //   {name} {name2} {calc}
    //   <h1>{data.map(() => 12)}</h1>
    //   {data.map((value, index) => (
    //     <h1 key={index}>Hey</h1>
    //   ))}
    // </div>

    // ========================

    // <div>
    //   {data.map((elem, index) => (
    //     <div key={index} className="px-3 py-4 bg-zinc-300 rounded-md w-fit">
    //       {elem}
    //     </div>
    //   ))}
    // </div>

    // ========================
    <>
      {/* <Card /> */}
      <Cards />
    </>
  );
}

export default App;
