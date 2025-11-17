import React from 'react'
import { FaStar, FaQuoteLeft, FaArrowLeft, FaArrowRight } from 'react-icons/fa'

const Client = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      position: 'Marketing Director',
      company: 'FashionForward',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
      rating: 5,
      text: 'SocioMate transformed our brand presence completely. Our engagement increased by 300% within just 3 months. Their team understands the pulse of social media like no other.'
    },
    {
      id: 2,
      name: 'Rahul Gupta',
      position: 'CEO',
      company: 'TechNova',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      rating: 5,
      text: 'The ROI we achieved through SocioMate\'s campaigns exceeded all our expectations. They delivered results that our in-house team couldn\'t achieve in years.'
    },
    {
      id: 3,
      name: 'Anita Desai',
      position: 'Brand Manager',
      company: 'GlowBeauty',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      rating: 5,
      text: 'Working with SocioMate was a game-changer. Their influencer network and creative campaigns helped us reach millions of potential customers authentically.'
    },
    {
      id: 4,
      name: 'Vikram Singh',
      position: 'Founder',
      company: 'FitLife',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      rating: 5,
      text: 'SocioMate doesn\'t just run campaigns, they build communities. Our brand loyalty has never been stronger thanks to their strategic approach.'
    },
    {
      id: 5,
      name: 'Meera Patel',
      position: 'Marketing Head',
      company: 'EcoLiving',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      rating: 5,
      text: 'The attention to detail and personalized service from SocioMate is unmatched. They treat our brand like their own and it shows in the results.'
    },
    {
      id: 6,
      name: 'Arjun Mehta',
      position: 'CMO',
      company: 'TravelBuddy',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      rating: 5,
      text: 'SocioMate helped us go from a startup to a recognized brand in the travel industry. Their campaigns generated buzz that traditional marketing never could.'
    }
  ]

  const clientLogos = [
    { name: 'FashionForward', logo: 'FF' },
    { name: 'TechNova', logo: 'TN' },
    { name: 'GlowBeauty', logo: 'GB' },
    { name: 'FitLife', logo: 'FL' },
    { name: 'EcoLiving', logo: 'EL' },
    { name: 'TravelBuddy', logo: 'TB' },
    { name: 'FoodieHub', logo: 'FH' },
    { name: 'StyleCo', logo: 'SC' },
    { name: 'HealthPlus', logo: 'HP' },
    { name: 'GameZone', logo: 'GZ' },
    { name: 'BookWorld', logo: 'BW' },
    { name: 'MusicBox', logo: 'MB' }
  ]

  const achievements = [
    {
      number: '500+',
      label: 'Happy Clients',
      description: 'Brands trust us with their digital presence'
    },
    {
      number: '15M+',
      label: 'Total Reach',
      description: 'People reached through our campaigns'
    },
    {
      number: '98%',
      label: 'Retention Rate',
      description: 'Clients continue working with us'
    },
    {
      number: '300%',
      label: 'Avg ROI',
      description: 'Return on investment for our clients'
    }
  ]

  return (
    <div className='bg-gradient-to-br from-black via-gray-900 to-black min-h-screen'>
      {/* Background Effects */}
      <div className='absolute inset-0 bg-gradient-to-r from-red-500/5 to-pink-500/5'></div>
      <div className='absolute top-40 right-10 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse'></div>
      <div className='absolute bottom-40 left-10 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000'></div>
      
      <div className='container mx-auto px-4 relative z-10 section-padding'>
        {/* Header */}
        <div className='text-center mb-16 animate-fade-in-up'>
          <h1 className='text-5xl md:text-6xl font-bold text-white mb-6'>
            Happy <span className='gradient-text'>Clients</span>
          </h1>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed'>
            Don't just take our word for it. Here's what our clients say about their experience working with SocioMate.
          </p>
        </div>

        {/* Client Logos */}
        <div className='mb-20 animate-fade-in-up'>
          <h2 className='text-3xl font-bold text-white text-center mb-12'>Trusted by Leading Brands</h2>
          <div className='grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8'>
            {clientLogos.map((client, index) => (
              <div key={index} className='dark-glass rounded-2xl p-6 text-center card-hover animate-scale-in' style={{animationDelay: `${index * 0.1}s`}}>
                <div className='w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-3'>
                  {client.logo}
                </div>
                <div className='text-gray-300 text-sm'>{client.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className='mb-20'>
          <h2 className='text-4xl font-bold text-white text-center mb-12 animate-fade-in-up'>What Our Clients Say</h2>
          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {testimonials.map((testimonial, index) => (
              <div key={testimonial.id} className='dark-glass rounded-2xl p-8 card-hover animate-scale-in' style={{animationDelay: `${index * 0.1}s`}}>
                <div className='flex items-center mb-6'>
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className='w-16 h-16 rounded-full object-cover mr-4'
                  />
                  <div>
                    <h3 className='text-white font-bold text-lg'>{testimonial.name}</h3>
                    <p className='text-gray-400 text-sm'>{testimonial.position}</p>
                    <p className='text-red-500 text-sm font-semibold'>{testimonial.company}</p>
                  </div>
                </div>
                
                <div className='flex mb-4'>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className='text-yellow-500' />
                  ))}
                </div>
                
                <div className='relative'>
                  <FaQuoteLeft className='text-red-500/30 text-2xl absolute -top-2 -left-2' />
                  <p className='text-gray-300 leading-relaxed pl-6'>
                    {testimonial.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className='mb-16'>
          <h2 className='text-4xl font-bold text-white text-center mb-12 animate-fade-in-up'>Our Achievements</h2>
          <div className='grid grid-cols-2 lg:grid-cols-4 gap-8'>
            {achievements.map((achievement, index) => (
              <div key={index} className='text-center dark-glass rounded-2xl p-8 card-hover animate-scale-in' style={{animationDelay: `${index * 0.2}s`}}>
                <div className='text-4xl font-bold gradient-text mb-2'>{achievement.number}</div>
                <div className='text-xl font-semibold text-white mb-2'>{achievement.label}</div>
                <div className='text-gray-400 text-sm'>{achievement.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className='text-center dark-glass rounded-2xl p-12 animate-fade-in-up'>
          <h2 className='text-4xl font-bold text-white mb-6'>Join Our Success Stories</h2>
          <p className='text-xl text-gray-300 mb-8 max-w-2xl mx-auto'>
            Ready to become our next success story? Let's discuss how we can help your brand achieve similar results.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <button className='bg-gradient-to-r from-red-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-red-500/25'>
              Start Your Journey
            </button>
            <button className='border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105'>
              Read Case Studies
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Client
