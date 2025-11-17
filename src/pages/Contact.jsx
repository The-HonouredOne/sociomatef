import React, { useState } from 'react'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaInstagram, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    budget: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Handle form submission here
  }

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: 'Phone',
      details: ['+91 98765 43210', '+91 87654 32109'],
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <FaEnvelope />,
      title: 'Email',
      details: ['hello@sociomate.in', 'support@sociomate.in'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Address',
      details: ['123 Business District', 'Mumbai, Maharashtra 400001'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: <FaClock />,
      title: 'Working Hours',
      details: ['Mon - Fri: 9:00 AM - 6:00 PM', 'Sat: 10:00 AM - 4:00 PM'],
      color: 'from-orange-500 to-orange-600'
    }
  ]

  const socialLinks = [
    { icon: <FaInstagram />, name: 'Instagram', color: 'hover:text-pink-500' },
    { icon: <FaLinkedin />, name: 'LinkedIn', color: 'hover:text-blue-500' },
    { icon: <FaTwitter />, name: 'Twitter', color: 'hover:text-blue-400' },
    { icon: <FaFacebook />, name: 'Facebook', color: 'hover:text-blue-600' }
  ]

  return (
    <div className='bg-gradient-to-br from-black via-gray-900 to-black min-h-screen'>
      {/* Background Effects */}
      <div className='absolute inset-0 bg-gradient-to-r from-red-500/5 to-pink-500/5'></div>
      <div className='absolute top-40 left-10 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse'></div>
      <div className='absolute bottom-40 right-10 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000'></div>
      
      <div className='container mx-auto px-4 relative z-10 section-padding'>
        {/* Header */}
        <div className='text-center mb-16 animate-fade-in-up'>
          <h1 className='text-5xl md:text-6xl font-bold text-white mb-6'>
            Get In <span className='gradient-text'>Touch</span>
          </h1>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed'>
            Ready to make your brand go viral? Let's discuss your next big campaign and create something extraordinary together.
          </p>
        </div>

        <div className='grid lg:grid-cols-2 gap-12 mb-16'>
          {/* Contact Form */}
          <div className='animate-fade-in-left'>
            <div className='dark-glass rounded-2xl p-8'>
              <h2 className='text-3xl font-bold text-white mb-8'>Send us a Message</h2>
              <form onSubmit={handleSubmit} className='space-y-6'>
                <div className='grid md:grid-cols-2 gap-6'>
                  <div>
                    <label className='block text-gray-300 mb-2'>Full Name *</label>
                    <input
                      type='text'
                      name='name'
                      value={formData.name}
                      onChange={handleChange}
                      className='w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors'
                      placeholder='Your Name'
                      required
                    />
                  </div>
                  <div>
                    <label className='block text-gray-300 mb-2'>Email *</label>
                    <input
                      type='email'
                      name='email'
                      value={formData.email}
                      onChange={handleChange}
                      className='w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors'
                      placeholder='your@email.com'
                      required
                    />
                  </div>
                </div>
                <div className='grid md:grid-cols-2 gap-6'>
                  <div>
                    <label className='block text-gray-300 mb-2'>Phone</label>
                    <input
                      type='tel'
                      name='phone'
                      value={formData.phone}
                      onChange={handleChange}
                      className='w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors'
                      placeholder='+91 98765 43210'
                    />
                  </div>
                  <div>
                    <label className='block text-gray-300 mb-2'>Company</label>
                    <input
                      type='text'
                      name='company'
                      value={formData.company}
                      onChange={handleChange}
                      className='w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors'
                      placeholder='Your Company'
                    />
                  </div>
                </div>
                <div>
                  <label className='block text-gray-300 mb-2'>Budget Range</label>
                  <select
                    name='budget'
                    value={formData.budget}
                    onChange={handleChange}
                    className='w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors'
                  >
                    <option value=''>Select Budget Range</option>
                    <option value='under-1l'>Under ₹1 Lakh</option>
                    <option value='1l-5l'>₹1 - 5 Lakhs</option>
                    <option value='5l-10l'>₹5 - 10 Lakhs</option>
                    <option value='10l-25l'>₹10 - 25 Lakhs</option>
                    <option value='25l+'>₹25 Lakhs+</option>
                  </select>
                </div>
                <div>
                  <label className='block text-gray-300 mb-2'>Message *</label>
                  <textarea
                    name='message'
                    value={formData.message}
                    onChange={handleChange}
                    rows='5'
                    className='w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors resize-none'
                    placeholder='Tell us about your project and goals...'
                    required
                  ></textarea>
                </div>
                <button
                  type='submit'
                  className='w-full bg-gradient-to-r from-red-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-red-500/25'
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info */}
          <div className='animate-fade-in-right'>
            <div className='space-y-6'>
              {contactInfo.map((info, index) => (
                <div key={index} className='dark-glass rounded-2xl p-6 card-hover' style={{animationDelay: `${index * 0.1}s`}}>
                  <div className='flex items-start space-x-4'>
                    <div className={`bg-gradient-to-r ${info.color} p-3 rounded-lg text-white text-xl`}>
                      {info.icon}
                    </div>
                    <div>
                      <h3 className='text-xl font-bold text-white mb-2'>{info.title}</h3>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className='text-gray-300'>{detail}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className='dark-glass rounded-2xl p-6 mt-6'>
              <h3 className='text-xl font-bold text-white mb-4'>Follow Us</h3>
              <div className='flex space-x-4'>
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href='#'
                    className={`text-2xl text-gray-400 ${social.color} transition-colors duration-300 transform hover:scale-110`}
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className='text-center dark-glass rounded-2xl p-8 animate-fade-in-up'>
          <h2 className='text-3xl font-bold text-white mb-6'>Why Brands Choose Us</h2>
          <div className='grid grid-cols-2 lg:grid-cols-4 gap-8'>
            <div>
              <div className='text-3xl font-bold gradient-text mb-2'>24/7</div>
              <div className='text-gray-300'>Support Available</div>
            </div>
            <div>
              <div className='text-3xl font-bold gradient-text mb-2'>48hrs</div>
              <div className='text-gray-300'>Response Time</div>
            </div>
            <div>
              <div className='text-3xl font-bold gradient-text mb-2'>500+</div>
              <div className='text-gray-300'>Happy Clients</div>
            </div>
            <div>
              <div className='text-3xl font-bold gradient-text mb-2'>99%</div>
              <div className='text-gray-300'>Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
