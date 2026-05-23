import React from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from "../assets/assets"
import { ArrowRight } from 'lucide-react'
import { useClerk, UserButton, useUser } from "@clerk/clerk-react"

const Navbar = () => {
    const navigate = useNavigate()
    const { user, isSignedIn } = useUser()
    const { openSignIn } = useClerk()

    return (
        <div className='flex items-center justify-between px-6 py-4'>
            {/* Logo */}
            <img 
                src={assets.logo} 
                alt="Logo" 
                className='w-32 cursor-pointer' 
                onClick={() => navigate('/')} 
            />

            <div className='flex items-center gap-4'>
                {isSignedIn ? (
                    <div className='flex items-center gap-3'>
                        {/* Optional: Add a link to a private dashboard here */}
                        <p className='hidden sm:block text-gray-600'>Hi, {user.firstName}</p>
                        <UserButton afterSignOutUrl="/" />
                    </div>
                ) : (
                    <button 
                        onClick={() => openSignIn()}
                        className='flex items-center gap-2 bg-zinc-800 text-white px-6 py-2 rounded-full text-sm hover:bg-zinc-700 transition-all'
                    >
                        Get Started <ArrowRight size={16}/>
                    </button>
                )}
            </div>
        </div>
    )
}

export default Navbar