import React from 'react'
//import Home from './components/Home'
import Landing from './pages/landing'
import DatePage from './pages/datePage'
//import Yash from './components/Yash'

import { Routes, Route } from 'react-router-dom'
import Raj from './components/Raj' 


const App = () => {
  return (
    <div>
      <Routes>
         <Route path="/" element={<Raj />} /> 
        <Route path="/landing" element={<Landing />} />
        <Route path="/date" element={<DatePage />} />
      </Routes> 
    </div>
  )
}

export default App