// import './App.css'
import ProductPage from './Components/ProductPage'
import {ProductProvider} from './Context/ProductProvider'

function App() {

  return (
    <>
    <ProductProvider>
      <ProductPage/>
    </ProductProvider>
    </>
  )
}

export default App
