import React, { useState, useEffect } from "react";

function CounterOnce() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        setCount(prev => prev + 1);
    }, []);

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>Count: {count}</h1>
        </div>
    );
}

export default CounterOnce;