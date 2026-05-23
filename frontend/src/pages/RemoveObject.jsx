import React, { useState } from 'react'
import {
  BoxSelect,
  Upload,
  Image as ImageIcon,
  Download,
  RefreshCw,
  Eraser,
  AlignLeft
} from 'lucide-react'

import axios from "axios"
import toast from "react-hot-toast"
import { useAuth } from "@clerk/clerk-react"

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const RemoveObject = () => {

  const { getToken } = useAuth()

  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [processing, setProcessing] = useState(false)
  const [description, setDescription] = useState('')

  const handleUpload = (e) => {
    const file = e.target.files[0]

    if (file) {
      setImage(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  const handleProcess = async () => {

    if (!image) {
      toast.error("Please upload image")
      return
    }

    if (!description.trim()) {
      toast.error("Please enter object description")
      return
    }

    try {

      setProcessing(true)

      const token = await getToken()

      const formData = new FormData()

      formData.append("image", image)
      formData.append("object", description)

      const { data } = await axios.post(
        "/api/ai/remove-object",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
          }
        }
      )

      if (data.success) {
        setPreview(data.image)
        toast.success("Object removed successfully")
      } else {
        toast.error(data.message || "Failed")
      }

    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || "Server Error")
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className='max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 animate-in fade-in duration-500'>

      {/* LEFT PANEL */}
      <div className='w-full lg:w-96 bg-zinc-950 border border-white/5 rounded-[2.5rem] p-10 h-fit'>

        <div className='flex items-center gap-4 mb-10'>

          <div className='p-3 bg-purple-500/10 rounded-2xl border border-purple-500/20 text-purple-400'>
            <BoxSelect size={22} />
          </div>

          <h1 className='text-2xl font-black tracking-tight text-white'>
            Object Remover
          </h1>

        </div>

        <div className='space-y-8'>

          {/* Upload */}
          <div className='space-y-4'>

            <label className='text-[10px] uppercase tracking-[0.25em] text-zinc-500 font-black ml-1'>
              Target Image
            </label>

            <div className='relative group cursor-pointer'>

              <input
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className='absolute inset-0 opacity-0 cursor-pointer z-10'
              />

              <div className='border-2 border-dashed border-white/5 bg-white/[0.01] rounded-3xl p-8 flex flex-col items-center justify-center text-center group-hover:border-purple-500/30 group-hover:bg-purple-500/[0.02] transition-all'>

                <div className='p-4 bg-zinc-900 rounded-2xl mb-4 text-zinc-500 group-hover:text-purple-400 transition-colors'>
                  <Upload size={24} />
                </div>

                <p className='text-sm font-bold text-zinc-300'>
                  Upload Content
                </p>

              </div>

            </div>

          </div>

          {/* Description */}
          <div className='space-y-4'>

            <div className='flex items-center gap-2 ml-1'>

              <AlignLeft size={14} className='text-purple-400' />

              <label className='text-[10px] uppercase tracking-[0.25em] text-zinc-500 font-black'>
                Object to Remove
              </label>

            </div>

            <textarea
              rows="3"
              placeholder='e.g., Remove the bottle on table'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className='w-full bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4 text-sm text-white placeholder:text-zinc-700 focus:outline-none focus:border-purple-500/50 transition-all resize-none'
            />

          </div>

          {/* Button */}
          <button
            onClick={handleProcess}
            disabled={!image || processing}
            className='w-full bg-purple-600 hover:bg-purple-500 disabled:bg-zinc-900 disabled:text-zinc-600 text-white font-black py-5 rounded-2xl transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-[0.25em] active:scale-[0.98] shadow-[0_10px_30px_rgba(168,85,247,0.15)]'
          >

            {processing ? (
              <RefreshCw size={16} className='animate-spin' />
            ) : (
              <>
                <Eraser size={16} />
                Clean Object
              </>
            )}

          </button>

        </div>

      </div>

      {/* RIGHT PANEL */}
      <div className='flex-1 bg-zinc-950 border border-white/5 rounded-[2.5rem] flex flex-col h-[500px] lg:h-[650px] overflow-hidden'>

        {/* Header */}
        <div className='p-7 border-b border-white/5 flex items-center justify-between bg-white/[0.01]'>

          <div className='flex items-center gap-3.5'>

            <ImageIcon size={18} className='text-zinc-500' />

            <h2 className='font-bold text-white tracking-tight'>
              Neural Clean-up
            </h2>

          </div>

          {preview && (
            <button
              onClick={() => {
                setImage(null)
                setPreview(null)
                setDescription("")
              }}
              className='text-[10px] uppercase font-black tracking-widest text-zinc-500 hover:text-white transition-colors'
            >
              Clear Canvas
            </button>
          )}

        </div>

        {/* Body */}
        <div className='flex-1 flex items-center justify-center bg-[#050505] relative overflow-hidden p-6'>

          {!preview ? (

            <div className='relative flex flex-col items-center text-center opacity-30'>

              <div className='w-28 h-28 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/5'>

                <ImageIcon size={48} className='text-zinc-600' />

              </div>

              <p className='text-xs uppercase tracking-[0.35em] font-black text-zinc-500'>
                Awaiting Protocol
              </p>

            </div>

          ) : (

            <div className='relative z-10 group max-w-sm w-full animate-in zoom-in-95 duration-500'>

              <div className='relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-zinc-900'>

                <img
                  src={preview}
                  alt="Target"
                  className='w-full h-auto object-contain max-h-[350px]'
                />

                {/* Loading Overlay */}
                {processing && (
                  <div className='absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-20'>

                    <div className='flex flex-col items-center gap-3'>

                      <RefreshCw
                        size={32}
                        className='text-purple-500 animate-spin'
                      />

                      <p className='text-[10px] text-purple-400 font-bold uppercase tracking-widest animate-pulse'>
                        Erasing...
                      </p>

                    </div>

                  </div>
                )}

              </div>

              {/* Download */}
              {!processing && (
                <div className='mt-6 flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity'>

                  <a
                    href={preview}
                    download="clean-image.png"
                    target='_blank'
                    rel='noreferrer'
                    className='flex items-center gap-2 px-5 py-2.5 bg-white text-black rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-purple-500 hover:text-white transition-all'
                  >

                    <Download size={14} />

                    Save Result

                  </a>

                </div>
              )}

            </div>

          )}

          {/* Glow */}
          <div className='absolute -top-24 -left-24 w-96 h-96 bg-purple-600/[0.02] blur-[120px] rounded-full pointer-events-none'></div>

        </div>

      </div>

    </div>
  )
}

export default RemoveObject