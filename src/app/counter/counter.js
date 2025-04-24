"use client";

import { useState } from "react";

export const Counter = () => {

    const [count, setCount] = useState(0);

    return (
        <div>
            <h1>Counter Page</h1>
            <h2>Count: {count}</h2>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    )
}