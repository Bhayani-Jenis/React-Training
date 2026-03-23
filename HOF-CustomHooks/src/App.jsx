import './App.css'
import AuthDashboardPage from './pages/DashboardPage'
import SearchBarPage from './pages/SearchBarPage'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/dashboard' element={<AuthDashboardPage />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/search' element={<SearchBarPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
