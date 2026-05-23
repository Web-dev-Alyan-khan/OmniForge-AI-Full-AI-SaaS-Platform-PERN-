import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser, useClerk } from '@clerk/clerk-react'
import { AiToolsData } from '../assets/assets'
import { motion } from 'framer-motion' // Animations ke liye

const AiTools = () => {
    const navigate = useNavigate()
    const { isSignedIn } = useUser()
    const { openSignIn } = useClerk()

    const handleToolClick = (path) => {
        if (isSignedIn) {
            navigate(path)
        } else {
            openSignIn()
        }
    }

    return (
        <div className='py-16 md:py-24 px-5 max-w-7xl mx-auto relative'>
            {/* Background Decor - Midnight Aurora Effect */}
            <div className='absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-full bg-purple-600/5 blur-[120px] -z-10 pointer-events-none'></div>

            {/* Header Section */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className='text-center mb-12 md:mb-20'
            >
                <h2 className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-purple-300 to-purple-600 bg-clip-text text-transparent mb-4'>
                    Powerful AI Tools
                </h2>
                <p className='text-gray-400 text-base md:text-xl max-w-2xl mx-auto leading-relaxed'>
                    Everything you need to create, enhance, and optimize your content 
                    with cutting-edge artificial intelligence.
                </p>
            </motion.div>

            {/* Grid Section */}
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10'>
                {AiToolsData.map((tool, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -10 }}
                        onClick={() => handleToolClick(tool.path)}
                        className='group relative cursor-pointer p-8 rounded-[2.5rem] border border-white/5 bg-zinc-900/40 backdrop-blur-md transition-all duration-300'
                    >
                        {/* Hover Gradient Border Effect */}
                        <div className='absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10'></div>

                        {/* Icon Container */}
                        <div 
                            className='w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-8 shadow-2xl relative overflow-hidden group-hover:scale-110 transition-transform duration-500'
                            style={{ 
                                background: `linear-gradient(135deg, ${tool.bg.from}, ${tool.bg.to})` 
                            }}
                        >
                            <tool.Icon className='text-white w-7 h-7 md:w-8 md:h-8 relative z-10' />
                            {/* Inner Glow */}
                            <div className='absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity'></div>
                        </div>

                        <h3 className='text-2xl md:text-3xl font-semibold mb-3 text-white flex items-center gap-2'>
                            {tool.title}
                            <span className='opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-purple-400 text-xl'>→</span>
                        </h3>
                        
                        <p className='text-gray-400 text-base md:text-lg leading-relaxed group-hover:text-gray-300 transition-colors'>
                            {tool.description}
                        </p>

                        {/* Bottom Glow */}
                        <div className='absolute bottom-4 right-8 w-12 h-1 text-purple-500/0 group-hover:text-purple-500/40 transition-all font-black text-4xl'>
                            ///
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default AiTools