import React, { useState } from "react";
const Counterm = (props) => {
    const [count, setcount] = useState(0);
    return <p>
        <h1>Count={count}</h1>
        <button onClick={() => setcount(count - 1)}>
            count-
        </button>
    </p>
}
export default Counterm;