import { useState } from "react"
import UseEffect1 from "./Components/UseEffect-Ex-1"

function App() {
  let [flag,setFlag]=useState(true)
  return (
    <>
    {flag && <UseEffect1/>}
      <button onClick={()=>setFlag(false)}>Stop</button>
      <button onClick={()=>setFlag(true)}>Start</button>
      
    </>
  )
}

export default App
