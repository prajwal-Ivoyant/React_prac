import React, { useEffect, useRef, useState } from "react";

export default function UseRefBeginner() {
    const [count, setCount] = useState(0);
    const renderCount = useRef(0);

    useEffect(() => {
        renderCount.current = renderCount.current + 1;
    });

    return (
        <div>
            <h2>Count: {count}</h2>
            <h3>Renders: {renderCount.current}</h3>

            <button onClick={() => setCount(count + 1)}>Increase</button>
        </div>
    );
}
