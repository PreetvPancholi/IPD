import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Auth from './Auth'
import Home from './Home'
import './styles.css'
import './home.css'

export default function App(){
  const [isAuthenticated, setIsAuthenticated] = React.useState(false)

  function handleAuthSuccess(){
    setIsAuthenticated(true)
  }

  return (
    <Router>
      <Routes>
        <Route path="/auth" element={<Auth onAuthSuccess={handleAuthSuccess} />} />
        <Route path="/home" element={isAuthenticated ? <Home /> : <Navigate to="/auth" />} />
        <Route path="/" element={<Navigate to={isAuthenticated ? "/home" : "/auth"} />} />
      </Routes>
    </Router>
  )
}


