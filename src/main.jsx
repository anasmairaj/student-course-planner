import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { CourseProvider } from './context/CourseContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
  <CourseProvider>
    <App />
  </CourseProvider>
  </ThemeProvider>
)
