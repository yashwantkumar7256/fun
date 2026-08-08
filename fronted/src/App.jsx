import React from 'react'
import Home from './components/Home'
import Landing from './pages/landing'
import {Routes,Route} from 'react-router-dom'
import DatePage from './pages/datePage'

const App = () => {
  return (
    <div >
   <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/landing" element={<Landing />} />
      <Route path="/Date" element={<DatePage/>} />
     
    </Routes>
    </div>
  )
}

export default App
