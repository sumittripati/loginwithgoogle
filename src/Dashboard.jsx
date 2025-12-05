import React from 'react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const navigator = useNavigate()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const userInfo = localStorage.getItem('user-info')
    const userData = JSON.parse(userInfo)
    setUser(userData)
  }, [])
  const handleLogout = () => {
    localStorage.removeItem('user-info')
    navigator('/login')
  }
  return (
    <div>
      <h2>dashboard</h2>
      <h1>welcome {user?.name}</h1>
      <h3>{user?.email}</h3>
      <img src={user?.image} alt="image" />
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Dashboard
