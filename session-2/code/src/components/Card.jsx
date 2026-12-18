import React from "react";

const Card = ({ product }) => {

  return (
    <>
      <h3>{product.productName}</h3>
      <p>Price: ${product.productPrice.toFixed(2)}</p>
    </>
  );
};

export default Card;
