import React from 'react'
import Dashboard from '../Component/Dashboard'
import { Outlet } from 'react-router-dom'

const DashboardPage = () => {
  return (
    <div>
      <Dashboard/>
      <Outlet/>
    </div>
  )
}

export default DashboardPage


