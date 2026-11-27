import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Start from './pages/Start';
import { UserHome } from './pages/UserHome';
import { DriverHome } from './pages/DriverHome'
import UserLogin from './pages/UserLogin';
import UserSignUp from './pages/UserSignUp';
import DriverLogin from './pages/DriverLogin';
import DriverSignUp from './pages/DriverSignUp';
import UserForgotPassword from './pages/UserForgotPassword'
import DriverForgotPassword from './pages/DriverForgotPassword'
import { UserProtectWrapper } from './pages/UserProtectWrapper'
import { DriverProtectWrapper } from './pages/DriverProtectWrapper'
import  DriverLogout  from './pages/DriverLogout'
import  UserLogout  from './pages/UserLogout'


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/userHome" element={<UserProtectWrapper><UserHome/></UserProtectWrapper>} />
        <Route path="/driverHome" element={<DriverProtectWrapper><DriverHome/></DriverProtectWrapper>} />
        <Route path="/userLogin" element={<UserLogin />} />
        <Route path="/userSignUp" element={<UserSignUp />} />
        <Route path="/driverLogin" element={<DriverLogin />} />
        <Route path="/driverSignUp" element={<DriverSignUp />} />
        <Route path="/userForgotPassword" element={<UserForgotPassword />} />
        <Route path="/driverForgotPassword" element={<DriverForgotPassword />} />
        <Route path="/users/logout" element={<UserLogout />} />
        <Route path="/drivers/logout" element={<DriverLogout/>} />
      </Routes>
    </div>  
  )
}

export default App;
