import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const Notfound = () => {
   const navigate = useNavigate()
  return (
    <div>
      <h2>not found</h2>
      <button onClick={() => navigate('/login')}>google login</button>
    </div>
  )
}

export default Notfound
