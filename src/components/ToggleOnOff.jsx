import React, { useState, useEffect } from "react";

function ToggleOnOff() {
    const [isOn, setIsOn] = useState(false);

    useEffect(() => {
        if (isOn) {
            console.log("Effect is running");
        }
    }, [isOn]);

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>Toggle is {isOn ? "ON" : "OFF"}</h1>
            <button onClick={() => setIsOn(prev => !prev)}>
                {isOn ? "Turn OFF" : "Turn ON"}
            </button>
        </div>
    );
}

export default ToggleOnOff;