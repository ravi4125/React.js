import { Link, Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import Show from "./Components/Show";
import Services from "./Components/Services";

const App = () => {
  // const [products, setProducts] = useState([]);

  // const getProducts = () => {
  //   const api = "https://fakestoreapi.com/products";

  //   axios
  //     .get(api)
  //     .then((products) => {
  //       console.log(products);
  //       setProducts(products.data);
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //     });
  // };

  // const addProducts = () => {
  //   const api = "https://fakestoreapi.com/products";

  //   axios
  //     .post(api, {
  //       title: "test product",
  //       price: 15.5,
  //       description: "lorem ipsum set",
  //       image: "https://i.pravatar.cc",
  //       category: "electronic",
  //     })
  //     .then((res) => {
  //       console.log(res);
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //     });
  // };

  // console.log(products);

  return (
    <div className="pt-[5%] pl-[5%]">
      <nav className="flex justify-center gap-10">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/show">Show</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/show" element={<Show />} />
        <Route path="/services" element={<Services />} />
      </Routes>

      {/* <button onClick={getProducts} className="rounded px-5 py-2 bg-red-500">
        Call Product API
      </button>

      <br />
      <br />

      <button onClick={addProducts} className="rounded px-5 py-2 bg-red-500">
        Save New Product API
      </button>

      <hr className="my-10 mr-15" /> */}

      {/* <ul className="mr-15">
        {products.length > 0 ? (
          products.map((p) => (
            <li className="mb-3 rounded p-5 bg-red-300">{p.title}</li>
          ))
        ) : (
          <h1>Loading....</h1>
        )}
      </ul> */}
    </div>
  );
};

export default App;
