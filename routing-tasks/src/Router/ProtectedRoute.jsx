import React from 'react'
import { useAuth } from '../Context/useAuth'
import { Outlet, Navigate, useLocation } from 'react-router-dom'
import Spinner from '../Component/Spinner'

const ProtectedRoute = () => {
  const { isAuthenticated, isLoading } = useAuth()
  const location=useLocation()

  if (isLoading) {
    return <Spinner />
  }

  return isAuthenticated ? <Outlet/> : <Navigate to='/login' replace state={{ from: location }} />
}

export default ProtectedRoute
