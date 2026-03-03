import { useEffect, useState } from "react"

const UseEffect1 = () => {
    let [count, setCount] = useState(0)

    useEffect(() => {
        const intervalobj = setInterval(() => {
            setCount(prev => prev + 1)
        }, 1000)

        return () => clearInterval(intervalobj)
    }, [])


    return (
        <>

            <h1>Count:{count}</h1>
        </>

    )
}


export default UseEffect1
