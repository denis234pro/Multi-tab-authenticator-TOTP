import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MfaContextProvider } from './context/MFAContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MfaContextProvider>
      <App />
    </MfaContextProvider>
  </StrictMode>,
)
