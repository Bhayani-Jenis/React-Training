import React from 'react'
import Login from '../Component/Login'
import { useAuth } from '../Context/useAuth'
import { Navigate, useLocation } from 'react-router-dom'

const LoginPage = () => {
  const {isAuthenticated}=useAuth()
  const location=useLocation()
  const path=location.state?.from?.pathname

  if(isAuthenticated){
    return <Navigate to={path||"/dashboard"} replace/>
  }
  
  return (
    <div>
      <Login/>
    </div>
  )
}

export default LoginPage
