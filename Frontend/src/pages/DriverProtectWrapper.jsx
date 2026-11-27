import React, { useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { DriverDataContext } from '../Contexts/DriverContext'
import axios from 'axios'

export const DriverProtectWrapper = ({ children }) => {
  const navigate = useNavigate()
  const { setDriver } = useContext(DriverDataContext)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) {
      navigate('/driverLogin')
      return
    }

    axios.get(`${import.meta.env.VITE_BASE_URL}/drivers/profile`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then(response => {
      if (response.status === 200) {
        setDriver(response.data.driver)
        setIsLoading(false)
      }
    }).catch(error => {
      console.error('Unauthorized access', error)
      localStorage.removeItem('token')
      navigate('/driverLogin')
    })
  }, [])

  if (isLoading) {
    return <div>Loading...</div>
  }

  return <>{children}</>
}