import React, { useContext } from "react";
import { UserContext } from "../Context/Context";
import { useNavigate, useParams } from "react-router-dom";

const Userdetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const { users } = useContext(UserContext);
  console.log(users[id]);

  return (
    <div>
      <h1 className="text-4xl font-bold text-red-200">{users[id].username}</h1>
      <h3 className="text-red-400">{users[id].city}</h3>
      <button
        onClick={() => navigate(-1)}
        className="mt-5  rounded-md bg-red-100 p-2"
      >
        Go Back
      </button>
    </div>
  );
};

export default Userdetails;
