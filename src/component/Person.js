import React, { useState } from "react";
const Person = (props) => {
  const [count, setcount] = useState(0);
  return <p>
    <h2>Count={count}</h2>
    <button onClick={() => setcount(count + 1)}>
      count+
    </button>
    <button onClick={() => setcount(count-1)}>
      count-
    </button>
  </p>
}
export default Person;