import React from 'react'
import { Navigate } from 'react-router-dom'

const withAuth = (Component) => {
  return function Enhanced(props) {
    const token = localStorage.getItem("token")
    if (!token) {
      return <Navigate to="/login" replace />
    }
    return <Component {...props} token={token} />

  }
}

export default withAuth
