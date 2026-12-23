import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const ProductDetails = () => {
  const [product, setProduct] = useState({});
  const { pid } = useParams();

  const getProductDetails = async () => {
    const response = await axios.get(`https://dummyjson.com/products/${pid}`);
    const productResult = await response.data;
    console.log(productResult);
    setProduct(productResult);
  };

  useEffect(() => {
    getProductDetails();
  }, []);

  return <div>Product Details</div>;
};

export default ProductDetails;
