import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../Context/Context.jsx";

const User = () => {
  const { users, setUsers } = useContext(UserContext);

  return (
    <div>
      <h1 className="text-3xl">User List</h1>
      <div className="flex flex-col w-1/2 mt-10  ">
        {users.map((u) => (
          <Link
            key={u.id}
            to={`/user/${u.id}`}
            className="mb-3 p-3  bg-blue-100"
          >
            {u.username}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default User;
