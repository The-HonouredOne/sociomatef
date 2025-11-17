import React from 'react'
import { FaRocket, FaUsers, FaTrophy, FaHeart } from 'react-icons/fa'

const About = () => {
  const stats = [
    { icon: <FaUsers />, number: '500+', label: 'Happy Clients' },
    { icon: <FaRocket />, number: '1000+', label: 'Campaigns Launched' },
    { icon: <FaTrophy />, number: '50+', label: 'Awards Won' },
    { icon: <FaHeart />, number: '99%', label: 'Client Satisfaction' }
  ]

  return (
    <div className='bg-gradient-to-br from-black via-gray-900 to-black min-h-screen'>
      {/* Background Effects */}
      <div className='absolute inset-0 bg-gradient-to-r from-red-500/5 to-pink-500/5'></div>
      <div className='absolute top-40 left-20 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse'></div>
      <div className='absolute bottom-40 right-20 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000'></div>

      <div className='container mx-auto px-4 relative z-10 section-padding'>
        {/* Header */}
        <div className='text-center mb-16 animate-fade-in-up'>
          <h1 className='text-5xl md:text-6xl font-bold text-white mb-6'>
            About <span className='gradient-text'>SocioMate</span>
          </h1>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed'>
            India's leading influencer marketing agency, transforming brands through authentic connections and viral campaigns.
          </p>
        </div>

        {/* Story Section */}
        <div className='grid lg:grid-cols-2 gap-12 items-center mb-20'>
          <div className='animate-fade-in-left'>
            <h2 className='text-4xl font-bold text-white mb-6'>Our Story</h2>
            <p className='text-gray-300 text-lg leading-relaxed mb-6'>
              Founded with a vision to revolutionize digital marketing, SocioMate has grown from a small startup to India's most trusted influencer marketing agency. We believe in the power of authentic storytelling and genuine connections.
            </p>
            <p className='text-gray-300 text-lg leading-relaxed'>
              Our journey began with a simple idea: to help brands connect with their audience through the most powerful medium of our time - social influence. Today, we've helped hundreds of brands achieve viral success and record-breaking engagement.
            </p>
          </div>
          <div className='animate-fade-in-right'>
            <div className='dark-glass rounded-2xl p-8'>
              <h3 className='text-2xl font-bold text-white mb-6'>Why Choose Us?</h3>
              <ul className='space-y-4'>
                <li className='flex items-center text-gray-300'>
                  <div className='w-2 h-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-full mr-4'></div>
                  Data-driven campaign strategies
                </li>
                <li className='flex items-center text-gray-300'>
                  <div className='w-2 h-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-full mr-4'></div>
                  Extensive influencer network
                </li>
                <li className='flex items-center text-gray-300'>
                  <div className='w-2 h-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-full mr-4'></div>
                  Real-time analytics & reporting
                </li>
                <li className='flex items-center text-gray-300'>
                  <div className='w-2 h-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-full mr-4'></div>
                  24/7 dedicated support
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20'>
          {stats.map((stat, index) => (
            <div key={index} className='text-center animate-scale-in card-hover dark-glass rounded-2xl p-6' style={{ animationDelay: `${index * 0.2}s` }}>
              <div className='text-4xl text-red-500 mb-4 flex justify-center'>
                {stat.icon}
              </div>
              <div className='text-3xl font-bold text-white mb-2'>{stat.number}</div>
              <div className='text-gray-300'>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className='grid lg:grid-cols-2 gap-12'>
          <div className='dark-glass rounded-2xl p-8 animate-fade-in-left card-hover'>
            <h3 className='text-3xl font-bold text-white mb-6'>Our Mission</h3>
            <p className='text-gray-300 text-lg leading-relaxed'>
              Enpowering brands with authentic storytelling through innovative infuencer marketing and talent management </p>
          </div>
          <div className='dark-glass rounded-2xl p-8 animate-fade-in-right card-hover'>
            <h3 className='text-3xl font-bold text-white mb-6'>Our Vision</h3>
            <p className='text-gray-300 text-lg leading-relaxed'>
              To revolutionize influencer maketing, fostering trust growth through meaningful collaborations </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
