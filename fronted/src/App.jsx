import React from 'react'
import Home from './components/Home'
import Landing from './pages/landing'
import DatePage from './pages/datePage'
import { Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/date" element={<DatePage />} />
      </Routes> 
    </div>
  )
}

export default App