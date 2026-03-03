import './App.css'
import Countcomponent from './Component/countContext'
import Counter from './Component/counter'
function App() {

  return (
    <>
      <Countcomponent>
        <Counter />
      </Countcomponent>
    </>
  )
}

export default App
