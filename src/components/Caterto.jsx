import React from 'react'
import ecommerce from '../assets/ecommerce.png'
import health from '../assets/health.png'
import education from '../assets/education.png'
import travel from '../assets/travel.png'
import finance from '../assets/finance.png'
import retail from '../assets/retail.png'
import food from '../assets/food.png'
import fashion from '../assets/fashion.png'

const Caterto = () => {
    const industries = [
        { icon: ecommerce, name: 'E-Commerce', description: 'Online retail & marketplace solutions' },
        { icon: health, name: 'Health & Wellness', description: 'Medical & wellness services' },
        { icon: education, name: 'Education & EdTech', description: 'Learning & training platforms' },
        { icon: travel, name: 'Travel & Leisure', description: 'Travel & Leisure' },
        { icon: finance, name: 'Finance', description: 'Banking & financial services' },
        { icon: retail, name: 'Retail & Lifestyle', description: 'Property & construction' },
        { icon: food, name: 'Food & Beverage', description: 'Restaurant & hospitality' },
        { icon: fashion, name: 'Fashion', description: 'Clothing & lifestyle brands' }
    ]

    return (
        <div className='bg-gradient-to-br from-gray-900 via-black to-gray-900 py-20 px-4'>
            <div className='container mx-auto max-w-7xl'>

                <div className='text-center mb-16 animate-fade-in-up'>
                    <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-bounce-slow'>
                        INDUSTRIES
                        <span className='bg-gradient-to-r from-orange-500 via-pink-500 to-red-500 bg-clip-text text-transparent animate-gradient-x'>
                            &nbsp;We Cater To
                        </span>
                    </h2>
                    <p className='text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed animate-slide-up' style={{ animationDelay: '0.3s' }}>
                        Delivering tailored digital solutions across diverse industries with expertise and innovation
                    </p>
                </div>


                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8'>
                    {industries.map((industry, index) => (
                        <div
                            key={index}
                            className='group bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-6 hover:border-orange-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20 animate-fade-in-up animate-float'
                            style={{ animationDelay: `${index * 0.1}s`, animationDuration: `${3 + (index % 3) * 0.5}s` }}
                        >
                            <div className='text-center space-y-4'>

                                <div className='flex justify-center mb-4'>
                                    <div className='w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-orange-500/20 to-pink-500/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:rotate-12'>
                                        <img
                                            src={industry.icon}
                                            alt={industry.name}
                                            className='w-8 h-8 lg:w-10 lg:h-10 filter  invert group-hover:brightness-100 group-hover:invert-0 transition-all duration-300'
                                        />
                                    </div>
                                </div>


                                <h3 className='text-lg lg:text-xl font-bold text-white group-hover:text-orange-300 transition-colors duration-300'>
                                    {industry.name}
                                </h3>


                                <p className='text-gray-400 text-sm lg:text-base group-hover:text-gray-200 transition-colors duration-300 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300'>
                                    {industry.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>


                <div className='text-center mt-16 animate-fade-in-up' style={{ animationDelay: '1s' }}>
                    <p className='text-gray-300 text-lg mb-6'>
                        Don't see your industry? We adapt our expertise to serve businesses across all sectors.
                    </p>
                    <button className='bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-3 rounded-full font-semibold hover:from-orange-600 hover:to-pink-600 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/30 animate-pulse-glow'>
                        Get Custom Solution
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Caterto
