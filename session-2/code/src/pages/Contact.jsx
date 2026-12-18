import React, { useState } from "react";
import Banner from "../components/Banner";

const Contact = () => {
  const [email, setEmail] = useState("admin@gmail.com");

  const [details, setDetails] = useState({
    contactNumber: 999999999,
    address: "123, ABC Street, XYZ City",
  });

  const update = () => {
    setEmail("admin123@gmail.com");
    setDetails({ ...details, contactNumber: 666666666 });
  };

  return (
    <>
      <Banner display="Contact" />
      <p>
        You can reach us at +91 {details.contactNumber} {details.address}
      </p>
      <p>Email: {email}</p>
      <button onClick={update}>Update</button>
    </>
  );
};

export default Contact;

{
  /* <button onclick="updateEmail()"></button>  */
}
