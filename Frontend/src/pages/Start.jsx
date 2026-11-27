import React from 'react';
import '../styles/start.scss'
import { useNavigate} from 'react-router-dom'

const Start = () => {

  const navigate = useNavigate()
  const goToLogin = () => {navigate("/userLogin")}

  return (
  <div className="container">
      <div className="container-left">

      </div>
      <div className="container-right">
        <div className="upper">
          <p>Travel Beyond Boundaries. Create Memories with Tripzo.</p>
        </div>
        <div className="middle">
          <h1>Get Started with Tripzo</h1>
          <button onClick={goToLogin}>Continue</button>
        </div>
        <div className="lower">
          <p>Find destinations, plan experiences, and make every journey unforgettable</p>
        </div>
    </div>
  </div>
  )
}

export default Start;
