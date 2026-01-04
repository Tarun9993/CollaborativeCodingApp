import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import React from 'react'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
    <div className='bg-[#1C1E29] min-h-screen'>
      <App />
    </div>
      
    </BrowserRouter>

)
