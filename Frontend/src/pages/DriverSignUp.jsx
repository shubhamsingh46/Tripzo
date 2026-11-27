import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios'
import "../styles/register.scss";
import { DriverDataContext } from '../Contexts/DriverContext'

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615Z" fill="#4285F4"/>
    <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18Z" fill="#34A853"/>
    <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332Z" fill="#FBBC05"/>
    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58Z" fill="#EA4335"/>
  </svg>
);


export default function DriverRegister() {
  const navigate = useNavigate()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [vehicleColor, setVehicleColor] = useState('')
  const [vehiclePlate, setVehiclePlate] = useState('')
  const [vehicleCapacity, setVehicleCapacity] = useState('')
  const [vehicleType, setVehicleType] = useState('')
  const { driver, setDriver } = React.useContext(DriverDataContext)

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newDriver = {
      fullname: {
        firstname: firstName,
        lastname: lastName
      },
      password: password,
      email: email,
      vehicle: {
        color: vehicleColor,
        plate: vehiclePlate,
        capacity: vehicleCapacity,
        vehicleType: vehicleType
      }
    }

  try {
    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/drivers/register`,
    newDriver, 
    { withCredentials: true })

    console.log(response.data)
      if(response.status === 201) {
        const data = response.data
        setDriver(data)
        localStorage.setItem('token', data.token)
        navigate('/driverHome')
      }
  } catch (err) {
      console.error(err.response?.data?.message || 'Registration failed')
  } finally {
      setFirstName('')
      setLastName('')
      setPassword('')
      setEmail('')
      setVehicleColor('')
      setVehiclePlate('')
      setVehicleCapacity('')
      setVehicleType('')
  }
}

  return (
    <div className="register-page">

      {/* ── LEFT — decorative image panel ── */}
      <div className="register-left"/>

      {/* ── RIGHT — register form ── */}
      <div className="register-right">
        <div className="register-card">

          {/* Header */}
          <div className="register-header">
            <span className="register-greeting">Get Started!</span>
            <h1>Create <span>Driver Account</span></h1>
          </div>

          {/* Form */}
          <form className="register-form" onSubmit={handleSubmit}>

            {/* First + Last name row */}
            <div className="name-row">
              <div className="input-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  id="firstName" name="firstName" type="text"
                  placeholder="First Name"
                  value={firstName} onChange={(e) => setFirstName(e.target.value)}
                  required autoComplete="given-name"
                />
              </div>
              <div className="input-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  id="lastName" name="lastName" type="text"
                  placeholder="Last Name"
                  value={lastName} onChange={(e) => setLastName(e.target.value)}
                  required autoComplete="family-name"
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email" name="email" type="email"
                placeholder="Enter Email"
                value={email} onChange={(e) => setEmail(e.target.value)}
                required autoComplete="email"
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="input-password-wrap">
                <input
                  id="password" name="password"
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  required autoComplete="new-password"
                />
                <button
                  type="button" className="toggle-pass"
                  onClick={() => setShowPass(!showPass)}
                  aria-label="Toggle password"
                >
                  {showPass ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* ── Vehicle Details Section ── */}
            <div className="section-divider">
              <span>Vehicle Details</span>
            </div>

            {/* Color + Plate row */}
            <div className="name-row">
              <div className="input-group">
                <label htmlFor="vehicleColor">Vehicle Color</label>
                <input
                  id="vehicleColor" name="vehicleColor" type="text"
                  placeholder="e.g. White"
                  value={vehicleColor} onChange={(e) => setVehicleColor(e.target.value)}
                  required
                />
              </div>
              <div className="input-group">
                <label htmlFor="vehiclePlate">License Plate</label>
                <input
                  id="vehiclePlate" name="vehiclePlate" type="text"
                  placeholder="e.g. MH12AB1234"
                  value={vehiclePlate} onChange={(e) => setVehiclePlate(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Type + Capacity row */}
            <div className="name-row">
              <div className="input-group">
                <label htmlFor="vehicleType">Vehicle Type</label>
                <select
                  id="vehicleType" name="vehicleType"
                  className="input-select"
                  value={vehicleType} onChange={(e) => setVehicleType(e.target.value)}
                  required
                >
                  <option value="" disabled>Select type</option>
                  <option value="car">Car</option>
                  <option value="auto">Auto</option>
                  <option value="motorcycle">Motorcycle</option>
                </select>
              </div>
              <div className="input-group">
                <label htmlFor="vehicleCapacity">Capacity</label>
                <input
                  id="vehicleCapacity" name="vehicleCapacity" type="number"
                  placeholder="e.g. 4"
                  min="1" max="20"
                  value={vehicleCapacity} onChange={(e) => setVehicleCapacity(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-register">
              Create Account
            </button>
          </form>

          {/* Divider */}
          <div className="divider">
            <span>Or sign up with</span>
          </div>

          {/* Social */}
          <div className="social-row">
            <button type="button" className="btn-social" aria-label="Google">
              <GoogleIcon /> Google
            </button>
          </div>

          {/* Footer */}
          <p className="register-footer">
            Already have an account?
            <Link to="/driverLogin" className="login-link">Sign In</Link>
          </p>

        </div>
      </div>

    </div>
  )
}