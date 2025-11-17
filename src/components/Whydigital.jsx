import React from 'react'
import innovation_img from '../assets/innovationimg.png'
import qualitylg from '../assets/qualitylg.webp'

const Whydigital = () => {
  return (
    <div className='bg-gradient-to-br from-gray-900 via-black to-gray-900 py-16 px-4'>
      <div className='container mx-auto max-w-6xl'>
        <div className='text-center mb-12 animate-fade-in-up'>
          <h1 className='text-5xl md:text-6xl font-bold text-white mb-4 animate-bounce-slow'>
            WHAT SETS US
            <span className='px-5 bg-linear-to-r from-orange-500 via-pink-500 to-red-500 bg-clip-text text-transparent animate-gradient-x'>
              APART?
            </span>
          </h1>
          <p className='text-gray-400 text-lg max-w-2xl mx-auto animate-slide-up' style={{animationDelay: '0.3s'}}>
            Discover the unique blend of innovation and quality that makes us different
          </p>
        </div>

        <div className='grid md:grid-cols-2 gap-8'>
          <div className='relative group animate-fade-in-left animate-float' style={{animationDelay: '0.5s'}}>
            <div 
              className='h-80 rounded-2xl bg-cover bg-center relative overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20'
              style={{ backgroundImage: `url(${innovation_img})` }}
            >
              <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-orange-900/60 transition-all duration-500'></div>
              <div className='absolute bottom-0 left-0 right-0 p-6 transform group-hover:translate-y-[-10px] transition-transform duration-300'>
                <h2 className='text-3xl font-bold text-white mb-3 group-hover:text-orange-300 transition-colors duration-300'>INNOVATION</h2>
                <p className='text-gray-200 leading-relaxed group-hover:text-white transition-colors duration-300'>
                  Cutting-edge technology meets creative excellence. We develop forward-thinking solutions that push boundaries and set new industry standards.
                </p>
              </div>
            </div>
          </div>

          <div className='relative group animate-fade-in-right animate-float' style={{animationDelay: '0.7s', animationDuration: '3.5s'}}>
            <div 
              className='h-80 rounded-2xl bg-cover bg-center relative overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/20'
              style={{ backgroundImage: `url(${qualitylg})` }}
            >
              <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-pink-950/60 transition-all duration-500'></div>
              <div className='absolute bottom-0 left-0 right-0 p-6 transform group-hover:translate-y-[-10px] transition-transform duration-300'>
                <h2 className='text-3xl font-bold text-white mb-3 group-hover:text-pink-300 transition-colors duration-300'>QUALITY</h2>
                <p className='text-gray-200 leading-relaxed group-hover:text-white transition-colors duration-300'>
                  Uncompromising quality in every project. Our commitment to excellence ensures your brand stands out with premium results that exceed expectations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Whydigital