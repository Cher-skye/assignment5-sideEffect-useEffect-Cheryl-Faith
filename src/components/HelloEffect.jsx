import React, { useEffect } from "react";

function Hello() {

    useEffect(() => {
        console.log("Component Mounted");
    }, []);

    return (
        <div></div>
    );
}

export default Hello;