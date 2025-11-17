import React from 'react'
import Hero from '../components/Hero'
import Topmarketing from '../components/Topmarketing'
import Whydigital from '../components/Whydigital'
import Casestudy from '../components/Casestudy'
import Caterto from '../components/Caterto'
import Howtodo from '../components/Howtodo'

const Home = () => {
  return (
    <div>
      <Hero />
      <div className='bg-linear-to-br from-black via-gray-900 to-black relative'>
             <div className='absolute inset-0 bg-linear-to-r from-red-500/10 to-pink-500/10'></div>
            <div className='absolute top-20 left-10 w-32 h-32 md:w-72 md:h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse'></div>
            <div className='absolute bottom-20 right-10 w-48 h-48 md:w-96 md:h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000'></div>
        <Topmarketing />
        <Whydigital />
      </div>
      <Casestudy/>
    <Caterto/>
    <Howtodo/>
    </div>
  )
}

export default Home
