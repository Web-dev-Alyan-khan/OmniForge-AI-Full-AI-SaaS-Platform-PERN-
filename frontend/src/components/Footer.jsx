import React from 'react'
import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Github', url: 'https://github.com/your-username', icon: 'https://cdn.simpleicons.org/github/white' },
    { name: 'Linkedin', url: 'https://linkedin.com/in/your-profile', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEUCdLP///8AbK+WuNaivtoAb7HJ2ukAaq9MkMGIsdKeu9jb5/Epe7YAcrIAaK6vy+Hy9/u/0uXT4e0AYau4zeJOir6DrNDo8PY9g7pyosphmsYmf7inxt5XjsAidLP3+/wVij8FAAAEJ0lEQVR4nO2ci3KrIBCGEUWSKhgvMZfG+P5veaSxJ8bsGp3RhXOGf5qJNdR+wQV2F4QFDx2KKrKsvDj0MOzxFh6Fllxybl6PHy6fJ4ZH41Kjo/71PJoqPzwptTiGA6icacUckNIs/4WquBNIRopXD6hMOsPUUcnKQLXCIaaOSrQdVM1tc7yK1wE7nZ2qqK6qzicWO1ZRXVXFrNK2IcbSFYvcq6mIhe5BhR5qnjzUXHmoufpHoYTg1F7ENJTipdpdLtfvktQxnYJS8rw/9VHFrSF0Tqeg9C+SUVspMtvDocS9CF7UXqmocKh7HIzUNtIulNLJmKmj2gmrUDJ8ZwqChMYfRKDU8QBBBXuSG4hAyQhkChIKJgyqbGGo4EJhVTCUOiNMAYlDD0N14SCiwiIU2PaMThSWDkNhdt5BUXQKS2uKpKeCocQFg8rt2ZRiGBSJm4r1U8DIZ3RoKLwqBArrE0h6BHTsu8NVReMmYF6CuEJMGY2bhzp5+vbOlNxp/HTc8+RvHWhyp/HxJqBU+fXKlKdETJPRDE/jp6uXXOlirMlgVMljaLja5HahC7A+hu2KSzONJGkj9zkJDvI0+z+adbEgDzVXJFBqYVPZFkoJYaaHRWrygZJzMa9nQaG6qwEa/TGgwVCktLruq6SPa9tTfKsbpmeMVWjW5bKH9PJFv0OgxPX3nwqeRsk40G6TbPe5I0b9qVHGrNewqNhBJfqJOqWbHLxCN4rW4kNtoVBvKbMfDa8GQ2U/0apgNywbYbB202a8DZRuTtBnT31NBtqbQPEazm4NVE3dwS2gNBpfDxRPZOY3gOL7GUyTQcj6UCUYBwHCl0OsD3X/YONPoaPP6lA3IDRDVGFNcHWoj+3uqbZBmuDqUEuUI8kuq1ABMgrahULmCuxCFXADtAt1ODoIhUxgWIa6gUa1GVRbhDumy1LsIiR/apSUlFBxI+SjwQutatzhI4Rq63JgwYoLdDxMIUvfBuoyMhVxxqiukKVvAhW+3RSJ+TOg/7IFVHJ/vx40T24UQc1vCyjo2wtktgBcOrkBVAutRFaIVeVENQWvG5VwdBsTGTo8dOgMLAwOyetDtcggCxtVAWVU14dKUogJK00EFcM+kvqGoaAufX0oZEJXCbB0QgOFBE4oFFB2fajMRShw4LANhaSePJSH8lAeynUo5iKUkzXloTyUh/JQHspDeSgP5aE8lIfyUB7qP4HaML2oohhQMYRS5wIqg61AEmDpbEnK2qwbBaQWFvlYetESAKvyUHPloebKQ82Vh5orV6Gc3OrJyU2xCnBQtClRMGQJoT2p44EFoWP3T4dmR0H6h+WmZB4XZ0QPrM8Wzx8bQububAgpDNNj68w41Uuf4tpESqc/EcvLJqO83/qzl/z7y/BoUAI6mn9y9PF4k9HAbMeau7Md6x9Q0FFyBTsovgAAAABJRU5ErkJggg==' },
    { name: 'X', url: 'https://twitter.com/your-handle', icon: 'https://cdn.simpleicons.org/x/white' },
    { name: 'Mail', url: 'mailto:your-email@example.com', icon: 'https://cdn.simpleicons.org/gmail/white' },
  ];

  return (
    <footer className='relative mt-32 border-t border-white/10 bg-zinc-950 px-6 py-16 overflow-hidden'>
      
      {/* --- CYBERPUNK AURORA EFFECTS --- */}
      {/* Left Purple Glow */}
      <div className='absolute -bottom-24 -left-24 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full -z-10 animate-pulse'></div>
      {/* Right Blue Glow */}
      <div className='absolute -top-24 -right-24 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full -z-10 opacity-50'></div>

      <div className='max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-12 gap-12 mb-16'>
          
          {/* BRANDING SECTION */}
          <div className='md:col-span-5'>
            <div className='flex items-center gap-3 mb-6'>
                <div className='w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.4)]'>
                    <span className='text-white font-black text-xl'>A</span>
                </div>
                <h2 className='text-2xl font-bold tracking-tighter text-white'>
                    AI CONTENT <span className='text-purple-500'>SAAS</span>
                </h2>
            </div>
            <p className='text-zinc-400 text-base leading-relaxed max-w-sm font-light'>
                 Transform your content creation with our suite of premium AI Tools. 
                    Write articles, <span className='text-white font-medium'>generate images</span>, and enhance your workflow.
            </p>
          </div>

          {/* NAVIGATION LINKS */}
          <div className='md:col-span-3'>
            <h3 className='text-white text-xs font-bold uppercase tracking-[0.2em] mb-6 opacity-30'>Navigation</h3>
            <ul className='space-y-4'>
              {['Home', 'AI Tools', 'Pricing Plan', 'Documentation'].map((item) => (
                <li key={item} className='text-zinc-500 hover:text-purple-400 text-sm transition-all cursor-pointer flex items-center group'>
                  <span className='w-0 group-hover:w-4 h-[1px] bg-purple-500 transition-all duration-300 mr-0 group-hover:mr-2'></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* CONNECT SECTION */}
          <div className='md:col-span-4'>
            <h3 className='text-white text-xs font-bold uppercase tracking-[0.2em] mb-6 opacity-30'>Presence</h3>
            <div className='flex flex-wrap gap-4'>
              {socialLinks.map((social) => (
                <a 
                  key={social.name}
                  href={social.url} 
                  className='h-12 w-12 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center group hover:bg-white/[0.08] hover:border-purple-500/50 transition-all duration-500'
                >
                  <img 
                    src={social.icon} 
                    alt={social.name} 
                    className='w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300' 
                  />
                </a>
              ))}
            </div>
            <div className='mt-8 p-4 rounded-2xl bg-gradient-to-r from-purple-500/5 to-transparent border border-white/5'>
                <p className='text-zinc-500 text-xs italic'>Ready for new collaborations in Islamabad software market.</p>
            </div>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT BAR */}
        <div className='pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6'>
          <div className='flex items-center gap-6'>
            <p className='text-zinc-600 text-[10px] tracking-widest uppercase font-semibold'>
              © {currentYear} CREATED BY MUHAMMAD ALYAN
            </p>
          </div>
          
          <div className='flex items-center gap-3 px-4 py-2 bg-white/[0.02] border border-white/5 rounded-full backdrop-blur-md'>
            <div className='w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse'></div>
            <span className='text-zinc-500 text-[10px] uppercase tracking-[0.15em] font-bold'>
                System Status: <span className='text-zinc-300'>Operational</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer