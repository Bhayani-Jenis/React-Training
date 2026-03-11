import React from 'react'
import { Link } from 'react-router-dom'

const NotFoundPage = () => {
  return (
    <div>
      <h1>Not Found Requested Page</h1>
      <Link to='/'>GoTo Home</Link>
    </div>
  )
}

export default NotFoundPage
