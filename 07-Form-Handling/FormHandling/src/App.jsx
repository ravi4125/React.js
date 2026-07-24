import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";

const App = () => {
  // =========================== useRef ===========================

  // const name = useRef(null);
  // const age = useRef(null);

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log(name.current.value, age.current.value);
  // };

  // ====================== controlled Component ======================

  // const [val, setVal] = useState({ name: "", email: "" });

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log(val);
  // };

  // ====================== react hook form ======================

  const { register, handleSubmit } = useForm();

  return (
    // =========================== useRef ===========================

    // <form action="" onSubmit={handleSubmit}>
    //   <input ref={name} placeholder="name" type="text" />
    //   <input ref={age} placeholder="age" type="text" />
    //   <input type="submit" />
    // </form>

    // ====================== controlled Component ======================

    // <form action="" onSubmit={handleSubmit}>
    //   <input
    //     onChange={(e) => setVal({ ...val, name: e.target.value })}
    //     type="text"
    //     placeholder="name"
    //   />
    //   <input
    //     onChange={(e) => setVal({ ...val, email: e.target.value })}
    //     type="email"
    //     placeholder="email"
    //   />
    //   <input type="submit" />
    // </form>

    // ====================== react hook form ======================

    <form action="" onSubmit={handleSubmit((data) => console.log(data))}>
      <input {...register("name")} type="text" placeholder="name" />
      <input {...register("email")} type="email" placeholder="email" />
      <input type="submit" />
    </form>
  );
};

export default App;
