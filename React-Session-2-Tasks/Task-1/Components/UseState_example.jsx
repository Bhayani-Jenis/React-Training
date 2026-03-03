import { useState } from "react"

const UseStateExample = () => {
  const [age, setAge] = useState(0)
  const [name, setName] = useState("")
  return (
    <>
      <input type="text" onChange={(e) => setName(e.target.value)} />

      <h1>Name:{name}</h1>


      <h1>Age:{age}</h1>
      <button onClick={() => setAge(prev => prev + 1)}>Increment</button>

    </>
  )
}




export default UseStateExample
