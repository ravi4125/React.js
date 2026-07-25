import React from "react";
import { useEffect } from "react";

const Services = () => {
  useEffect(() => {
    console.log("Service Component is Created:");

    return () => {
      console.log("Service Component is deleted:");
    };
  });

  return <div>Services</div>;
};

export default Services;
