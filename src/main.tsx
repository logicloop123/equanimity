import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/index.css'

// Apply the saved theme before the first paint (avoids a flash)
try {
  const t = JSON.parse(localStorage.getItem('equanimity:theme') ?? '"dark"')
  document.documentElement.dataset.theme = t === 'light' ? 'light' : 'dark'
} catch { /* default dark */ }

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
