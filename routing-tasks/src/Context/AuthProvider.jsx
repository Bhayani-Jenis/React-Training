import React, { useState } from 'react'
import { authContext } from './AuthContext'


export const AuthContextProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(false)


  function login(role) {
    setIsLoading(true)
    setUser({ name: role === "admin" ? 'Admin Name' : "User Name", role: role })

    setTimeout(() => {
      setIsAuthenticated(true)
      setIsLoading(false)
    }, 2000)
  }

  function logout() {
    setIsAuthenticated(false)
    setUser(null)

  }

  return (
    <authContext.Provider value={{ login, logout, user, isAuthenticated, isLoading }}>
      {children}
    </authContext.Provider>
  )
}
