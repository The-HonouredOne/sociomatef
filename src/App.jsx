import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import About from './pages/About'
import Contact from './pages/Contact'
import Services from './pages/Services'
import Client from './pages/Client'
import Portfolio from './pages/Portfolio'
import Home from './pages/Home'

function App() {

  return (
    <>
      <Navbar/>
    
      <Routes>
        {/* Add your routes here */}
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        {/* <Route path='/contact' element={<Contact/>}/> */}
        {/* <Route path='/services' element={<Services/>}/> */}
        {/* <Route path='/clients' element={<Client/>}/> */}
        {/* <Route path='/portfolio' element={<Portfolio/>}/>  */}
      </Routes>
      
      <Footer/>
    </>
  )
}

export default App
