import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="mt-10 flex justify-center gap-10">
      <NavLink to="/">
        {(e) => {
          return (
            <span className={[e.isActive ? "text-red-300 font-bold" : ""]}>
              Home
            </span>
          );
        }}
      </NavLink>
      <NavLink
        style={(e) => {
          return {
            color: e.isActive ? "#FCA5A5" : "",
            fontWeight: e.isActive ? "bold" : "",
          };
        }}
        to="/user"
      >
        User
      </NavLink>
      <NavLink
        // className={(e) => {
        //   return [
        //     e.isActive ? "text-red-200" : "",
        //     e.isActive ? "font-bold" : ""
        //   ].join("")
        // }} // Error this code

        className={({ isActive }) => (isActive ? "text-red-300 font-bold" : "")}
        to="/about"
      >
        About
      </NavLink>
    </nav>
  );
};

export default Navbar;
