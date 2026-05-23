import React, { useState } from 'react'
import { Hash, Sparkles, Wand2, Copy, Check, LayoutGrid } from 'lucide-react'
import axios from "axios"
import toast from "react-hot-toast"
import { useAuth } from "@clerk/clerk-react"

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const BlogTitles = () => {
  const blogCategories = ["General", "Technology", "Business", "Health", "Lifestyle", "Education", "Travel", "Food"]

  const { getToken } = useAuth()

  const [input, setInput] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(blogCategories[0])
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [copiedIndex, setCopiedIndex] = useState(null)

  const handleGenerate = async (e) => {
    e.preventDefault()

    if (!input.trim()) {
      toast.error("Please enter a keyword")
      return
    }

    try {
      setLoading(true)

      const token = await getToken()

      const { data } = await axios.post(
        "/api/ai/generate-blog-title",
        {
          prompt: `${input} in ${selectedCategory}`
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (data.success) {
        // backend content ko array me convert kar rahe hain
        const titles = data.content
          .split("\n")
          .filter(t => t.trim() !== "")

        setResults(titles)
        toast.success("Titles generated successfully")
      } else {
        toast.error(data.message || "Failed to generate titles")
      }

    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || "Server error")
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    toast.success("Copied!")
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <div className='max-w-7xl mx-auto flex flex-col lg:flex-row gap-8'>

      {/* Left Column: Input Form */}
      <form onSubmit={handleGenerate} className='w-full lg:w-96 bg-zinc-950 border border-white/5 rounded-[2rem] p-8 h-fit'>
        <div className='flex items-center gap-3 mb-8'>
          <div className='p-2.5 bg-purple-500/10 rounded-xl text-purple-400'>
            <Hash size={20} />
          </div>
          <h1 className='text-lg font-bold text-white'>AI Title GENERATOR</h1>
        </div>

        <div className='space-y-6'>
          <input
            type="text"
            placeholder='Enter your topic...'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className='w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white'
            required
          />

          <div className='grid grid-cols-2 gap-2'>
            {blogCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2.5 rounded-xl text-[11px] font-bold border transition-all ${
                  selectedCategory === cat
                    ? 'bg-purple-600/10 border-purple-500/40 text-purple-400'
                    : 'bg-white/5 border-white/5 text-zinc-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className='w-full bg-purple-600 text-white font-black py-5 rounded-2xl'
          >
            {loading ? 'Generating...' : 'Generate Titles'}
          </button>
        </div>
      </form>

      {/* Output stays SAME UI */}
      <div className='flex-1 bg-zinc-950 border border-white/5 rounded-[2rem] flex flex-col min-h-[500px] overflow-hidden'>
        <div className='p-6 border-b border-white/5 flex items-center gap-3 bg-white/[0.01]'>
          <LayoutGrid size={18} className='text-zinc-500' />
          <h2 className='font-bold text-white'>Suggested Titles</h2>
        </div>

        <div className='p-8 flex-1 space-y-4'>
          {!results.length && !loading ? (
            <div className='h-full flex flex-col items-center justify-center text-center opacity-20 py-20'>
              <Wand2 size={48} className='mb-4' />
              <p className='text-xs uppercase tracking-[0.3em] font-black'>
                Neural engine ready for input
              </p>
            </div>
          ) : loading ? (
            <div className='space-y-4'>
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className='h-16 bg-white/5 rounded-2xl animate-pulse' />
              ))}
            </div>
          ) : (
            results.map((title, index) => (
              <div key={index} className='flex justify-between p-5 bg-white/[0.02] border border-white/5 rounded-2xl'>
                <p className='text-zinc-300 text-sm'>{title}</p>

                <button onClick={() => copyToClipboard(title, index)}>
                  {copiedIndex === index ? <Check /> : <Copy />}
                </button>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  )
}

export default BlogTitles