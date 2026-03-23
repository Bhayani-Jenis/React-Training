import React, { useEffect, useState } from 'react'

const useDebouncing = (searchInput, delay) => {
    const [data, setData] = useState(null)

    useEffect(() => {
        if (searchInput == "") return;
        let timeoutinstance = setTimeout(() => {
            fetch(`https://dummyjson.com/products/search?q=${searchInput}`)
                .then(res => res.json())
                .then(data => setData(data))
                // .then(console.log) 
                .catch(err => console.log(err))
        }, delay)

        return () => clearTimeout(timeoutinstance)
    }, [searchInput])

    return data;
}

export default useDebouncing
