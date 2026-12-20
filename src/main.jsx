import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import './styles/site.css'
import './styles/subpages.css'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext'
import { RouterProvider } from './router/Router'
import { initGoogleAnalytics } from './utils/analytics'

// Initialize Google Analytics
initGoogleAnalytics()

// Fix for mobile "scroll crawling" on reload
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <RouterProvider>
        <App />
        <Analytics mode='production' />
      </RouterProvider>
    </ThemeProvider>
  </StrictMode>,
)
