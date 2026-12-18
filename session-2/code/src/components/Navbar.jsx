import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <div>
        <ul
          style={{
            display: "flex",
            listStyleType: "none",
            justifyContent: "end",
            gap: "20px",
            textDecoration: "none",
          }}
        >
          <li>
            <Link to="/home">Home</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/products">Products</Link>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
{
  /* <a href="contact.html"></a> */
}
