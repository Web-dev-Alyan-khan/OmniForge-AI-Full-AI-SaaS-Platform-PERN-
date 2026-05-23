import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import AiTools from '../components/AiTools' // Fixed casing to match standard React naming
import Testimonial from '../components/Testimonial'
import Plan from '../components/Plan'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div className='min-h-screen bg-zinc-950 text-white overflow-x-hidden'>
      {/* 
          Optional: Add a global background gradient or noise texture here 
          to tie the Hero and AiTools sections together.
      */}
      <div className='max-w-7xl mx-auto'>
        <Navbar />
        <Hero />
      </div>

      {/* AiTools usually looks better in its own full-width section or contained */}
      <section id="tools" className='relative'>
        <AiTools />
      </section>
      <Testimonial/>
      <Plan/>
      <Footer/>
    </div>
  )
}

export default Home