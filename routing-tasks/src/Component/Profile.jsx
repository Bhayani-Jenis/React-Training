import React from 'react'
import { useAuth } from '../Context/useAuth'

const Profile = () => {
  const {user}=useAuth()
  return (
    <div>
      <h1>Profile Page</h1>
      <p>Name:{user.name}</p>
      <p>Role:{user.role}</p>
    </div>
  )
}

export default Profile
