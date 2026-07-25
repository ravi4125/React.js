import React from "react";
import { useState } from "react";
import { createContext } from "react";

export const UserContext = createContext();

const Context = (props) => {
  const [users, setUsers] = useState([
    {
      id: 0,
      username: "Ravi",
      city: "USA",
    },
    {
      id: 1,
      username: "Sumit",
      city: "MUM",
    },
    {
      id: 2,
      username: "Om",
      city: "AHM",
    },
  ]);

  // console.log(props);
  return (
    <UserContext.Provider value={{ users, setUsers }}>
      {props.children}
    </UserContext.Provider>
  );
};

export default Context;
