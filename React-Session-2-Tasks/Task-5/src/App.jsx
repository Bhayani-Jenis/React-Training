
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [width, setWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 0)


  useEffect(() => {
    window.addEventListener("resize",()=>{
      setWidth(window.innerWidth);
    })    
    return ()=>window.removeEventListener("resize",()=>{
      setWidth(window.innerWidth);
    })
  }, [width])

  return (
    <>
      <h1>width::{width}</h1>
    </>
  )
}

export default App
