import React from 'react'
import { useAuth } from '../Context/useAuth'
import { Link, Outlet } from 'react-router-dom'

const Dashboard = () => {
  const {user}=useAuth()
  return (
    <div>
      <h1>Dashboard</h1>
      <nav>
      {user.role==='admin'?<Link to='admin'>Go to Admin Page   </Link>:""}
      <Link to='profile'>Go To Profile Page</Link>
      </nav>
   
    </div>
  )
}

export default Dashboard
