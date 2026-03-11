import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../Context/useAuth'
import { NavLink } from 'react-router-dom'
const Home = () => {
  const { user, isAuthenticated, logout } = useAuth()
  return (
    <div>
      <h1>Home</h1>
      <NavLink to='/about'>About  </NavLink>|
      {user ? <><NavLink to='/dashboard/profile'>Profile</NavLink>|
        <NavLink to='/dashboard'>Dashboard</NavLink>|</> : null}
      {isAuthenticated ? <button onClick={() => logout()}>  Log Out</button> : <Link to='/login'>  Login</Link>}

    </div>
  )
}

export default Home
