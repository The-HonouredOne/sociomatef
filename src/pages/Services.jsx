import React from 'react'
import { FaInstagram, FaYoutube, FaTiktok, FaTwitter, FaLinkedin, FaFacebook, FaChartLine, FaBullhorn, FaVideo, FaPalette, FaUsers, FaRocket } from 'react-icons/fa'

const Services = () => {
  const services = [
    {
      icon: <FaInstagram />,
      title: 'Instagram Marketing',
      description: 'Leverage Instagram\'s visual power with influencer partnerships, story campaigns, and viral content creation.',
      features: ['Story Campaigns', 'Reel Collaborations', 'IGTV Content', 'Live Sessions']
    },
    {
      icon: <FaYoutube />,
      title: 'YouTube Campaigns',
      description: 'Create compelling video content with top YouTubers to showcase your brand and drive conversions.',
      features: ['Product Reviews', 'Unboxing Videos', 'Brand Integrations', 'Channel Partnerships']
    },
    {
      icon: <FaTiktok />,
      title: 'TikTok Viral Marketing',
      description: 'Tap into TikTok\'s explosive growth with trending challenges and creative short-form content.',
      features: ['Hashtag Challenges', 'Trend Participation', 'Dance Videos', 'Comedy Skits']
    },
    {
      icon: <FaChartLine />,
      title: 'Analytics & Reporting',
      description: 'Comprehensive campaign tracking with real-time analytics and detailed performance reports.',
      features: ['ROI Tracking', 'Engagement Metrics', 'Reach Analysis', 'Conversion Reports']
    },
    {
      icon: <FaBullhorn />,
      title: 'Brand Strategy',
      description: 'Develop comprehensive influencer marketing strategies tailored to your brand\'s unique goals.',
      features: ['Market Research', 'Competitor Analysis', 'Campaign Planning', 'Brand Positioning']
    },
    {
      icon: <FaVideo />,
      title: 'Content Creation',
      description: 'Professional content creation services including photography, videography, and graphic design.',
      features: ['Photo Shoots', 'Video Production', 'Graphic Design', 'Content Planning']
    }
  ]

  const platforms = [
    { icon: <FaInstagram />, name: 'Instagram', color: 'from-pink-500 to-purple-500' },
    { icon: <FaYoutube />, name: 'YouTube', color: 'from-red-500 to-red-600' },
    { icon: <FaTiktok />, name: 'TikTok', color: 'from-black to-gray-800' },
    { icon: <FaTwitter />, name: 'Twitter', color: 'from-blue-400 to-blue-500' },
    { icon: <FaLinkedin />, name: 'LinkedIn', color: 'from-blue-600 to-blue-700' },
    { icon: <FaFacebook />, name: 'Facebook', color: 'from-blue-500 to-blue-600' }
  ]

  return (
    <div className='bg-gradient-to-br from-black via-gray-900 to-black min-h-screen'>
      {/* Background Effects */}
      <div className='absolute inset-0 bg-gradient-to-r from-red-500/5 to-pink-500/5'></div>
      <div className='absolute top-20 right-10 w-72 h-72 bg-red-500/10 rounded-full blur-3xl animate-pulse'></div>
      <div className='absolute bottom-20 left-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000'></div>
      
      <div className='container mx-auto px-4 relative z-10 section-padding'>
        {/* Header */}
        <div className='text-center mb-16 animate-fade-in-up'>
          <h1 className='text-5xl md:text-6xl font-bold text-white mb-6'>
            Our <span className='gradient-text'>Services</span>
          </h1>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed'>
            Comprehensive influencer marketing solutions designed to amplify your brand's reach and drive exceptional results.
          </p>
        </div>

        {/* Services Grid */}
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20'>
          {services.map((service, index) => (
            <div key={index} className='dark-glass rounded-2xl p-8 card-hover animate-scale-in' style={{animationDelay: `${index * 0.1}s`}}>
              <div className='text-4xl text-red-500 mb-6'>
                {service.icon}
              </div>
              <h3 className='text-2xl font-bold text-white mb-4'>{service.title}</h3>
              <p className='text-gray-300 mb-6 leading-relaxed'>{service.description}</p>
              <ul className='space-y-2'>
                {service.features.map((feature, idx) => (
                  <li key={idx} className='flex items-center text-gray-400'>
                    <div className='w-1.5 h-1.5 bg-gradient-to-r from-red-500 to-pink-500 rounded-full mr-3'></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Platforms Section */}
        <div className='text-center mb-12 animate-fade-in-up'>
          <h2 className='text-4xl font-bold text-white mb-6'>Platforms We Dominate</h2>
          <p className='text-xl text-gray-300 max-w-2xl mx-auto'>
            We work across all major social media platforms to maximize your brand's visibility and engagement.
          </p>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20'>
          {platforms.map((platform, index) => (
            <div key={index} className={`bg-gradient-to-br ${platform.color} rounded-2xl p-6 text-center card-hover animate-scale-in`} style={{animationDelay: `${index * 0.1}s`}}>
              <div className='text-4xl text-white mb-3 flex justify-center'>
                {platform.icon}
              </div>
              <div className='text-white font-semibold'>{platform.name}</div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className='text-center dark-glass rounded-2xl p-12 animate-fade-in-up'>
          <h2 className='text-4xl font-bold text-white mb-6'>Ready to Go Viral?</h2>
          <p className='text-xl text-gray-300 mb-8 max-w-2xl mx-auto'>
            Let's create a campaign that not only reaches your audience but creates a lasting impact. Get started today!
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <button className='bg-gradient-to-r from-red-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-red-500/25'>
              Start Your Campaign
            </button>
            <button className='border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105'>
              View Case Studies
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Services
