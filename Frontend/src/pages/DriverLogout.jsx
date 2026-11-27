import React, { useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const DriverLogout = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')

    axios.get(`${import.meta.env.VITE_BASE_URL}/drivers/logout`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then((response) => {
      if (response.status === 200) {
        localStorage.removeItem('token')
        navigate('/driverLogin')
      }
    }).catch((err) => {
      console.error('Logout failed', err)
      localStorage.removeItem('token')
      navigate('/driverLogin')
    })
  }, [])

  return <h1>Logging out...</h1>
}

export default DriverLogout