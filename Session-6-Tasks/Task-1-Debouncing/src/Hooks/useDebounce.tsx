import { useEffect, useState } from "react"

type ApiResponce<T>={
    products:T[]
}

const useDebounce = <T,>(query: string, delay: number):[T[],string|null] => {
    const [data, setData] = useState<T[]>([])
    const [error, setError] = useState<string|null>(null)
    

    useEffect(() => {
        const timeout = setTimeout(() => {
            fetch(`https://dummyjson.com/products/search?q=${query}`)
                .then(res => res.json())
                .then((data:ApiResponce<T>)=>setData(data.products))
                .catch(setError)

        }, delay)

        return () => clearTimeout(timeout)
    }, [query,delay])

    return [ data, error ]
}

export default useDebounce
