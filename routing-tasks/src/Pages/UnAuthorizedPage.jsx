import React from 'react'
import Unauthorized from '../Component/Unauthorized'
import { Link } from 'react-router-dom'

const UnAuthorizedPage = () => {
  return (
    <div>
      <Unauthorized/>
      <Link to='/'>Go To Home</Link>
    </div>
  )
}

export default UnAuthorizedPage
