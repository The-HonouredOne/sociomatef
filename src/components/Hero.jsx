import React from 'react'
import hero_img from '../assets/hero_img.png'

const Hero = () => {
    return (    
        <div className='bg-gradient-to-br from-black via-gray-900 to-black  relative '>
         
            <div className='absolute inset-0 bg-gradient-to-r from-red-500/10 to-pink-500/10'></div>
            <div className='absolute top-20 left-10 w-72 h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse'></div>
            <div className='absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000'></div>
            
            <div className='container mx-auto px-4 relative z-10'>
                <div className='flex flex-col lg:flex-row justify-between items-center   py-10 md:py-30'>
                    <div className='text-white space-y-6 lg:w-1/2 animate-fade-in-up'>
                        <h1 className='text-lg md:text-xl text-gray-300 font-light tracking-wide'>
                            With India's Best Influencer Marketing Agency
                        </h1>
                        <div className='space-y-4'>
                            <h2 className='text-4xl md:text-6xl lg:text-7xl font-bold leading-tight'>
                                Make Your Brand
                            </h2>
                            <div className='relative inline-block'>
                                <span className='text-4xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-red-500 via-pink-500 to-orange-500 bg-clip-text text-transparent animate-gradient-x'>
                                    Go Viral
                                </span>
                                <div className='absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-pink-500 animate-pulse'></div>
                            </div>
                            <p className='text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-200'>
                                & Get Record Engagement
                            </p>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-4 pt-8'>
                            <button className='bg-gradient-to-r from-red-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-red-500/25'>
                                Get Started Now
                            </button>
                            <button className='border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105'>
                                View Portfolio
                            </button>
                        </div>
                    </div>

                    <div className='lg:w-1/2 flex justify-center mt-10 lg:mt-0 animate-fade-in-right'>
                        <img src={hero_img} alt="Hero" className='max-w-full h-auto animate-float-slow drop-shadow-2xl rounded-2xl' />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero