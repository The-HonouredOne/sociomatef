import React from 'react'
import { FaSearch, FaUsers, FaPalette, FaRocket, FaChartLine, FaArrowRight } from 'react-icons/fa'

const Howtodo = () => {
    const processSteps = [
        {
            id: 1,
            icon: <FaSearch />,
            title: 'Brand Discovery',
            description: 'Deep dive into your brand values, target audience, and campaign objectives to create a tailored strategy.',
            color: 'from-blue-500 to-blue-600'
        },
        {
            id: 2,
            icon: <FaUsers />,
            title: 'Influencer Matching',
            description: 'Identify and connect with the perfect influencers who align with your brand and resonate with your audience.',
            color: 'from-purple-500 to-purple-600'
        },
        {
            id: 3,
            icon: <FaPalette />,
            title: 'Content Creation',
            description: 'Collaborate with influencers to create authentic, engaging content that tells your brand story effectively.',
            color: 'from-pink-500 to-red-500'
        },
        {
            id: 4,
            icon: <FaRocket />,
            title: 'Campaign Launch',
            description: 'Execute multi-platform campaigns with precise timing and strategic distribution for maximum impact.',
            color: 'from-orange-500 to-red-500'
        },
        {
            id: 5,
            icon: <FaChartLine />,
            title: 'Analytics & Optimization',
            description: 'Monitor performance in real-time and optimize campaigns for better results and higher ROI.',
            color: 'from-green-500 to-green-600'
        }
    ]

    return (
        <div className='bg-gradient-to-br from-black via-gray-900 to-black py-20 relative overflow-hidden'>
            {/* Background Effects */}
            <div className='absolute inset-0 bg-gradient-to-r from-red-500/5 to-pink-500/5'></div>
            <div className='absolute top-20 left-10 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse'></div>
            <div className='absolute bottom-20 right-10 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000'></div>

            <div className='container mx-auto px-4 relative z-10'>

                <div className='text-center mb-16 animate-fade-in-up'>
                    <h2 className='text-4xl md:text-5xl font-bold text-white mb-6'>
                        How We <span className='gradient-text'>Make It Happen</span>
                    </h2>
                    <p className='text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed'>
                        Our proven 5-step process ensures every campaign delivers exceptional results and drives meaningful engagement for your brand.
                    </p>
                </div>


                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 mb-16'>
                    {processSteps.map((step, index) => (
                        <div key={step.id} className='relative animate-scale-in' style={{ animationDelay: `${index * 0.2}s` }}>

                            {index < processSteps.length - 1 && (
                                <div className='hidden xl:block absolute top-16 -right-4 w-8 h-0.5 bg-gradient-to-r from-red-500 to-pink-500 z-0'>
                                    <FaArrowRight className='absolute -top-2 -right-2 text-red-500' />
                                </div>
                            )}


                            <div className='dark-glass rounded-2xl p-6 text-center card-hover relative z-10'>

                                <div className='absolute -top-3 -left-3 w-8 h-8 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm'>
                                    {step.id}
                                </div>


                                <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4`}>
                                    {step.icon}
                                </div>


                                <h3 className='text-xl font-bold text-white mb-3'>{step.title}</h3>
                                <p className='text-gray-300 text-sm leading-relaxed'>{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>


                <div className='text-center dark-glass rounded-2xl p-8 animate-fade-in-up'>
                    <h3 className='text-3xl font-bold text-white mb-4'>Ready to Start Your Journey?</h3>
                    <p className='text-gray-300 mb-6 max-w-2xl mx-auto'>
                        Let's discuss your brand goals and create a custom influencer marketing strategy that delivers results.
                    </p>
                    <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                        <button className='bg-gradient-to-r from-red-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-red-500/25'>
                            Get Started Today
                        </button>
                        <button className='border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105'>
                            Schedule Consultation
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Howtodo
