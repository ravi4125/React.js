import React from "react";
import { useState } from "react";

const Example = () => {
  // const statedate = useState(false);
  // const val = statedate[0];
  // const updater = statedate[1];

  const [val, setVal] = useState(false);

  return (
    <div>
      {/* Print bahar jaoo if val is false and print mat jaoo if val is true */}
      <h1>{val === false ? "BAHAR JAO" : "MAT JAAO"}</h1>
      <button onClick={() => setVal(!val)} className="px-2 py-1 bg-blue-300">
        Change
      </button>
    </div>
  );
};

export default Example;
