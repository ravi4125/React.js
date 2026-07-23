import React from "react";
import Card from "./Components/Card";
import Navbar from "./Components/Navbar";
import { useState } from "react";

const App = () => {
  const data = [
    {
      image:
        "https://images.unsplash.com/photo-1494232410401-ad00d5433cfa?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Tamara Dalda Ne Vaaro",
      artist: "Raj Gadhvi",
      added: false,
    },
    {
      image:
        "https://plus.unsplash.com/premium_photo-1776553444774-ccad091db4d5?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Jigri Bhaibandh",
      artist: "Rajan Kapra",
      added: false,
    },
    {
      image:
        "https://images.unsplash.com/photo-1483032469466-b937c425697b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Vela Vhalam Aavjo",
      artist: "Raj Gadhvi",
      added: false,
    },
    {
      image:
        "https://images.unsplash.com/photo-1631586552668-b31039d4921d?q=80&w=1174&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Jive Jiv no Nato",
      artist: "Parth Gadhavi",
      added: false,
    },
    {
      image:
        "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Radha Rani",
      artist: "Vishaldan Gadhvi",
      added: false,
    },
  ];

  const [songData, setSongData] = useState(data);

  const handleClick = (index) => {
    setSongData((prev) => {
      return prev.map((item, itemIndex) => {
        if (itemIndex === index) return { ...item, added: !item.added };
        return item;
      });
    });
  };

  return (
    <div className="w-full h-screen bg-zinc-300 ">
      <Navbar data={songData} />
      <div className="px-20 flex gap-10 mt-10 flex-wrap">
        {songData.map((obj, index) => (
          <Card
            data={obj}
            handleClick={handleClick}
            index={index}
            key={index}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
