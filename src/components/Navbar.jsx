import React, { useState } from 'react'
import logo from '../assets/sociomate_in_logo.png'
import { NavLink, useNavigate } from 'react-router-dom'
import { RiLoginCircleLine } from "react-icons/ri";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <>
      <div className='bg-black border-b border-gray-800 sticky top-0 z-50 relative'>
        <div className='container mx-auto px-4'>
          <div className='flex items-center justify-between py-8'>
            
            <ul className='hidden lg:flex flex-row gap-7 bg-linear-to-r from-red-500/20 to-pink-500/20 backdrop-blur-sm border border-red-500/30 px-4 rounded-2xl py-2'>
              <NavLink to='/' className={({ isActive }) => isActive ? 'bg-linear-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full transition-all duration-300 transform scale-105 shadow-lg' : 'px-4 py-2 text-white hover:bg-white/10 hover:scale-110 rounded-full transition-all duration-300 transform'}>Home</NavLink>
              <NavLink to='/about' className={({ isActive }) => isActive ? 'bg-linear-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full transition-all duration-300 transform scale-105 shadow-lg' : 'px-4 py-2 text-white hover:bg-white/10 hover:scale-110 rounded-full transition-all duration-300 transform'}>About</NavLink>
              <NavLink to='/services' className={({ isActive }) => isActive ? 'bg-linear-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full transition-all duration-300 transform scale-105 shadow-lg' : 'px-4 py-2 text-white hover:bg-white/10 hover:scale-110 rounded-full transition-all duration-300 transform'}>Services</NavLink>
              <NavLink to='/clients' className={({ isActive }) => isActive ? 'bg-linear-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full transition-all duration-300 transform scale-105 shadow-lg' : 'px-4 py-2 text-white hover:bg-white/10 hover:scale-110 rounded-full transition-all duration-300 transform'}>Clients</NavLink>
              <NavLink to='/portfolio' className={({ isActive }) => isActive ? 'bg-linear-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full transition-all duration-300 transform scale-105 shadow-lg' : 'px-4 py-2 text-white hover:bg-white/10 hover:scale-110 rounded-full transition-all duration-300 transform'}>Portfolio</NavLink>
            </ul>
            
            <img src={logo} alt="" onClick={() => navigate('/')} className='cursor-pointer h-13 w-auto animate-float' />


            <div className='hidden lg:block'>
              <NavLink to='/contact' className='bg-linear-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full transition-all duration-300 hover:from-orange-600 hover:to-red-600 hover:scale-105 transform flex items-center gap-2 font-medium shadow-lg hover:shadow-orange-500/25'>
                Quick Inquiry
                <RiLoginCircleLine size={20} />
              </NavLink>
            </div>
            
        
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className='lg:hidden text-white text-2xl'
            >
              {isOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
          
        </div>
        
      
        <div className={`lg:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-sm z-50 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className='container mx-auto px-4'>
            <ul className='flex flex-col gap-3 bg-linear-to-r from-red-500/20 to-pink-500/20 backdrop-blur-sm border border-red-500/30 px-4 py-4 rounded-2xl transform transition-all duration-300 ease-in-out'>
                <NavLink to='/' onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'bg-linear-to-r from-red-500 to-pink-500 text-white px-4 py-3 rounded-full transition-all duration-300 shadow-lg' : 'px-4 py-3 text-white hover:bg-white/10 rounded-full transition-all duration-300'}>Home</NavLink>
                <NavLink to='/about' onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'bg-linear-to-r from-red-500 to-pink-500 text-white px-4 py-3 rounded-full transition-all duration-300 shadow-lg' : 'px-4 py-3 text-white hover:bg-white/10 rounded-full transition-all duration-300'}>About</NavLink>
                <NavLink to='/services' onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'bg-linear-to-r from-red-500 to-pink-500 text-white px-4 py-3 rounded-full transition-all duration-300 shadow-lg' : 'px-4 py-3 text-white hover:bg-white/10 rounded-full transition-all duration-300'}>Services</NavLink>
                <NavLink to='/clients' onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'bg-linear-to-r from-red-500 to-pink-500 text-white px-4 py-3 rounded-full transition-all duration-300 shadow-lg' : 'px-4 py-3 text-white hover:bg-white/10 rounded-full transition-all duration-300'}>Clients</NavLink>
                <NavLink to='/portfolio' onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'bg-linear-to-r from-red-500 to-pink-500 text-white px-4 py-3 rounded-full transition-all duration-300 shadow-lg' : 'px-4 py-3 text-white hover:bg-white/10 rounded-full transition-all duration-300'}>Portfolio</NavLink>
                <NavLink to='/contact' onClick={() => setIsOpen(false)} className='bg-linear-to-r from-orange-500 to-red-500 text-white px-4 py-3 rounded-full transition-all duration-300 hover:from-orange-600 hover:to-red-600 flex items-center gap-2 font-medium justify-center shadow-lg'>
                  Quick Inquiry
                  <RiLoginCircleLine size={20} />
                </NavLink>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar