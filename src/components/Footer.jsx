import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/sociomate_in_logo.png'
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube } from 'react-icons/fa'
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md'

const Footer = () => {
  return (
    <footer className='bg-gradient-to-br from-gray-900 via-black to-gray-900 border-t border-gray-800/50'>
      <div className='container mx-auto max-w-7xl px-4 py-16'>


        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12'>


          <div className='space-y-6'>
            <img src={logo} alt="Sociomate" className='h-12 w-auto animate-float' />
            <p className='text-gray-400 text-sm leading-relaxed'>
              Delivering tailored digital solutions across diverse industries with expertise and innovation.
            </p>
            <div className='flex space-x-4'>
              {[FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className='w-10 h-10 bg-gradient-to-r from-gray-800/50 to-gray-700/50 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:from-orange-500/20 hover:to-pink-500/20 hover:border-orange-500/50 border border-gray-700/50 transition-all duration-300 hover:scale-110'
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>


          <div className='space-y-6 text-center'>
            <h3 className='text-xl font-bold text-white'>Quick Links</h3>
            <ul className='space-y-3'>
              {['Home', 'About', 'Services', 'Portfolio', 'Clients'].map((link) => (
                <li key={link}>
                  <NavLink
                    to={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                    className='text-gray-400 hover:text-orange-300 transition-colors duration-300 text-sm  hover:translate-x-2 transform inline-block'
                  >
                    {link}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>


          <div className='space-y-6 text-center'>
            <h3 className='text-xl font-bold text-white text-center'>Our Services</h3>
            <ul className='space-y-3 text-center'>
              {['Digital Marketing', 'Web Development', 'Mobile Apps', 'Brand Strategy', 'SEO Services'].map((service) => (
                <li key={service}>
                  <a
                    href="#"
                    className='text-gray-400 hover:text-orange-300 text-center transition-colors duration-300 text-sm hover:translate-x-2 transform inline-block'
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>


          <div className='space-y-6 text-center'>
            <h3 className='text-xl font-bold text-white'>Get In Touch</h3>
            <div className='space-y-4 text-center'>
              <div className='flex items-center justify-center text-center space-x-3 text-gray-400 hover:text-orange-300 transition-colors duration-300'>
                <MdEmail className='text-orange-500' size={20} />
                <span className='text-sm text-center'>info@sociomate.in</span>
              </div>
              <div className='flex items-center space-x-3 text-gray-400 justify-center hover:text-orange-300 transition-colors duration-300'>
                <MdPhone className='text-orange-500' size={20} />
                <span className='text-sm text-center'>+91 12345 67890</span>
              </div>
              <div className='flex items-center space-x-3 text-gray-400 justify-center hover:text-orange-300 transition-colors duration-300'>
                <MdLocationOn className='text-orange-500' size={20} />
                <span className='text-sm text-center'>Mumbai, India</span>
              </div>
            </div>
            <NavLink
              to='/contact'
              className='inline-block bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-3 rounded-full font-semibold hover:from-orange-600 hover:to-pink-600 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/30 text-sm'
            >
              Start Project
            </NavLink>
          </div>
        </div>


        <div className='border-t border-gray-800/50 pt-8'>
          <div className='flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0'>
            <p className='text-gray-400 text-sm'>
              © 2024 Sociomate. All rights reserved.
            </p>
            <div className='flex space-x-6'>
              <a href="#" className='text-gray-400 hover:text-orange-300 transition-colors duration-300 text-sm'>
                Privacy Policy
              </a>
              <a href="#" className='text-gray-400 hover:text-orange-300 transition-colors duration-300 text-sm'>
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer