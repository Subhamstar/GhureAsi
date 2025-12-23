import React from 'react'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <div div className='flex flex-col items-center px-6 md:px-10 gap-6 py-12 bg-black min-h-screen'>
      <h1 className='font-extrabold text-[50px] text-white text-center'>
        <span className='text-green-500'>Discover Your Next Adventure with AI :)</span><br />
         <span className='text-white-40'>Personalized Itinernearries</span>  
          {/* Powred by  <span className='text-green-500'>SincosTani❤️</span> */} 
      </h1>
      <p className='text-green-400 font-bold'>Our Trusted Trip Planner and Adventure Guide</p>
      <Link to="/create-trip-ai">
      <button 
  className="bg-white text-[#064e3b] font-bold px-6 py-2 rounded-lg shadow-md hover:text-[20px] hover:shadow-lg transition-all duration-300 hover:bg-green-500 hover:text-black"
  style={{
    textShadow: "0 0 4px rgba(0, 0, 0, 0.2)"
  }}
>
  Let&apos;s Start, It&apos;s Free
</button>
</Link>
  <div className='flex flex-col items-center gap-4'>
  <img 
        src="https://cdn.dribbble.com/userupload/42197247/file/original-9766c9b711e440f5ac0684a3465d66a7.gif" 
        // src="https://mir-s3-cdn-cf.behance.net/project_modules/hd/f4020f114494633.603cbcc781296.gif" 
        alt="Adventure illustration"
        className="mt-6 w-full max-w-[600px] rounded-xl shadow-lg"
      />
  </div>

    </div>
    
  )
}

export default Hero
