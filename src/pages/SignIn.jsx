import React from 'react'
import { FcGoogle } from "react-icons/fc";

const SignIn = () => {
  return (
       <div className="min-h-screen top-0 bg-[#0c0c0c] flex flex-col items-center px-4 pt-16 text-white font-sans">
      {/* Card Container */}
        <h2 className="text-xl font-semibold mb-2">Sign In</h2>
        <p className='text-sm mb-6'>Already have an account? Log in</p>
      <div className="w-full max-w-lg bg-white/10 rounded-xl p-8 shadow-md">
      <div className=' '>
        <h1>First Name</h1>
        <input type="text"
         className="w-full mb-4 px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
         />
         <h1>Last Name</h1>
         <input type="text" className="w-full mb-4 px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
          />
      </div>

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
        />

        {/* Password */}
        <div className="relative mb-4">
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
          />
          
        </div>
       <div className='text-sm mb-4'>
        <input className='w-4 h-4' type="checkbox" />
        <label className='ml-2' htmlFor="">I Agree to the terms & conditions</label>
       </div>
        {/* Login Button */}
<div className='flex items-center justify-center'>
        
        <button className="w-1/2 bg-pink-600 hover:bg-pink-700 border border-white text-white font-semibold py-2 rounded-md mb-4  transition-all duration-200">
          Create Account
        </button>
        </div>

        {/* Divider */}
        <div className="flex items-center my-4">
          <hr className="flex-grow border-gray-600" />
          <span className="mx-3 text-gray-400">or</span>
          <hr className="flex-grow border-gray-600" />
        </div>

        {/* Google Button */}
        <div className='flex justify-center items-center'>
        <button className="w-1/2 flex items-center justify-center border border-gray-400 text-white py-2 rounded-md hover:bg-gray-800 transition-all duration-200">
          <FcGoogle size={25}/>
        </button>
    
        </div>
      </div>
      
    </div>
  )
}

export default SignIn