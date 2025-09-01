import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

console.log('Main.jsx is executing...')

try {
  const rootElement = document.getElementById('root')
  console.log('Root element:', rootElement)
  
  if (!rootElement) {
    throw new Error('Root element not found!')
  }
  
  const root = createRoot(rootElement)
  console.log('Root created successfully')
  
  root.render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  )
  
  console.log('App rendered successfully')
} catch (error) {
  console.error('Error rendering app:', error)
  document.body.innerHTML = `<h1 style="color: red; padding: 20px;">Error: ${error.message}</h1>`
}
