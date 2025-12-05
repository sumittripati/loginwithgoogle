import React, { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const RZefreshHandler = ({setIsAuthenicated}) => {
    const navigate = useNavigate()
    const location = useLocation()

    useEffect(() => {
       const data = localStorage.getItem('user-info')
       const token = JSON.parse(data)?.token
       if(token){
        setIsAuthenicated(true)
        if(location.pathname === '/' || location.pathname === '/login' ){
            navigate('/dashboard', {replace: false})
        }
       }
    }, [location, navigate, setIsAuthenicated])
  
  return null
}

export default RZefreshHandler
