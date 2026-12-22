import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles.css'
import './subscription-dial.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><App /></React.StrictMode>
)

// Register the PWA service worker only in production deployments.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch((error) => {
      console.error('MARUT service worker registration failed:', error)
    })
  })
}
