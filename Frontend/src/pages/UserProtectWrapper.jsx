import React, { useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserDataContext } from '../Contexts/UserContext'
import axios from 'axios'

export const UserProtectWrapper = ({ children }) => {
  const navigate = useNavigate()
  const { setUser } = useContext(UserDataContext)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) {
      navigate('/userLogin')
      return
    }

    axios.get(`${import.meta.env.VITE_BASE_URL}/users/profile`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then(response => {
      if (response.status === 200) {
        setUser(response.data.user)
        setIsLoading(false)
      }
    }).catch(error => {
      console.error('Unauthorized access', error)
      localStorage.removeItem('token')
      navigate('/userLogin')
    })
  }, [])

  if (isLoading) {
    return <div>Loading...</div>
  }

  return <>{children}</>
}