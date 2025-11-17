import React, { useState } from 'react'
import { FaPlay, FaEye, FaHeart, FaShare, FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa'

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const portfolioItems = [
    {
      id: 1,
      title: 'Fashion Brand Campaign',
      category: 'fashion',
      platform: 'instagram',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
      views: '2.5M',
      engagement: '15.2%',
      description: 'Viral fashion campaign featuring top micro-influencers'
    },
    {
      id: 2,
      title: 'Tech Product Launch',
      category: 'tech',
      platform: 'youtube',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
      views: '1.8M',
      engagement: '12.8%',
      description: 'Comprehensive tech review campaign with unboxing videos'
    },
    {
      id: 3,
      title: 'Food & Beverage Promo',
      category: 'food',
      platform: 'tiktok',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
      views: '3.2M',
      engagement: '18.5%',
      description: 'Trending food challenge that went viral across platforms'
    },
    {
      id: 4,
      title: 'Fitness Brand Collab',
      category: 'fitness',
      platform: 'instagram',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
      views: '1.5M',
      engagement: '14.3%',
      description: 'Fitness transformation stories with authentic testimonials'
    },
    {
      id: 5,
      title: 'Beauty Product Series',
      category: 'beauty',
      platform: 'youtube',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400',
      views: '2.1M',
      engagement: '16.7%',
      description: 'Beauty tutorials and product reviews by top beauty influencers'
    },
    {
      id: 6,
      title: 'Travel Destination Campaign',
      category: 'travel',
      platform: 'instagram',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400',
      views: '4.1M',
      engagement: '22.1%',
      description: 'Stunning travel content showcasing exotic destinations'
    }
  ]

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'fashion', name: 'Fashion' },
    { id: 'tech', name: 'Technology' },
    { id: 'food', name: 'Food & Beverage' },
    { id: 'fitness', name: 'Fitness' },
    { id: 'beauty', name: 'Beauty' },
    { id: 'travel', name: 'Travel' }
  ]

  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter)

  const getPlatformIcon = (platform) => {
    switch(platform) {
      case 'instagram': return <FaInstagram className='text-pink-500' />
      case 'youtube': return <FaYoutube className='text-red-500' />
      case 'tiktok': return <FaTiktok className='text-black' />
      default: return <FaPlay />
    }
  }

  return (
    <div className='bg-gradient-to-br from-black via-gray-900 to-black min-h-screen'>
      {/* Background Effects */}
      <div className='absolute inset-0 bg-gradient-to-r from-red-500/5 to-pink-500/5'></div>
      <div className='absolute top-20 left-20 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse'></div>
      <div className='absolute bottom-20 right-20 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000'></div>
      
      <div className='container mx-auto px-4 relative z-10 section-padding'>
        {/* Header */}
        <div className='text-center mb-16 animate-fade-in-up'>
          <h1 className='text-5xl md:text-6xl font-bold text-white mb-6'>
            Our <span className='gradient-text'>Portfolio</span>
          </h1>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed'>
            Discover our most successful campaigns and see how we've helped brands achieve viral success and record-breaking engagement.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className='flex flex-wrap justify-center gap-4 mb-12 animate-fade-in-up'>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeFilter === category.id
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16'>
          {filteredItems.map((item, index) => (
            <div key={item.id} className='group dark-glass rounded-2xl overflow-hidden card-hover animate-scale-in' style={{animationDelay: `${index * 0.1}s`}}>
              <div className='relative overflow-hidden'>
                <img 
                  src={item.image} 
                  alt={item.title}
                  className='w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                  <div className='absolute bottom-4 left-4 right-4'>
                    <div className='flex items-center justify-between text-white'>
                      <div className='flex items-center space-x-2'>
                        <FaEye />
                        <span>{item.views}</span>
                      </div>
                      <div className='flex items-center space-x-2'>
                        <FaHeart />
                        <span>{item.engagement}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='absolute top-4 right-4'>
                  <div className='bg-white/20 backdrop-blur-sm rounded-full p-2'>
                    {getPlatformIcon(item.platform)}
                  </div>
                </div>
              </div>
              <div className='p-6'>
                <h3 className='text-xl font-bold text-white mb-2'>{item.title}</h3>
                <p className='text-gray-300 mb-4'>{item.description}</p>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center space-x-4 text-sm text-gray-400'>
                    <div className='flex items-center space-x-1'>
                      <FaEye />
                      <span>{item.views} views</span>
                    </div>
                    <div className='flex items-center space-x-1'>
                      <FaHeart />
                      <span>{item.engagement}</span>
                    </div>
                  </div>
                  <button className='text-red-500 hover:text-red-400 transition-colors'>
                    <FaShare />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className='dark-glass rounded-2xl p-8 mb-16 animate-fade-in-up'>
          <h2 className='text-3xl font-bold text-white text-center mb-8'>Campaign Results</h2>
          <div className='grid grid-cols-2 lg:grid-cols-4 gap-8 text-center'>
            <div>
              <div className='text-4xl font-bold gradient-text mb-2'>15M+</div>
              <div className='text-gray-300'>Total Reach</div>
            </div>
            <div>
              <div className='text-4xl font-bold gradient-text mb-2'>2.5M+</div>
              <div className='text-gray-300'>Engagements</div>
            </div>
            <div>
              <div className='text-4xl font-bold gradient-text mb-2'>18.2%</div>
              <div className='text-gray-300'>Avg. Engagement Rate</div>
            </div>
            <div>
              <div className='text-4xl font-bold gradient-text mb-2'>95%</div>
              <div className='text-gray-300'>Client Satisfaction</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className='text-center dark-glass rounded-2xl p-12 animate-fade-in-up'>
          <h2 className='text-4xl font-bold text-white mb-6'>Ready for Your Success Story?</h2>
          <p className='text-xl text-gray-300 mb-8 max-w-2xl mx-auto'>
            Join our portfolio of successful brands. Let's create your next viral campaign together.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <button className='bg-gradient-to-r from-red-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-red-500/25'>
              Start Your Campaign
            </button>
            <button className='border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105'>
              Download Case Study
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Portfolio
