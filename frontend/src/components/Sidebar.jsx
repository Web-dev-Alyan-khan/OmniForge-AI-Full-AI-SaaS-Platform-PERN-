import React from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Eraser, Hash, House, Image, SquarePen, 
  Layers, FileText, Users, ChevronRight,
  LogOut
} from 'lucide-react'
import { useUser, useClerk, Protect } from '@clerk/clerk-react'

const Sidebar = ({ sidebar, setSidebar }) => {
  const { user } = useUser()
  // Corrected: Destructured signOut from useClerk
  const { openUserProfile, signOut } = useClerk()

  const navItems = [
    { to: '/ai', label: 'Dashboard', Icon: House },
    { to: '/ai/write-article', label: 'Write Article', Icon: SquarePen },
    { to: '/ai/blog-titles', label: 'Blog Titles', Icon: Hash },
    { to: '/ai/generate-images', label: 'Generate Images', Icon: Image },
    { to: '/ai/remove-background', label: 'Remove Background', Icon: Eraser },
    { to: '/ai/remove-object', label: 'Remove Object', Icon: Layers },
    { to: '/ai/review-resume', label: 'Review Resume', Icon: FileText },
    { to: '/ai/community', label: 'Community', Icon: Users },
  ]

  return (
    <>
      {sidebar && (
        <div className='fixed inset-0 bg-black/80 backdrop-blur-md z-40 lg:hidden' onClick={() => setSidebar(false)}></div>
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 w-80 bg-[#080808] border-r border-white/[0.03] 
        transition-all duration-500 z-50 flex flex-col
        ${sidebar ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        
        {/* Profile Card */}
        <div className='p-10'>
          <div 
            onClick={() => openUserProfile()}
            className='relative group p-4 rounded-[2rem] bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.02] hover:border-purple-500/30 transition-all duration-500 cursor-pointer'
          >
            <div className='flex flex-col items-center text-center gap-4'>
                <div className='relative'>
                    <div className='absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-50 transition-opacity'></div>
                    <img 
                        src={user?.imageUrl} 
                        alt="avatar" 
                        className='relative w-20 h-20 rounded-2xl border transition-all duration-500'
                    />
                </div>
                <div>
                  <h1 className='text-lg font-black tracking-tight text-white group-hover:text-purple-400 transition-colors'>{user?.firstName}</h1>
                </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className='flex-1 overflow-y-auto px-6 space-y-2 custom-scrollbar'>
          <p className='text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] mb-4 ml-4'>Primary Systems</p>
          
          {navItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.to}
              onClick={() => setSidebar(false)}
            >
              {({ isActive }) => (
                <div className={`
                  relative flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300 group
                  ${isActive ? 'bg-purple-600/10 text-white' : 'text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.02]'}
                `}>
                  <div className='flex items-center gap-4 relative z-10'>
                    <item.Icon size={18} className={`${isActive ? 'text-purple-400' : 'text-zinc-500 group-hover:text-purple-400'} transition-colors`} />
                    <span className='text-[13px] font-bold tracking-wide'>{item.label}</span>
                  </div>
                  
                  {isActive && (
                    <motion.div 
                      layoutId="activeGlow"
                      className='absolute inset-0 bg-gradient-to-r from-purple-600/10 to-transparent border-l-2 border-purple-500 rounded-2xl -z-0'
                    />
                  )}
                  <ChevronRight size={14} className={`transition-all ${isActive ? 'text-purple-400 opacity-100' : 'text-zinc-600 opacity-0 group-hover:opacity-100'}`} />
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Corrected Footer Section */}
        <div className='p-10 space-y-4'>
           <div onClick={() => openUserProfile()} className='cursor-pointer flex items-center gap-3'>
             <img src={user?.imageUrl} alt="" className='w-8 h-8 rounded-full' />
             <div>
               <h1 className='text-sm text-white font-medium'>{user?.fullName}</h1>
               {/* Fixed Protect component logic if needed, but keeping your original structure */}
               <Protect permission="org:admin:full">
                 <span className='text-[10px] text-purple-400'>Premium</span>
               </Protect>
             </div>
           </div>
           {/* Added cursor-pointer and onClick handler */}
           <LogOut 
            className='text-zinc-500 hover:text-red-400 cursor-pointer transition-colors' 
            onClick={() => signOut()} 
           />
        </div>
      </aside>
    </>
  )
}

export default Sidebar