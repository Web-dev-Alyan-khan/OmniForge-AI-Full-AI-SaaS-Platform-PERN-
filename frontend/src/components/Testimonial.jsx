import React from 'react'
import { assets } from '../assets/assets'

const Testimonial = () => {

    const dummyTestimonialData = [
        {
            image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
            name: 'John Doe',
            title: 'SaaS Founder',
            content: 'The AI integration in this platform is flawless. It has completely automated my thumbnail generation and background removal workflow.',
            rating: 5,
        },
        {
            image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
            name: 'Jane Smith',
            title: 'Full Stack Developer',
            content: 'As a dev, I appreciate the clean UI and the speed of the Next.js implementation. The Stripe integration is smooth and secure.',
            rating: 5,
        },
        {
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200",
            name: 'David Lee',
            title: 'Content Creator',
            content: 'I’ve used many AI tools, but the glassmorphism design and the accuracy of the background removal here are top-tier.',
            rating: 4,
        },
    ]

    return (
        <div className='py-20 px-5 max-w-7xl mx-auto'>
            {/* Header Section */}
            <div className='text-center mb-16'>
                <h2 className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-purple-300 to-purple-600 bg-clip-text text-transparent mb-4'>
                    Loved by Creators
                </h2>
                <p className='text-gray-400 text-sm md:text-lg max-w-lg mx-auto'>
                    Don't just take our word for it. Join thousands of users optimizing their workflow with our AI tools.
                </p>
            </div>

            {/* Testimonials Grid */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {dummyTestimonialData.map((testimonial, index) => (
                    <div 
                        key={index} 
                        className='group p-8 rounded-3xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300 hover:-translate-y-2'
                    >
                        {/* Star Rating */}
                        <div className="flex items-center gap-1 mb-5">
                            {[...Array(5)].map((_, i) => (
                                <svg 
                                    key={i} 
                                    width="16" height="15" viewBox="0 0 16 15" 
                                    fill={i < testimonial.rating ? "#A78BFA" : "transparent"} 
                                    className={i < testimonial.rating ? "text-purple-400" : "text-gray-600 border-gray-600"}
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path 
                                        stroke="currentColor"
                                        strokeWidth="1"
                                        d="M7.04894 0.92705C7.3483 0.00573921 8.6517 0.00573969 8.95106 0.92705L10.0206 4.21885C10.1545 4.63087 10.5385 4.90983 10.9717 4.90983H14.4329C15.4016 4.90983 15.8044 6.14945 15.0207 6.71885L12.2205 8.75329C11.87 9.00793 11.7234 9.4593 11.8572 9.87132L12.9268 13.1631C13.2261 14.0844 12.1717 14.8506 11.388 14.2812L8.58778 12.2467C8.2373 11.9921 7.7627 11.9921 7.41221 12.2467L4.61204 14.2812C3.82833 14.8506 2.77385 14.0844 3.0732 13.1631L4.14277 9.87132C4.27665 9.4593 4.12999 9.00793 3.7795 8.75329L0.979333 6.71885C0.195619 6.14945 0.598395 4.90983 1.56712 4.90983H5.02832C5.46154 4.90983 5.8455 4.63087 5.97937 4.21885L7.04894 0.92705Z" 
                                    />
                                </svg>
                            ))}
                        </div>

                        {/* Content */}
                        <p className='text-gray-400 text-base italic leading-relaxed mb-8'>
                            "{testimonial.content}"
                        </p>

                        <div className='flex items-center gap-4 mt-auto'>
                            <img 
                                src={testimonial.image} 
                                className='w-12 h-12 object-cover rounded-full border-2 border-purple-500/30' 
                                alt={testimonial.name} 
                            />
                            <div>
                                <h3 className='font-semibold text-white text-base'>
                                    {testimonial.name}
                                </h3>
                                <p className='text-xs text-purple-400 font-medium uppercase tracking-wider'>
                                    {testimonial.title}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Testimonial