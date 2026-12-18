import React, { useState } from "react";
import Card from "../components/Card";

const Products = () => {
  const [products, setProducts] = useState([
    {
      productId: 1,
      productName: "Product 1",
      productPrice: 100,
    },
    {
      productId: 2,
      productName: "Product 2",
      productPrice: 200,
    },
    {
      productId: 3,
      productName: "Product 3",
      productPrice: 300,
    },
  ]);

  const productList = products.map((product) => {
    return (
      <>
        <Card product={product} />
      </>
    );
  });

  return <>{productList}</>;
};

export default Products;
