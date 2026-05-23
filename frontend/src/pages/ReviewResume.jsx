import React, { useState } from 'react'
import {
  FileText,
  Upload,
  ShieldCheck,
  Search,
  Download,
  RefreshCw,
  CheckCircle2,
  Copy,
  Check
} from 'lucide-react'

import axios from "axios"
import toast from "react-hot-toast"
import { useAuth } from "@clerk/clerk-react"

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const ReviewResume = () => {

  const { getToken } = useAuth()

  const [file, setFile] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [review, setReview] = useState("")
  const [copied, setCopied] = useState(false)

  const handleUpload = (e) => {

    const uploadedFile = e.target.files[0]

    if (uploadedFile) {

      if (uploadedFile.size > 5 * 1024 * 1024) {
        toast.error("File size must be under 5MB")
        return
      }

      setFile(uploadedFile)
      setReview("")
    }
  }

  const handleAnalysis = async () => {

    if (!file) {
      toast.error("Please upload resume")
      return
    }

    try {

      setAnalyzing(true)

      const token = await getToken()

      const formData = new FormData()

      formData.append("resume", file)

      const { data } = await axios.post(
        "/api/ai/resume-review",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
          }
        }
      )

      if (data.success) {

        setReview(data.review)

        toast.success("Resume analyzed successfully")

      } else {

        toast.error(data.message || "Failed to analyze resume")
      }

    } catch (error) {

      console.log(error)

      toast.error(
        error.response?.data?.message || "Server error"
      )

    } finally {

      setAnalyzing(false)
    }
  }

  const handleCopy = () => {

    navigator.clipboard.writeText(review)

    setCopied(true)

    toast.success("Copied to clipboard")

    setTimeout(() => {
      setCopied(false)
    }, 2000)
  }

  const downloadReview = () => {

    const element = document.createElement("a")

    const fileBlob = new Blob([review], {
      type: "text/plain"
    })

    element.href = URL.createObjectURL(fileBlob)

    element.download = "resume-review.txt"

    document.body.appendChild(element)

    element.click()

    document.body.removeChild(element)
  }

  // PROFESSIONAL TEXT FORMATTER
  const formatReview = (text) => {

    if (!text) return null

    const lines = text.split("\n")

    return lines.map((line, index) => {

      const trimmed = line.trim()

      // MAIN HEADINGS
      if (
        trimmed.includes("Strengths") ||
        trimmed.includes("Weaknesses") ||
        trimmed.includes("Improvements") ||
        trimmed.includes("ATS") ||
        trimmed.includes("Summary") ||
        trimmed.includes("Final Verdict")
      ) {
        return (
          <h2
            key={index}
            className='text-xl font-black text-white mt-8 mb-4 border-b border-white/10 pb-3'
          >
            {trimmed}
          </h2>
        )
      }

      // BULLET POINTS
      if (
        trimmed.startsWith("-") ||
        trimmed.startsWith("•")
      ) {
        return (
          <div
            key={index}
            className='flex items-start gap-3 mb-3'
          >
            <div className='w-2 h-2 rounded-full bg-purple-500 mt-2'></div>

            <p className='text-zinc-300 leading-7 text-[15px]'>
              {trimmed.replace(/^[-•]\s*/, "")}
            </p>
          </div>
        )
      }

      // NUMBERED POINTS
      if (/^\d+\./.test(trimmed)) {
        return (
          <p
            key={index}
            className='text-purple-300 font-semibold mt-5 mb-3 text-[15px]'
          >
            {trimmed}
          </p>
        )
      }

      // NORMAL TEXT
      return trimmed ? (
        <p
          key={index}
          className='text-zinc-300 leading-8 mb-4 text-[15px]'
        >
          {trimmed}
        </p>
      ) : (
        <div key={index} className='h-3'></div>
      )
    })
  }

  return (

    <div className='max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 animate-in fade-in duration-500'>

      {/* LEFT PANEL */}
      <div className='w-full lg:w-96 bg-zinc-950 border border-white/5 rounded-[2.5rem] p-10 h-fit'>

        <div className='flex items-center gap-4 mb-10'>

          <div className='p-3 bg-purple-500/10 rounded-2xl border border-purple-500/20 text-purple-400'>
            <Search size={22} />
          </div>

          <h1 className='text-2xl font-black tracking-tight text-white'>
            Resume Review
          </h1>

        </div>

        <div className='space-y-8'>

          {/* FILE UPLOAD */}
          <div className='space-y-4'>

            <label className='text-[10px] uppercase tracking-[0.25em] text-zinc-500 font-black ml-1'>
              Upload Resume
            </label>

            <div className='relative group cursor-pointer'>

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleUpload}
                className='absolute inset-0 opacity-0 cursor-pointer z-10'
              />

              <div className='border-2 border-dashed border-white/5 bg-white/[0.01] rounded-3xl p-8 flex flex-col items-center justify-center text-center group-hover:border-purple-500/30 group-hover:bg-purple-500/[0.02] transition-all'>

                <div className='p-4 bg-zinc-900 rounded-2xl mb-4 text-zinc-500 group-hover:text-purple-400 transition-colors'>
                  <Upload size={24} />
                </div>

                <p className='text-sm font-bold text-zinc-300'>
                  {file ? file.name : 'Select Document'}
                </p>

                <p className='text-[10px] text-zinc-600 mt-2 uppercase tracking-widest'>
                  PDF or DOCX (Max 5MB)
                </p>

              </div>
            </div>
          </div>

          {/* CHECKLIST */}
          <div className='space-y-4 p-6 rounded-2xl bg-white/[0.01] border border-white/[0.03]'>

            <p className='text-[10px] uppercase tracking-[0.25em] text-zinc-500 font-black mb-2'>
              Scan Parameters
            </p>

            {[
              'ATS Optimization',
              'Keyword Match',
              'Formatting Check',
              'Professional Tone'
            ].map((item) => (

              <div
                key={item}
                className='flex items-center gap-3'
              >
                <CheckCircle2
                  size={14}
                  className='text-purple-500/50'
                />

                <span className='text-xs text-zinc-400 font-medium'>
                  {item}
                </span>

              </div>

            ))}

          </div>

          {/* BUTTON */}
          <button
            onClick={handleAnalysis}
            disabled={!file || analyzing}
            className='w-full bg-purple-600 hover:bg-purple-500 disabled:bg-zinc-900 disabled:text-zinc-600 text-white font-black py-5 rounded-2xl transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-[0.25em] active:scale-[0.98]'
          >

            {analyzing ? (
              <>
                <RefreshCw
                  size={16}
                  className='animate-spin'
                />
                Analyzing...
              </>
            ) : (
              <>
                <Search size={16} />
                Analyze Resume
              </>
            )}

          </button>

        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className='flex-1 bg-zinc-950 border border-white/5 rounded-[2.5rem] flex flex-col h-[500px] lg:h-[650px] overflow-hidden'>

        {/* TOP BAR */}
        <div className='p-7 border-b border-white/5 flex items-center justify-between bg-white/[0.01]'>

          <div className='flex items-center gap-3.5'>

            <ShieldCheck
              size={18}
              className='text-zinc-500'
            />

            <h2 className='font-bold text-white tracking-tight'>
              Resume Analysis
            </h2>

          </div>

          {review && (

            <div className='flex items-center gap-3'>

              {/* COPY */}
              <button
                onClick={handleCopy}
                className='text-zinc-400 hover:text-white transition-all'
              >

                {copied ? (
                  <Check
                    size={18}
                    className='text-green-500'
                  />
                ) : (
                  <Copy size={18} />
                )}

              </button>

              {/* DOWNLOAD */}
              <button
                onClick={downloadReview}
                className='text-zinc-400 hover:text-white transition-all'
              >
                <Download size={18} />
              </button>

            </div>

          )}

        </div>

        {/* CONTENT */}
        <div className='flex-1 bg-[#050505] relative overflow-y-auto p-8'>

          {!file ? (

            <div className='h-full flex flex-col items-center justify-center text-center opacity-30'>

              <div className='w-28 h-28 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/5'>

                <FileText
                  size={48}
                  className='text-zinc-600'
                />

              </div>

              <p className='text-xs uppercase tracking-[0.35em] font-black text-zinc-500'>
                Awaiting Document Input
              </p>

            </div>

          ) : analyzing ? (

            <div className='h-full flex flex-col items-center justify-center'>

              <RefreshCw
                size={40}
                className='text-purple-500 animate-spin mb-5'
              />

              <p className='text-purple-400 text-xs uppercase tracking-[0.3em] font-black animate-pulse'>
                ChatGPT is reviewing your resume...
              </p>

            </div>

          ) : review ? (

            <div className='max-w-4xl mx-auto animate-in fade-in duration-500'>

              <div className='bg-zinc-900 border border-white/10 rounded-3xl p-8 shadow-2xl'>

                {/* HEADER */}
                <div className='flex items-center gap-4 mb-8 border-b border-white/10 pb-6'>

                  <div className='w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center text-white font-black text-lg shadow-lg'>
                    AI
                  </div>

                  <div>

                    <h3 className='text-white font-black text-lg'>
                      Professional Resume Review
                    </h3>

                    <p className='text-zinc-500 text-sm'>
                      ATS + Hiring Optimization Analysis
                    </p>

                  </div>

                </div>

                {/* FORMATTED RESPONSE */}
                <div className='space-y-1'>
                  {formatReview(review)}
                </div>

              </div>

            </div>

          ) : (

            <div className='h-full flex flex-col items-center justify-center text-center opacity-30'>

              <div className='w-28 h-28 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/5'>

                <FileText
                  size={48}
                  className='text-zinc-600'
                />

              </div>

              <p className='text-xs uppercase tracking-[0.35em] font-black text-zinc-500'>
                Ready For Analysis
              </p>

            </div>

          )}

          {/* GLOW */}
          <div className='absolute -bottom-24 -left-24 w-96 h-96 bg-purple-600/[0.02] blur-[120px] rounded-full pointer-events-none'></div>

        </div>
      </div>
    </div>
  )
}

export default ReviewResume