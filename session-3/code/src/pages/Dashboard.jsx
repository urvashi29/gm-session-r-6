import React, { useState, useEffect } from "react";

const Dashboard = () => {
  let a = 10;
  const [age, setAge] = useState(0);
  const [count, setCount] = useState(0);

  // execute only once in mouting phase
  useEffect(() => {
    console.log("Initially rendered!");
  }, []);

  // updatation phase
  useEffect(() => {
    console.log("Age is updated!");
  }, [age]);

  // executed on every phase
  useEffect(() => {
    console.log("Executed Everytime!");
  });

  // umounting phase
  useEffect(() => {
    return () => {
      // clearInterval()
      // clearTimeout()
      // remove events
      console.log("Component is unmounted!");
    };
  }, []);

  const update = () => {
    setAge(age + 1);
    a = a + 1;
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Age: {age}</p>
      <p>{a}</p>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Inc</button>
      <button onClick={update}>Update</button>
    </div>
  );
};

export default Dashboard;
