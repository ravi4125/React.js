import React, { useState } from "react";
import Exercise from "./Components/Exercise";

const App = () => {
  const data = [
    {
      name: "Ravi",
      profession: "Photographer",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      friends: false,
    },
    {
      name: "Om",
      profession: "Data analysis",
      image:
        "https://images.unsplash.com/photo-1634581097148-2b815b7ec698?q=80&w=732&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      friends: false,
    },
    {
      name: "Sumit",
      profession: "Developer",
      image:
        "https://plus.unsplash.com/premium_photo-1731445565643-416b36f9c1a9?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      friends: false,
    },
    {
      name: "Mayank",
      profession: "Video editor",
      image:
        "https://plus.unsplash.com/premium_photo-1731385782736-2ea0ee2ab2ce?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      friends: false,
    },
  ];

  // State jaha banti hai wahi modify kii jaa skti haii
  // const [realData, setRealData] = useState(data);

  // const handleFriendsButton = (CardIndex) => {
  //   setRealData((prev) => {
  //     return prev.map((item, index) => {
  //       if (index === CardIndex) {
  //         return { ...item, friends: !item.friends };
  //       }
  //       return item;
  //     });
  //   });
  // };

  // Exercise ===========================================================

  const [raw, setRaw] = useState(data);

  const handleClick = (changingIndex) => {
    setRaw((prev) => {
      return prev.map((item, index) => {
        if (index === changingIndex)
          return {
            ...item,
            friends: !item.friends,
          };
        return item;
      });
    });
  };

  return (
    // <div>
    //   <div className="w-full h-screen bg-zinc-300 flex gap-4 items-center justify-center">
    //     {/* {data.map((item, index) => (
    //       // <Card key={index}
    //       //   image={item.image}
    //       //   name={item.name}
    //       //   profession={item.profession}
    //       // />
    //       <Card key={index} values={item} />
    //     ))} */}

    //     {/* ======================================================== */}

    //     {realData.map((item, index) => (
    //       <Card
    //         key={index}
    //         index={index}
    //         handleCLick={handleFriendsButton}
    //         values={item}
    //       />
    //     ))}
    //   </div>
    // </div>

    //  ========================== Exercise ==========================

    <div>
      <div className="w-full h-screen bg-zinc-300 flex gap-4 items-center justify-center">
        {raw.map((item, index) => (
          <Exercise
            key={index}
            handleClick={handleClick}
            values={item}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
