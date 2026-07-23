import React from "react";

const Card = ({ values, handleCLick, index }) => {
  const { image, name, profession, friends } = values;

  return (
    <div className="w-52 bg-white rounded-md overflow-hidden ">
      <div className="w-full h-40 bg-sky-200 ">
        <img
          className="w-full h-full object-cover object-[center-top]"
          src={image}
          alt=""
        />
      </div>
      <div className="w-full p-3">
        <h3 className="text-xl font-semibold">{name}</h3>
        <h5 className="text-xs">{profession}</h5>
        <button
          onClick={() => handleCLick(index)}
          className="mt-4 px-3 py-1 text-xs text-white bg-blue-500"
        >
          {friends === true ? "Friend" : "Add Friend"}
        </button>
      </div>
    </div>
  );
};

export default Card;

// task :- humara data actually main app component mein hoga aur hum use props ke through pass karege cards mein, har card par ek add friend button hoga and humein add friend button par click hone par alert dena hai
