import React, { useState } from 'react'
import {
  Image as ImageIcon,
  Download,
  Share2
} from 'lucide-react'

import axios from "axios"
import toast from "react-hot-toast"
import { useAuth } from "@clerk/clerk-react"

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const GenerateImages = () => {

  const { getToken } = useAuth()

  const ImageStyle = [
    "Realistic",
    "Ghibli style",
    "Anime style",
    "Cartoon style",
    "Fantasy style",
    "3D style",
    "Portrait style"
  ]

  const [prompt, setPrompt] = useState('')
  const [selectedStyle, setSelectedStyle] = useState(ImageStyle[0])
  const [publish, setPublish] = useState(false)
  const [loading, setLoading] = useState(false)
  const [generatedImage, setGeneratedImage] = useState(null)

  const handleGenerate = async (e) => {
    e.preventDefault()

    if (!prompt.trim()) {
      toast.error("Please enter prompt")
      return
    }

    try {
      setLoading(true)

      const token = await getToken()

      const { data } = await axios.post(
        "/api/ai/generate-image",
        {
          prompt: `${prompt} in ${selectedStyle} style`,
          publish
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (data.success) {
        setGeneratedImage(data.image)
        toast.success("Image generated successfully")
      } else {
        toast.error(data.message || "Failed to generate image")
      }

    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || "Server error")
    } finally {
      setLoading(false)
    }
  }

  const handleShare = async () => {
    try {

      if (navigator.share) {
        await navigator.share({
          title: "AI Generated Image",
          text: "Check out this AI generated image",
          url: generatedImage
        })
      } else {
        navigator.clipboard.writeText(generatedImage)
        toast.success("Image link copied")
      }

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className='max-w-7xl mx-auto flex flex-col lg:flex-row gap-8'>

      {/* LEFT */}
      <form
        onSubmit={handleGenerate}
        className='w-full lg:w-96 bg-zinc-950 border border-white/5 rounded-[2rem] p-8 h-fit'
      >

        <div className='flex items-center gap-3 mb-8'>
          <div className='p-2.5 bg-purple-500/10 rounded-xl text-purple-400'>
            <ImageIcon size={20} />
          </div>

          <h1 className='text-lg font-bold text-white'>
            Ai Image Generator
          </h1>
        </div>

        <div className='space-y-6'>

          {/* Prompt */}
          <textarea
            rows="4"
            placeholder='A futuristic city with neon lights...'
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className='w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white resize-none'
            required
          />

          {/* Styles */}
          <div className='grid grid-cols-2 gap-2'>

            {ImageStyle.map((style) => (

              <button
                key={style}
                type="button"
                onClick={() => setSelectedStyle(style)}
                className={`px-3 py-2.5 rounded-xl text-[10px] font-bold border transition-all ${
                  selectedStyle === style
                    ? 'bg-purple-600/10 border-purple-500/40 text-purple-400'
                    : 'bg-white/5 border-white/5 text-zinc-500'
                }`}
              >
                {style}
              </button>

            ))}

          </div>

          {/* Publish */}
          <div className='flex items-center justify-between px-2 py-4 border-y border-white/5'>

            <span className='text-xs text-white'>
              Public Gallery
            </span>

            <button
              type="button"
              onClick={() => setPublish(!publish)}
              className={`w-10 h-5 rounded-full relative transition-all ${
                publish ? 'bg-purple-600' : 'bg-zinc-800'
              }`}
            >

              <div
                className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${
                  publish ? 'left-6' : 'left-1'
                }`}
              ></div>

            </button>

          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className='w-full bg-purple-600 hover:bg-purple-500 text-white font-black py-5 rounded-2xl transition-all'
          >
            {loading ? 'Generate......' : 'Generate Image'}
          </button>

        </div>

      </form>

      {/* RIGHT */}
      <div className='flex-1 bg-zinc-950 border border-white/5 rounded-[2rem] flex flex-col min-h-[600px] overflow-hidden'>

        {/* Header */}
        <div className='p-6 border-b border-white/5 flex items-center justify-between'>

          <h2 className='font-bold text-white'>
            HD IMAGE GENERATE
          </h2>

          {generatedImage && (
            <div className='flex items-center gap-2'>

              {/* Download */}
              <a
                href={generatedImage}
                download="ai-image.png"
                target="_blank"
                rel="noopener noreferrer"
                className='p-2 bg-white/5 rounded-lg text-zinc-400 hover:text-white transition-all'
              >
                <Download size={16} />
              </a>

              {/* Share */}
              <button
                onClick={handleShare}
                className='p-2 bg-white/5 rounded-lg text-zinc-400 hover:text-white transition-all'
              >
                <Share2 size={16} />
              </button>

            </div>
          )}

        </div>

        {/* Body */}
        <div className='p-8 flex-1 flex items-center justify-center bg-[#050505]'>

          {!generatedImage && !loading ? (

            <div className='flex flex-col items-center text-center opacity-20'>

              <div className='w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/5'>
                <ImageIcon size={40} />
              </div>

              <p className='text-xs uppercase tracking-[0.3em] font-black'>
                Awaiting Prompt Input
              </p>

            </div>

          ) : loading ? (

            <div className='flex flex-col items-center gap-4'>

              <div className='w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin'></div>

              <p className='text-[10px] uppercase tracking-widest text-purple-400 font-black animate-pulse'>
                Synthesizing Pixels...
              </p>

            </div>

          ) : (

            <img
              src={generatedImage}
              alt="AI Generated"
              className='max-w-full max-h-full rounded-2xl border border-white/10 shadow-2xl'
            />

          )}

        </div>

      </div>

    </div>
  )
}

export default GenerateImages