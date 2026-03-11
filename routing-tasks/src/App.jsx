import './App.css'
import Router from './Router/Router'
import { AuthContextProvider } from './Context/AuthProvider'
function App() {
  return (
    <AuthContextProvider>
      <Router />
    </AuthContextProvider>
  )
}

export default App
