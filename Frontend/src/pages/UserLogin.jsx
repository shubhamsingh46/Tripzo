import React, { useState } from "react";
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import "../styles/login.scss";
import { UserDataContext } from '../Contexts/UserContext'

// ── SVG icons (inline, no external deps) ────────────────────────────────────
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615Z" fill="#4285F4"/>
    <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18Z" fill="#34A853"/>
    <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332Z" fill="#FBBC05"/>
    <path d="M9 3.58c1.31 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58Z" fill="#EA4335"/>
  </svg>
);


// ── Component ────────────────────────────────────────────────────────────────
export default function UserLogin() {

  const navigate = useNavigate()
  const getDriverLogin = () => {navigate("/driverLogin")}

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { user, setUser} = React.useContext(UserDataContext)

  const handleSubmit = async (e) => {
  e.preventDefault()
  const newUser = {
    email: email,
    password: password
  }

  try {
    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/login`,
      newUser,
      { withCredentials: true }
    )
    if (response.status === 200) {
      const data = response.data
      setUser(data.user)
      localStorage.setItem('token', data.token)
      navigate('/userHome')
    }
  } catch (err) {
    console.error(err.response?.data?.message || 'Login failed')
  } finally {
    setEmail('')
    setPassword('')
  }
}

  return (
    <div className="login-page">

      <div className="video-background">
        <video autoPlay muted loop playsInline>
          <source src="https://media.istockphoto.com/id/1733425867/video/empty-space-3d-render-abstract-background-with-bright-blue-moving-lights.mp4?s=mp4-640x640-is&k=20&c=kn1b6ETSjJ2elAKHI2ra27a3UT5cENu4ffhk21B9IA8=" type="video/mp4" />
        </video>
      </div>

      {/* Dark Overlay */}
      <div className="video-overlay"></div>


      <div className="login-card">
        {/* ── Header ── */}
        <div className="login-header">
          <h1><span>Tripzo</span></h1>
        </div>

        {/* ── Form ── */}
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="abc@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type = "password"
              id="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          <div className="password-row">
            <Link to={"/userForgotPassword"}>Forgot Password?</Link>
          </div>
          <button type="submit" className="btn-signin">Sign in</button>
        </form>

        {/* ── Divider ── */}
        <div className="divider">
          <span>Or continue with</span>
        </div>

        {/* ── Social ── */}
        <div className="driver">
            <div className="social-row">
                <button type="button" className="btn-social" aria-label="Sign in with Google">
                <GoogleIcon />Google
                </button>
            </div>
            <div className="social-row">
                <button type="button" className="btn-social-driver" onClick={getDriverLogin}>Sign in as Driver</button>
            </div>
        </div>

        {/* ── Footer ── */}
        <p className="login-footer">New to Tripzo?<Link to={"/userSignUp"}>Start your journey</Link>
        </p>
      </div>
    </div>
  );
}