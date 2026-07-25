import axios from "../utils/axios";
import React, { useState } from "react";
import { useEffect } from "react";

const Services = () => {
  const [first, setFirst] = useState("this is normal data");
  const [second, setSecond] = useState("this is very large data");

  const getUsers = () => {
    // const api = "https://fakestoreapi.com/users";

    axios
      .get("/users")
      .then((users) => {
        console.log(users);
        // setProducts(users.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    getUsers();
    console.log("Service Component is Created:");

    return () => {
      console.log("Service Component is deleted:");
    };
  }, [second]);

  return (
    <div>
      <h1>{first}</h1>
      <button
        onClick={() => setFirst("Normal Data has been Chnaged")}
        className="rounded bg-red-200 p-2 mb-10"
      >
        Change Normal Data
      </button>

      <h1>{second}</h1>
      <button
        onClick={() => setSecond("Large Data has been Changed")}
        className="rounded bg-blue-200 p-2 mb-10"
      >
        Change Large Data
      </button>
    </div>
  );
};

export default Services;
