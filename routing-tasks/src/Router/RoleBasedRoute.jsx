import React from 'react'
import {useAuth} from '../Context/useAuth'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import UnAuthorizedPage from '../Pages/UnAuthorizedPage'
const RoleBasedRoute = ({allowedRoles}) => {
    const {user,isAuthenticated}=useAuth()
    const location=useLocation()
    if(!isAuthenticated){
      return <Navigate to='/login' replace state={{ from: location }}/>
    }
    

  return allowedRoles.includes(user.role)?<Outlet/>:<Navigate to='/unauthorized' replace state={{ from: location }}/>
}

export default RoleBasedRoute
