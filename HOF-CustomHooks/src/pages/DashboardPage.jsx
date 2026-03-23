import React from 'react'
import withAuth from '../Components/withAuth'
const DashboardPage = (props) => {
  return (
    <div>
      <h1>Dashboardpage</h1>
      {props.token && <h5>{props.token}</h5>}
    </div>
  )
}

const AuthDashboardPage = withAuth(DashboardPage)

export default AuthDashboardPage
