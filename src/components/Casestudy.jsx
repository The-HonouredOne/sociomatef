import React from 'react'
import { FaArrowRight, FaInstagram, FaYoutube, FaTiktok, FaChartLine, FaUsers, FaHeart } from 'react-icons/fa'

const Casestudy = () => {
  const caseStudies = [
    {
      id: 1,
      title: 'Fashion Brand Viral Campaign',
      brand: 'StyleCo',
      platform: 'Instagram',
      icon: <FaInstagram className='text-pink-500' />,
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
      description: 'Transformed a startup fashion brand into a viral sensation with micro-influencer partnerships and trending hashtag campaigns.',
      results: {
        reach: '2.5M',
        engagement: '18.5%',
        sales: '300%'
      },
      challenge: 'Low brand awareness in competitive fashion market',
      solution: 'Strategic micro-influencer partnerships with authentic storytelling'
    },
    {
      id: 2,
      title: 'Fashion Brand Viral Campaign',
      brand: 'StyleCo',
      platform: 'Instagram',
      icon: <FaInstagram className='text-pink-500' />,
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
      description: 'Transformed a startup fashion brand into a viral sensation with micro-influencer partnerships and trending hashtag campaigns.',
      results: {
        reach: '2.5M',
        engagement: '18.5%',
        sales: '300%'
      },
      challenge: 'Low brand awareness in competitive fashion market',
      solution: 'Strategic micro-influencer partnerships with authentic storytelling'
    },
  
    {
      id: 3,
      title: 'Fashion Brand Viral Campaign',
      brand: 'StyleCo',
      platform: 'Instagram',
      icon: <FaInstagram className='text-pink-500' />,
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
      description: 'Transformed a startup fashion brand into a viral sensation with micro-influencer partnerships and trending hashtag campaigns.',
      results: {
        reach: '2.5M',
        engagement: '18.5%',
        sales: '300%'
      },
      challenge: 'Low brand awareness in competitive fashion market',
      solution: 'Strategic micro-influencer partnerships with authentic storytelling'
    },
  
  
  ]

  return (
    <div className='bg-gradient-to-br from-black via-gray-900 to-black py-20 relative overflow-hidden'>
      
      <div className='absolute inset-0 bg-gradient-to-r from-red-500/5 to-pink-500/5'></div>
      <div className='absolute top-20 right-10 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse'></div>
      <div className='absolute bottom-20 left-10 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000'></div>
      
      <div className='container mx-auto px-4 relative z-10'>
    
        <div className='text-center mb-16 animate-fade-in-up'>
          <h2 className='text-4xl md:text-5xl font-bold text-white mb-6'>
            Success <span className='gradient-text'>Case Studies</span>
          </h2>
          <p className='text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed'>
            We have worked with amazing brand teams & powerful content creators to drive impact beyond imagination. Here are some of our most successful campaigns.
          </p>
        </div>

       
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16'>
          {caseStudies.map((study, index) => (
            <div key={study.id} className='dark-glass rounded-2xl overflow-hidden card-hover animate-scale-in' style={{animationDelay: `${index * 0.2}s`}}>
           
              <div className='relative overflow-hidden h-48'>
                <img 
                  src={study.image} 
                  alt={study.title}
                  className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
                />
                <div className='absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2'>
                  {study.icon}
                </div>
                <div className='absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1'>
                  <span className='text-white text-sm font-semibold'>{study.platform}</span>
                </div>
              </div>
              
             
              <div className='p-6'>
                <div className='mb-4'>
                  <h3 className='text-xl font-bold text-white mb-2'>{study.title}</h3>
                  <p className='text-red-500 font-semibold text-sm mb-3'>{study.brand}</p>
                  <p className='text-gray-300 text-sm leading-relaxed'>{study.description}</p>
                </div>
                
            
                <div className='grid grid-cols-3 gap-4 mb-6'>
                  <div className='text-center'>
                    <div className='text-lg font-bold gradient-text'>{study.results.reach}</div>
                    <div className='text-gray-400 text-xs'>Reach</div>
                  </div>
                  <div className='text-center'>
                    <div className='text-lg font-bold gradient-text'>{study.results.engagement}</div>
                    <div className='text-gray-400 text-xs'>Engagement</div>
                  </div>
                  <div className='text-center'>
                    <div className='text-lg font-bold gradient-text'>+{study.results.sales}</div>
                    <div className='text-gray-400 text-xs'>Sales Growth</div>
                  </div>
                </div>
                
            
                <div className='space-y-3 mb-6'>
                  <div>
                    <h4 className='text-white font-semibold text-sm mb-1'>Challenge:</h4>
                    <p className='text-gray-400 text-xs'>{study.challenge}</p>
                  </div>
                  <div>
                    <h4 className='text-white font-semibold text-sm mb-1'>Solution:</h4>
                    <p className='text-gray-400 text-xs'>{study.solution}</p>
                  </div>
                </div>
                
                
                <button className='w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 rounded-full font-semibold text-sm hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-red-500/25 flex items-center justify-center gap-2'>
                  Read Full Case Study
                  <FaArrowRight className='text-xs' />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className='text-center dark-glass rounded-2xl p-8 animate-fade-in-up'>
          <h3 className='text-2xl font-bold text-white mb-4'>Want Similar Results for Your Brand?</h3>
          <p className='text-gray-300 mb-6 max-w-2xl mx-auto'>
            Let's discuss how we can create a custom campaign strategy that delivers exceptional results for your brand.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <button className='bg-gradient-to-r from-red-500 to-pink-500 text-white px-8 py-3 rounded-full font-semibold hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-red-500/25'>
              Start Your Campaign
            </button>
            <button className='border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105'>
              View All Case Studies
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Casestudy
