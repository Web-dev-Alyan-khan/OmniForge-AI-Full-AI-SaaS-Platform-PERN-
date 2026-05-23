import React from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from "../assets/assets"
import { Play } from 'lucide-react' // Optional for the demo button

const Hero = () => {
    // Fixed typos: useNavigate and navigate
    const navigate = useNavigate()

    return (
        <div className='flex flex-col items-center justify-center text-center py-12 px-6 min-h-[80vh]'>
            
            {/* Trust Badge */}
            <div className='flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full mb-8 backdrop-blur-md'>
                <img src={assets.user_group} alt="users" className='w-20' />
                <span className='text-sm text-gray-300'>Trusted by 20k+ creators</span>
            </div>

            {/* Main Content */}
            <div className='max-w-4xl'>
                <h1 className='text-5xl md:text-7xl font-bold leading-tight tracking-tight'>
                    Create amazing content with <span>{" "}</span>  
                    <span className='bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent'>
                         AI tools
                    </span>
                </h1>
                
                <p className='mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto'>
                    Transform your content creation with our suite of premium AI Tools. 
                    Write articles, <span className='text-white font-medium'>generate images</span>, and enhance your workflow.
                </p>
            </div>

            {/* Call to Action Buttons */}
            <div className='mt-10 flex flex-col sm:flex-row items-center gap-4'>
                <button 
                    onClick={() => navigate('/ai')}
                    className='bg-zinc-100 text-black px-10 py-4 rounded-full font-semibold text-lg hover:bg-white transition-all shadow-lg shadow-purple-500/20'
                >
                    Start creating now
                </button>
                
                <button className='flex items-center gap-2 border border-zinc-700 bg-zinc-900/50 text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-zinc-800 transition-all'>
                    <Play size={20} fill='white'/> Watch demo
                </button>
            </div>

            {/* Decorative Background Element (Optional) */}
            <div className='absolute -z-10 top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-6xl opacity-20 pointer-events-none'>
                <div className='absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full blur-[120px]'></div>
                <div className='absolute bottom-20 right-10 w-72 h-72 bg-blue-600 rounded-full blur-[120px]'></div>
            </div>
        </div>
    )
}

export default Hero