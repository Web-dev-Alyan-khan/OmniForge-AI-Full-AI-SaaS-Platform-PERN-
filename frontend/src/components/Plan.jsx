import { PricingTable } from '@clerk/clerk-react'
import React from 'react'

const Plan = () => {
  return (
    <div className='min-h-screen bg-zinc-950 py-20 px-5'>
      <div className='max-w-4xl mx-auto text-center'> {/* Size ko chota karne ke liye max-w-4xl kiya */}
        
        {/* Header Section */}
        <div className='mb-12'>
          <h1 className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-purple-300 to-purple-600 bg-clip-text text-transparent mb-4'>
            Choose Your Plan
          </h1>
          <p className='text-gray-400 text-base max-w-lg mx-auto'>
            Find the perfect plan for your content creation needs.
          </p>
        </div>

        {/* Pricing Table Container */}
        <div className='relative group max-w-3xl mx-auto'> {/* Table size container */}
          {/* Subtle Cyberpunk Glow */}
          <div className='absolute -inset-0.5 bg-gradient-to-r from-purple-500/30 to-blue-500/30 rounded-[2rem] blur-xl opacity-50'></div>
          
          <div className='relative bg-zinc-900/50 border border-white/5 rounded-[2rem] backdrop-blur-3xl overflow-hidden'>
             <PricingTable 
               appearance={{
                 variables: {
                   colorPrimary: '#A855F7', // Purple-500 matching your aurora theme
                   colorBackground: 'transparent',
                   colorText: '#ffffff',
                   colorTextSecondary: '#A1A1AA',
                   borderRadius: '1rem',
                 },
                 elements: {
                   card: 'bg-transparent border-none shadow-none',
                   navbar: 'hidden', // Clean look ke liye navbar hide kiya
                   button: 'bg-purple-600 hover:bg-purple-700 transition-all duration-300 shadow-[0_0_15px_rgba(168,85,247,0.4)]',
                 }
               }}
             />
          </div>
        </div>

        {/* Support Link */}
        <p className='mt-10 text-zinc-500 text-xs tracking-widest uppercase'>
          Secure payments powered by <span className='text-zinc-300'>Stripe</span>
        </p>
      </div>
    </div>
  )
}

export default Plan