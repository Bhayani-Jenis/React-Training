import { useContext } from "react";
import { CountContext } from "./countContext";

const Counter = () => {
    const [count, setCount] = useContext(CountContext);

    return (
        <>
            <h1>{count}</h1>
            <button onClick={() => setCount(prev => prev + 1)}>Increase</button>
        </>
    );
};

export default Counter;