import { useState } from "react";

const User = () => {
  // useState is allowing to add state inside function based component
  // [state variable, method to update it] = useState(initial value)
  const [num, setNum] = useState(90);

  const [user, setUser] = useState({
    name: "John Doe",
    email: "john@gmail.com",
    contact: 999999999,
  });

  return (
    <>
      <ul>
        <li>User Name: {user.name}</li>
        <li>User Email: {user.email}</li>
        <li>User Contact: {user.contact}</li>
      </ul>
    </>
  );
};

export default User;
