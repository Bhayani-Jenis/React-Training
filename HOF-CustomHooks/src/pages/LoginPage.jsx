import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const LoginPage = () => {
  const navigate = useNavigate()
  function handleclick() {
    localStorage.setItem("token", "valid")
    navigate('/dashboard', { replace: true })
  }

  return (
    <div>
      <h1>Login</h1>
      <button onClick={handleclick}>Click Button To Login</button>
    </div>
  )
}

export default LoginPage
