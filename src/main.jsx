import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Feed from './Feedback.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Feed/>
  </StrictMode>,
)
