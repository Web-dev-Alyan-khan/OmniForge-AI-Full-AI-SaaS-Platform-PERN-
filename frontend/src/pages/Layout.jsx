import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { assets } from "../assets/assets"
import { Menu, X, Bell, Zap } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import { useUser, RedirectToSignIn } from '@clerk/clerk-react'

const Layout = () => {
  const navigate = useNavigate()
  const [sidebar, setSidebar] = useState(false)
  const { isSignedIn } = useUser()

  if (!isSignedIn) return <RedirectToSignIn />

  return (
    <div className='min-h-screen bg-[#050505] text-white flex overflow-hidden font-sans'>
      <Sidebar sidebar={sidebar} setSidebar={setSidebar} />

      <div className='flex-1 flex flex-col min-w-0 relative'>
        {/* Modern Top Nav */}
        <nav className='h-20 border-b border-white/[0.03] bg-zinc-950/20 backdrop-blur-2xl px-8 flex items-center justify-between sticky top-0 z-40'>
          <div className='flex items-center gap-6'>
            <button 
              onClick={() => setSidebar(!sidebar)}
              className='lg:hidden p-2.5 bg-white/5 hover:bg-purple-500/20 border border-white/10 rounded-xl transition-all'
            >
              {sidebar ? <X size={22} /> : <Menu size={22} />}
            </button>
            
            {/* Improved Logo Size */}
            <div className='flex items-center gap-3 group cursor-pointer' onClick={() => navigate('/')}>
               
              <span className='hidden md:block font-black text-2xl tracking-tighter bg-gradient-to-r from-white to-white/40 bg-clip-text text-transparent'>
                OMNIFORE<span className='text-purple-500'> AI</span>
              </span>
            </div>
          </div>

          <div className='flex items-center gap-5'>
            <div className='hidden sm:flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full'>
              <Zap size={14} className='text-purple-400 fill-purple-400' />
              <span className='text-[10px] font-bold uppercase tracking-widest text-purple-200'>Ultra Plan</span>
            </div>
            <button className='p-2.5 text-zinc-400 hover:text-white bg-white/5 border border-white/10 rounded-xl transition-all relative group'>
              <Bell size={20} />
              <span className='absolute top-2.5 right-2.5 w-2 h-2 bg-purple-500 rounded-full border-2 border-[#050505] group-hover:scale-125 transition-transform'></span>
            </button>
          </div>
        </nav>

        <main className='flex-1 overflow-y-auto relative custom-scrollbar'>
          {/* Constant Aurora Mesh */}
          <div className='absolute top-0 right-0 w-[800px] h-[600px] bg-purple-600/[0.03] blur-[150px] -z-10 pointer-events-none'></div>
          <div className='absolute bottom-0 left-0 w-[600px] h-[400px] bg-blue-600/[0.02] blur-[150px] -z-10 pointer-events-none'></div>
          
          <div className='p-4 md:p-8'>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default Layout