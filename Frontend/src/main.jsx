import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import UserContext from './Contexts/UserContext.jsx'
import DriverContext from './Contexts/DriverContext.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DriverContext>
      <UserContext>
        <BrowserRouter>
          <App />
        </BrowserRouter>
    </UserContext>
    </DriverContext>
  </StrictMode>
)
