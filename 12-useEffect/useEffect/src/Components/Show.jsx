import React, { useEffect } from "react";
import { useState } from "react";
import axios from "../utils/axios";

const Show = () => {
  const [products, setProducts] = useState([]);

  const getProducts = () => {
    // const api = "https://fakestoreapi.com/products";

    axios
      .get("/products")
      .then((products) => {
        // console.log(products);
        setProducts(products.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      <button onClick={getProducts} className="rounded px-5 py-2 bg-red-500">
        Call Product API
      </button>

      <hr />

      <ul className="pt-5 mr-15">
        {products.length > 0 ? (
          products.map((p) => (
            <li key={p.id} className="mb-3 rounded p-5 bg-red-300">
              {p.title}
            </li>
          ))
        ) : (
          <h1>Loading....</h1>
        )}
      </ul>
    </div>
  );
};

export default Show;
