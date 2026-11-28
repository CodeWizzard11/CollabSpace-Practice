import React from 'react'
import {Link} from 'react-router-dom'

const Hero = () => {
  return (
    <>
    <section className='flex flex-col items-center justify-center min-h-[80vh] px-6 '>
      <h1 className='text-5xl md:text-6xl font-bold text-center p-2'>
        Build Together.    
        <span className='bg-linear-to-l from-violet-400 to-cyan-400 bg-clip-text text-transparent block'>Grow Together.</span>
      </h1>
      <p className='text-slate-400 text-lg md:text-xl text-center max-w-xl mt-6'>Connect with developers, discover exciting projects, and build amazing things together.</p>
      <div className='flex flex-col sm:flex-row gap-4 mt-6'>
        <Link to="/explore" className='bg-violet-600 hover:bg-violet-700 py-4 px-6 rounded-lg font-bold text-base'>Explore Projects</Link>
      <button className='border-2 hover:bg-violet-800 py-4 px-6 rounded-lg font-bold text-base'>Get Started</button>
      </div>
    </section>
      

    </>
  )
}

export default Hero
