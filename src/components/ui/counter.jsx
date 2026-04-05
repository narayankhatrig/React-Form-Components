import React from "react";

const Counter = () => {
    let count =0;

    return <div>
        <p>{count}</p>
        <div>
            <button>Increment</button>
            <button>Decrement</button>
        </div>
    </div>;
};

export default Counter;