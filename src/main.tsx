import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import Designs from './Designs'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {location.pathname.replace(/\/$/, '') === '/designs' ? <Designs /> : <App />}
  </StrictMode>,
)
