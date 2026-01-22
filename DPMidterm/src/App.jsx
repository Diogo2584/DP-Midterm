import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import FeaturedTea from './pages/FeaturedTea.jsx'
import Locations from './pages/Locations.jsx'
import Footer from './components/Footer.jsx'
import {BrowserRouter, Routes, Route} from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/mission' element={<Home />} />
        <Route path='/featuredTea' element={<FeaturedTea />} />
        <Route path='/locations' element={<Locations />} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
