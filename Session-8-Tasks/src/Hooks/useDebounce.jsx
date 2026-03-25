import React, { useEffect, useState } from 'react'

const useDebounce = (e) => {
    const [debounced,setDebounced]=useState(e)
    useEffect(()=>{
        const timeout=setTimeout(() => {
            setDebounced(e)
        }, 1000);

        return ()=>clearTimeout(timeout)
    },[e])

  return debounced
}

export default useDebounce
