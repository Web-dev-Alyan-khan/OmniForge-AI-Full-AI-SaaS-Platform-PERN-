import React, { useState } from 'react'
import { Edit, Sparkles, Wand2, Copy, Check } from 'lucide-react'
import axios from "axios"
import toast from "react-hot-toast"
import { useAuth } from "@clerk/clerk-react"

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const WriteArticle = () => {

  const { getToken } = useAuth()

  const articleLength = [
    { length: 800, text: 'Short (500-800) words' },
    { length: 1200, text: 'Medium (800-1200) words' },
    { length: 1600, text: 'Long (1200+) words' }
  ]

  const [selectedLength, setSelectedLength] = useState(articleLength[0])
  const [topic, setTopic] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const OnSubmitHandler = async (e) => {
    e.preventDefault()

    if (!topic.trim()) {
      toast.error("Please enter a topic")
      return
    }

    try {
      setLoading(true)

      const token = await getToken()

      const { data } = await axios.post(
        "/api/ai/generate-article",
        {
          prompt: topic,
          length: selectedLength.length
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (data.success) {
        setResult(data.content)
        toast.success("Article generated successfully")
      } else {
        toast.error(data.message || "Failed to generate article")
      }

    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || "Server error")
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(result)
    setCopied(true)
    toast.success("Copied to clipboard!")
    setTimeout(() => setCopied(false), 2000)
  }

  // ChatGPT style formatting
  const formattedResult = result
    ?.replace(/^# (.*$)/gim, '<h1 class="text-4xl font-bold mb-6 text-white">$1</h1>')
    ?.replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mb-4 mt-8 text-purple-400">$1</h2>')
    ?.replace(/^### (.*$)/gim, '<h3 class="text-xl font-semibold mb-3 mt-6 text-purple-300">$1</h3>')
    ?.replace(/\*\*(.*?)\*\*/gim, '<strong class="text-white">$1</strong>')
    ?.replace(/\n/g, '<br />')

  return (
    <div className='max-w-7xl mx-auto flex flex-col lg:flex-row gap-8'>

      {/* Configuration Column */}
      <form
        onSubmit={OnSubmitHandler}
        className='w-full lg:w-96 bg-zinc-950 border border-white/5 rounded-[2rem] p-8 h-fit'
      >

        <div className='flex items-center gap-3 mb-8'>
          <Sparkles className='text-purple-500' size={20} />
          <h1 className='text-lg font-bold text-white'>
            Article Configuration
          </h1>
        </div>

        <div className='space-y-6'>

          {/* Topic Input */}
          <div>
            <p className='text-[10px] uppercase tracking-widest text-zinc-500 mb-3 font-bold'>
              Article Topic
            </p>

            <input
              type="text"
              placeholder='The Future of AI...'
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className='w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50'
              required
            />
          </div>

          {/* Length Select */}
          <div>
            <p className='text-[10px] uppercase tracking-widest text-zinc-500 mb-3 font-bold'>
              Article Length
            </p>

            <div className='flex flex-col gap-2'>
              {articleLength.map((item, index) => (
                <span
                  key={index}
                  onClick={() => setSelectedLength(item)}
                  className={`cursor-pointer px-4 py-3 rounded-xl border text-xs transition-all ${
                    selectedLength.length === item.length
                      ? 'bg-purple-600/10 border-purple-500 text-purple-400'
                      : 'bg-white/5 border-white/5 text-zinc-400 hover:bg-white/10'
                  }`}
                >
                  {item.text}
                </span>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className='w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-widest'
          >
            {loading ? (
              "Processing..."
            ) : (
              <>
                <Wand2 size={14} />
                Generate Article
              </>
            )}
          </button>

        </div>
      </form>

      {/* Output Column */}
      <div className='flex-1 bg-zinc-950 border border-white/5 rounded-[2rem] flex flex-col min-h-[500px]'>

        <div className='p-6 border-b border-white/5 flex justify-between items-center'>

          <div className='flex items-center gap-3'>
            <Edit size={18} className='text-zinc-500' />
            <h2 className='font-bold text-white'>
              Generated Article
            </h2>
          </div>

          {result && (
            <button
              onClick={handleCopy}
              className='text-zinc-400 hover:text-white transition-colors'
            >
              {copied ? (
                <Check size={18} className='text-green-500' />
              ) : (
                <Copy size={18} />
              )}
            </button>
          )}

        </div>

        <div className='p-10 flex-1 relative overflow-y-auto'>

          {!result && !loading ? (

            <div className='h-full flex flex-col items-center justify-center text-center opacity-30'>
              <Edit size={40} className='mb-4' />

              <p className='text-sm max-w-xs uppercase tracking-widest'>
                Enter a topic and click "Generate" to start
              </p>
            </div>

          ) : loading ? (

            <div className='animate-pulse space-y-4'>
              <div className='h-4 bg-white/5 rounded w-3/4'></div>
              <div className='h-4 bg-white/5 rounded w-full'></div>
              <div className='h-4 bg-white/5 rounded w-5/6'></div>
            </div>

          ) : (

            <div
              className='text-zinc-300 leading-relaxed text-[15px]'
              dangerouslySetInnerHTML={{ __html: formattedResult }}
            />

          )}

        </div>
      </div>

    </div>
  )
}

export default WriteArticle