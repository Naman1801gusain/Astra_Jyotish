import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'
import Dashboard from './pages/Dashboard'
import Admin from './pages/Admin'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    // Apply theme to document element for proper CSS variable inheritance
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.classList.toggle('light', theme === 'light')
  }, [theme])

  return (
    <Router>
      <div className={`app ${theme}`}>
        <Routes>
          <Route path="/" element={<><Home theme={theme} setTheme={setTheme} /><Footer theme={theme} /></>} />
          <Route path="/courses" element={<><Courses theme={theme} /><Footer theme={theme} /></>} />
          <Route path="/course/:id" element={<><CourseDetails theme={theme} /><Footer theme={theme} /></>} />
          <Route path="/dashboard" element={<><Dashboard theme={theme} /><Footer theme={theme} /></>} />
          <Route path="/admin" element={<><Admin theme={theme} /><Footer theme={theme} /></>} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
