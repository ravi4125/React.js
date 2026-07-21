import React from "react";

const Cards = () => {
  const data = [
    {
      name: "Mahiya ve",
      description: "The name of the card that will be displayes",
    },
    {
      name: "Junoon",
      description: "The name of the card that will be displayes",
    },
  ];

  const handleClick = () => {
    alert("Heyyy");
  };

  return (
    <div className="w-full h-screen bg-zinc-300 flex flex-col gap-4 justify-center items-center">
      {data.map((item, index) => (
        <div key={index} className="w-90 px-3 py-2 bg-zinc-100 rounded">
          <h3 className="text-xl font-semibold"> {item.name}</h3>
          <p className="text-xs mt-2">{item.description}</p>
          {/* <button
            onClick={() => alert("Heyyy")}
            className="px-2 py-1 bg-blue-400 text-xs font-semibold text-zinc-100 rounded mt-3"
          >
            Download Now
          </button> */}
          <button
            onClick={handleClick}
            className="px-2 py-1 bg-blue-400 text-xs font-semibold text-zinc-100 rounded mt-3"
          >
            Download Now
          </button>
        </div>
      ))}
    </div>
  );
};

export default Cards;
