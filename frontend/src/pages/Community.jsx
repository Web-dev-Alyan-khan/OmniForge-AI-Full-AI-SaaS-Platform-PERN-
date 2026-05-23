import React, { useEffect, useState } from 'react'
import axios from "axios"
import {
  Heart,
  Share2,
  Eye,
  Sparkles,
  Download,
  Loader2
} from 'lucide-react'

import toast from "react-hot-toast"
import { useAuth, useUser } from "@clerk/clerk-react"

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const Community = () => {

  const { getToken } = useAuth()
  const { user } = useUser()

  const [creations, setCreations] = useState([])
  const [loading, setLoading] = useState(true)

  // =========================
  // FETCH CREATIONS
  // =========================
  const fetchCreations = async () => {
    try {
      setLoading(true)

      const { data } = await axios.get("/api/user/published-creations")

      if (data.success) {
        setCreations(data.creations)
      }

    } catch (error) {
      console.log(error)
      toast.error("Failed to load creations")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCreations()
  }, [])

  // =========================
  // LIKE TOGGLE (FIXED)
  // =========================
  const imageLikeToggle = async (creationId) => {

    try {

      const token = await getToken()
      const userId = user?.id

      // OPTIMISTIC UPDATE
      setCreations((prev) =>
        prev.map((item) => {

          if (item._id !== creationId) return item

          const likes = item.likes || []
          const isLiked = likes.includes(userId)

          return {
            ...item,
            likes: isLiked
              ? likes.filter((id) => id !== userId)
              : [...likes, userId]
          }
        })
      )

      // API CALL
     const { data } = await axios.post(
  "/api/user/toggle-like",
  { id: creationId },
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
)

console.log("LIKE API RESPONSE:", data)

      if (!data.success) {
        toast.error(data.message)
        fetchCreations()
      }

    } catch (error) {
      console.log(error)
      toast.error("Like update failed")
      fetchCreations()
    }
  }

  // =========================
  // DOWNLOAD IMAGE
  // =========================
  const downloadImage = async (imageUrl, prompt) => {

    try {

      const response = await fetch(imageUrl)
      const blob = await response.blob()

      const url = window.URL.createObjectURL(blob)

      const link = document.createElement("a")
      link.href = url
      link.download = `${prompt?.slice(0, 20) || "ai-image"}.png`

      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

    } catch (error) {
      console.log(error)
      toast.error("Download failed")
    }
  }

  // =========================
  // UI
  // =========================
  return (
    <div className='max-w-7xl mx-auto pb-20 animate-in fade-in duration-700'>

      {/* HEADER */}
      <div className='flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6'>

        <div className='space-y-2'>

          <div className='flex items-center gap-2 text-purple-400 mb-2'>
            <Sparkles size={18} />
            <span className='text-[10px] uppercase tracking-[0.3em] font-black'>
              Community Showcase
            </span>
          </div>

          <h1 className='text-4xl font-black text-white tracking-tight'>
            Global Creations
          </h1>

          <p className='text-zinc-500 text-sm max-w-md'>
            Explore AI-generated creations from the community.
          </p>

        </div>

      </div>

      {/* LOADING */}
      {loading ? (
        <div className='h-[400px] flex items-center justify-center'>
          <Loader2 className='animate-spin text-purple-500' size={40} />
        </div>
      ) : creations.length === 0 ? (
        <div className='text-center text-zinc-500'>
          No creations found
        </div>
      ) : (

        // GRID
        <div className='columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6'>

          {creations.map((creation) => {

            const isLiked = creation.likes?.includes(user?.id)

            return (

              <div
                key={creation._id}
                className='break-inside-avoid group bg-zinc-900 rounded-2xl overflow-hidden border border-white/5'
              >

                {/* IMAGE */}
                <div className='relative overflow-hidden'>

                  <img
                    src={creation.content}
                    alt={creation.prompt}
                    className='w-full object-cover group-hover:scale-105 transition'
                  />

                  {/* OVERLAY */}
                  <div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end p-4 gap-3'>

                    {/* LIKE */}
                    <button
                      onClick={() => imageLikeToggle(creation._id)}
                      className='p-2 bg-white/10 rounded-lg'
                    >
                      <Heart
                        size={18}
                        className={isLiked ? "text-rose-500 fill-rose-500" : ""}
                      />
                    </button>

                    {/* SHARE */}
                    <button
                      onClick={() => navigator.share?.({
                        title: "AI Image",
                        text: creation.prompt,
                        url: creation.content
                      })}
                      className='p-2 bg-white/10 rounded-lg'
                    >
                      <Share2 size={18} />
                    </button>

                    {/* DOWNLOAD */}
                    <button
                      onClick={() => downloadImage(creation.content, creation.prompt)}
                      className='p-2 bg-white/10 rounded-lg'
                    >
                      <Download size={18} />
                    </button>

                  </div>
                </div>

                {/* INFO */}
                <div className='p-4'>

                  <p className='text-sm text-zinc-300 line-clamp-2'>
                    {creation.prompt}
                  </p>

                  <div className='flex justify-between mt-3 text-xs text-zinc-500'>

                    <span>
                      {creation.author?.name || "Anonymous"}
                    </span>

                    <div className='flex gap-3'>

                      <span className='flex items-center gap-1'>
                        <Heart size={14} />
                        {creation.likes?.length || 0}
                      </span>

                      <span className='flex items-center gap-1'>
                        <Eye size={14} />
                        {creation.views || 0}
                      </span>

                    </div>

                  </div>

                </div>

              </div>

            )
          })}
        </div>
      )}

    </div>
  )
}

export default Community