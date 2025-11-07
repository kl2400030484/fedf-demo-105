import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './imgdemo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <imgdemo/>
  </StrictMode>,
)
