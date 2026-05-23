import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Gem, Sparkles, Clock, ChevronRight, Loader2 } from 'lucide-react'
import { Protect } from '@clerk/clerk-react'
import CreationItems from '../components/CreationItems'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const Dashboard = () => {

  const [creations, setCreations] = useState([])
  const [loading, setLoading] = useState(true)

  // =========================
  // FETCH DASHBOARD DATA
  // =========================
  const getDashboardData = async () => {
    try {

      setLoading(true)

      const { data } = await axios.get("/api/user/user-creations")

      if (data.success) {
        setCreations(data.creations)
      }

    } catch (error) {
      console.log("Dashboard Error:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getDashboardData()
  }, [])

  return (
    <div className='max-w-7xl mx-auto space-y-10'>

      {/* HEADER */}
      <div className='flex flex-col gap-2'>
        <h1 className='text-3xl font-black tracking-tight text-white'>
          System Overview
        </h1>
        <p className='text-zinc-500 text-sm'>
          Monitoring your AI generations and activity logs.
        </p>
      </div>

      {/* STATS */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>

        {/* TOTAL CREATIONS */}
        <div className='p-8 rounded-[2rem] bg-gradient-to-br from-white/[0.03] to-transparent border border-white/[0.05] hover:border-purple-500/20 transition-all'>

          <div className='flex justify-between items-start'>

            <div>
              <p className='text-zinc-500 text-xs font-bold uppercase tracking-[0.2em] mb-2'>
                Total Creations
              </p>

              <h2 className='text-5xl font-black text-white group-hover:text-purple-400'>
                {creations.length}
              </h2>
            </div>

            <div className='p-4 bg-purple-500/10 rounded-2xl text-purple-400'>
              <Sparkles size={24} />
            </div>

          </div>

          <div className='mt-6 text-[10px] text-zinc-600 font-bold uppercase tracking-widest flex items-center gap-2'>

            <span className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></span>

            Live Sync Active

          </div>

        </div>

        {/* PLAN CARD */}
        <div className='p-8 rounded-[2rem] bg-gradient-to-br from-white/[0.03] to-transparent border border-white/[0.05]'>

          <div className='flex justify-between items-start'>

            <div>
              <p className='text-zinc-500 text-xs font-bold uppercase tracking-[0.2em] mb-2'>
                Active Plan
              </p>

              <h2 className='text-3xl font-black text-white'>
                <Protect fallback={<span className='text-zinc-400'>Free Tier</span>}>
                  Premium
                </Protect>
              </h2>
            </div>

            <div className='p-4 bg-blue-500/10 rounded-2xl text-blue-400'>
              <Gem size={24} />
            </div>

          </div>

          <button className='mt-6 text-[10px] text-zinc-400 hover:text-white font-bold uppercase tracking-widest flex items-center gap-1'>
            Manage Subscription <ChevronRight size={12} />
          </button>

        </div>

      </div>

      {/* RECENT CREATIONS */}
      <div>

        <div className='flex items-center gap-3 mb-6'>
          <Clock size={20} className='text-purple-500' />
          <h3 className='text-xl font-bold text-white'>
            Recent Neural Output
          </h3>
        </div>

        {/* LOADING STATE */}
        {loading ? (
          <div className='flex justify-center items-center h-40'>
            <Loader2 className='animate-spin text-purple-500' size={32} />
          </div>
        ) : creations.length === 0 ? (
          <p className='text-zinc-500 text-sm'>
            No creations found yet.
          </p>
        ) : (

          <div className='grid grid-cols-1 gap-4'>

            {creations.map((item) => (
              <CreationItems
                key={item.id || item._id}
                item={item}
              />
            ))}

          </div>

        )}

      </div>

    </div>
  )
}

export default Dashboard