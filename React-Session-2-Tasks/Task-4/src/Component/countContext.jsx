import { useState } from "react";
import { createContext } from "react";


const CountContext = createContext(null)

const CountComponent = ({ children }) => {
    const [count, setCount] = useState(5)
    return (
        <CountContext.Provider value={[count, setCount]}>
            {children}
        </CountContext.Provider>
    )
}

export default CountComponent
export { CountContext }