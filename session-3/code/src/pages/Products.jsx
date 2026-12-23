import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const response = await axios.get("https://dummyjson.com/products");
    const productResult = await response.data.products;
    setProducts(productResult);
  };

  // called only once initially
  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      {products.length ? (
        products.map((product) => {
          return (
            <div key={product.id}>
              <Link to={`/products/${product.id}`}>
                <p>{product.title}</p>
              </Link>
            </div>
          );
        })
      ) : (
        <p>No Post Yet</p>
      )}
    </>
  );
};

export default Products;
