import React from 'react'
import { useAuth } from '../Context/useAuth'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate=useNavigate()
  const { login, isLoading } = useAuth()

  return (
    <div>
      <h1>Login</h1>
      <button onClick={() => login("admin",navigate)} disabled={isLoading}>Login as Admin</button>
      <button onClick={() => login("user",navigate)} disabled={isLoading}>Login as User</button>
    </div>
  )
}

export default Login
