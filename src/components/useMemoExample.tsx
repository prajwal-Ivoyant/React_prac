import { useMemo, useState } from "react";

export default function UseMemoExample() {
    const [num, setNum] = useState(0);

    const expensiveValue = useMemo(() => {
        console.log("Calculating...");
        let sum = 0;
        for (let i = 0; i < 100000000; i++) sum += i;
        return sum + num;
    }, [num]);

    return (
        <div>
            <h2>Result: {expensiveValue}</h2>
            <button onClick={() => setNum(num + 1)}>Change Num</button>
        </div>
    );
}
