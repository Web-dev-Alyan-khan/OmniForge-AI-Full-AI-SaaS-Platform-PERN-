import React, { useState } from 'react'
import { ChevronDown, ChevronUp, Image as ImageIcon, FileText, Zap } from 'lucide-react'

const CreationItems = ({ item }) => {
  const [expanded, setExpanded] = useState(false)

  // Yahan hum check kar rahe hain ke agar prompt available hai toh wo dikhaye, 
  // warna hum type ke hisaab se default name denge.
  const displayTitle = item.promt || `${item.type.charAt(0).toUpperCase() + item.type.slice(1)} Generation`;

  return (
    <div className={`
      group border border-white/[0.05] rounded-[1.5rem] overflow-hidden transition-all duration-500
      ${expanded ? 'bg-white/[0.04] border-purple-500/30' : 'bg-white/[0.02] hover:bg-white/[0.04]'}
    `}>
      <div 
        className='p-6 flex items-center justify-between cursor-pointer'
        onClick={() => setExpanded(!expanded)}
      >
        <div className='flex items-center gap-5'>
          {/* Icon based on type */}
          <div className='p-3 bg-zinc-900 rounded-2xl border border-white/5 text-purple-400 group-hover:text-purple-300 transition-colors'>
            {item.type === 'image' ? <ImageIcon size={20} /> : <FileText size={20} />}
          </div>
          
          <div className='min-w-0'>
            {/* Dynamic Heading - Ab yahan origin name (prompt) show hoga */}
            <h1 className='text-sm font-bold text-zinc-200 truncate max-w-[200px] md:max-w-md group-hover:text-white transition-colors'>
              {displayTitle}
            </h1>
            <p className='text-[10px] text-zinc-500 uppercase tracking-widest font-medium mt-1'>
              {new Date(item.createdAt).toLocaleDateString()} • {item.type}
            </p>
          </div>
        </div>

        <div className='flex items-center gap-4'>
          <span className='hidden sm:block px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-lg text-[10px] font-bold text-purple-400 uppercase tracking-tighter'>
            {item.type}
          </span>
          <div className='text-zinc-600 group-hover:text-zinc-400 transition-colors'>
            {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </div>
        </div>
      </div>

      {/* Expanded Content Area */}
      {expanded && (
        <div className='px-6 pb-6 animate-in fade-in slide-in-from-top-2 duration-300'>
          <div className='border-t border-white/[0.05] pt-6'>
            {item.type === 'image' ? (
              <div className='relative group/img overflow-hidden rounded-2xl border border-white/10 bg-zinc-900'>
                <img 
                  src={item.content} 
                  alt={item.promt} 
                  className='w-full max-h-[500px] object-contain transition-transform duration-700 group-hover/img:scale-105' 
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6 opacity-0 group-hover/img:opacity-100 transition-opacity'>
                  <button className='flex items-center gap-2 px-5 py-2.5 bg-white text-black rounded-xl text-xs font-black uppercase tracking-wider hover:bg-purple-500 hover:text-white transition-all'>
                    <Zap size={14} className='fill-current' /> Download Asset
                  </button>
                </div>
              </div>
            ) : (
              <div className='p-6 bg-zinc-950/50 rounded-2xl border border-white/5'>
                <p className='text-zinc-400 text-sm leading-relaxed font-medium'>{item.content}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default CreationItems