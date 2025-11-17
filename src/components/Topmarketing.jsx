import React from 'react'
import contentcreation from '../assets/content-creation.png'
import influencermarketing from '../assets/influencer_marketing.png'
import talentmanagement from '../assets/talentmanagement.png'
import { useNavigate } from 'react-router-dom'
import { FcServices } from "react-icons/fc";

const Topmarketing = () => {

    const navigate = useNavigate()


    return (

        <div className=' pt-16 lg:pt-20  relative overflow-hidden'>
            {/* 
            <div className='absolute inset-0 bg-linear-to-r from-red-500/10 to-pink-500/10'></div>
            <div className='absolute top-20 left-10 w-32 h-32 md:w-72 md:h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse'></div>
            <div className='absolute bottom-20 right-10 w-48 h-48 md:w-96 md:h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000'></div> */}

            <div className='container mx-auto px-4 relative z-10'>

                <div className='text-center mb-16 space-y-6 animate-fade-in-up'>
                    <h1 className='text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold bg-linear-to-r from-orange-500 via-pink-500 to-red-500 bg-clip-text text-transparent leading-tight animate-bounce-slow'>
                        Top Influencer Marketing Services
                    </h1>
                    <p className='text-white text-base md:text-lg lg:text-xl max-w-4xl mx-auto leading-relaxed animate-slide-up'>
                        SocioMate is a top Influencer Marketing Agency for Brands & Startups that offers complete social media marketing services for startups, brands, and individuals. We help create effective social media campaigns that grow your brand and deliver desirable, measurable results through strategic influencer partnerships.
                    </p>
                </div>


                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 animate-stagger-children'>

                    <div className='group bg-linear-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-6 lg:p-8 hover:border-red-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20 animate-fade-in-up animate-float' style={{animationDelay: '0.2s'}}>
                        <div className='flex justify-center mb-6'>
                            <div className='w-16 h-16 lg:w-20 lg:h-20 bg-linear-to-r from-red-500/20 to-pink-500/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200'>
                                <img src={influencermarketing} alt="Influencer Marketing" className='w-8 h-8 lg:w-10 lg:h-10' />
                            </div>
                        </div>
                        <div className='text-center space-y-4'>
                            <h3 className='text-xl lg:text-2xl font-bold bg-linear-to-r from-orange-500 via-pink-500 to-red-500 bg-clip-text text-transparent'>
                                INFLUENCER MARKETING
                            </h3>
                            <p className='text-gray-300 text-sm lg:text-base leading-relaxed'>
                                Connect with top influencers to amplify your brand message and reach millions of engaged followers across all social platforms.
                            </p>
                        </div>
                    </div>


                    <div className='group bg-linear-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-6 lg:p-8 hover:border-pink-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/20 animate-fade-in-up animate-float' style={{animationDelay: '0.4s'}}>
                        <div className='flex justify-center mb-6'>
                            <div className='w-16 h-16 lg:w-20 lg:h-20 bg-linear-to-r from-pink-500/20 to-orange-500/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200'>
                                <img src={contentcreation} alt="Content Creation" className='w-8 h-8 lg:w-10 lg:h-10' />
                            </div>
                        </div>
                        <div className='text-center space-y-4'>
                            <h3 className='text-xl lg:text-2xl font-bold bg-linear-to-r from-orange-500 via-pink-500 to-red-500 bg-clip-text text-transparent'>
                                CONTENT CREATION
                            </h3>
                            <p className='text-gray-300 text-sm lg:text-base leading-relaxed'>
                                We create engaging, viral-worthy content that resonates with your target audience and drives meaningful engagement.
                            </p>
                        </div>
                    </div>


                    <div className='group bg-linear-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-6 lg:p-8 hover:border-orange-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20 animate-fade-in-up animate-float' style={{animationDelay: '0.6s'}}>
                        <div className='flex justify-center mb-6'>
                            <div className='w-16 h-16 lg:w-20 lg:h-20 bg-linear-to-r from-orange-500/20 to-red-500/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200'>
                                <img src={talentmanagement} alt="Talent Management" className='w-8 h-8 lg:w-10 lg:h-10' />
                            </div>
                        </div>
                        <div className='text-center space-y-4'>
                            <h3 className='text-xl lg:text-2xl font-bold bg-linear-to-r from-orange-500 via-pink-500 to-red-500 bg-clip-text text-transparent'>
                                TALENT MANAGEMENT
                            </h3>
                            <p className='text-gray-300 text-sm lg:text-base leading-relaxed'>
                                Professional talent management services to help influencers grow their personal brand and maximize their earning potential.
                            </p>
                        </div>
                    </div>
                </div>
                <div className='text-white flex justify-center items-center pt-10 animate-fade-in-up' style={{animationDelay: '0.8s'}}>
                    <button className='items-center flex gap-3 cursor-pointer bg-linear-to-r px-3 py-1 group from-orange-900/50 to-black/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl lg:p-4 hover:border-orange-500/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20 '
                        onClick={() => navigate('/services')}>
                        <FcServices size={25} className='animate-spin-slow' />
                        View All Services
                    </button>
                </div>
            </div>

            {/* Why Go Digital Section  */}
            <div className='py-20 container mx-auto px-4'>
                <div className='text-center mb-16 animate-fade-in-up'>
                    <h2 className='text-4xl md:text-5xl font-bold text-white mb-6 animate-gradient-x'>
                        Why Go Digital With <span className='gradient-text '>SOCIOMATE</span>
                    </h2>
                    <p className='text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed animate-slide-up' style={{animationDelay: '0.3s'}}>
                        The digital landscape offers unprecedented opportunities to connect with your audience and grow your brand exponentially.
                    </p>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                    <div className='dark-glass rounded-2xl p-6 text-center card-hover animate-scale-in'>
                        <div className='text-3xl font-bold gradient-text mb-3'>5.52B</div>
                        <div className='text-white font-semibold mb-2'>Global Internet Users</div>
                        <div className='text-gray-400 text-sm'>Your audience is online and waiting to discover your brand</div>
                    </div>

                    <div className='dark-glass rounded-2xl p-6 text-center card-hover animate-scale-in' style={{ animationDelay: '0.1s' }}>
                        <div className='text-3xl font-bold gradient-text mb-3'>4.8B</div>
                        <div className='text-white font-semibold mb-2'>Social Media Users</div>
                        <div className='text-gray-400 text-sm'>Massive reach potential across all social platforms</div>
                    </div>

                    <div className='dark-glass rounded-2xl p-6 text-center card-hover animate-scale-in' style={{ animationDelay: '0.2s' }}>
                        <div className='text-3xl font-bold gradient-text mb-3'>300%</div>
                        <div className='text-white font-semibold mb-2'>Higher ROI</div>
                        <div className='text-gray-400 text-sm'>Digital marketing delivers superior returns vs traditional methods</div>
                    </div>

                    <div className='dark-glass rounded-2xl p-6 text-center card-hover animate-scale-in' style={{ animationDelay: '0.3s' }}>
                        <div className='text-3xl font-bold gradient-text mb-3'>24/7</div>
                        <div className='text-white font-semibold mb-2'>Brand Visibility</div>
                        <div className='text-gray-400 text-sm'>Our company works around the clock to attract customers</div>
                    </div>
                </div>
            </div>


        </div>

    )
}

export default Topmarketing
