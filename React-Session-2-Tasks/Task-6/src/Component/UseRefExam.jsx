import React, { useEffect, useRef, useState } from 'react'

const UseRefExam = () => {
    const inputref=useRef(null)
    const [data,setData]=useState()
    useEffect(()=>{        
        inputref.current.focus()    
    },[])  

  return (

    <div>
    <input type="text" ref={inputref} />
    <button onClick={()=>setData(inputref.current.value)}>send</button>
    <h1>name:{data}</h1>
    </div>
  )
}

export default UseRefExam
