import React from 'react';
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  return (
    <div className= " min-h-screen bg-[#0c0c0c] flex flex-col items-center px-4 pt-[96px] text-white font-san ">
      {/* Card Container */}
        <h2 className="text-xl font-semibold mb-6">Log In</h2>
      <div className="w-full max-w-lg bg-white/10 rounded-xl p-8 shadow-md">
      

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
        <div className="flex justify-end items-center mb-4 text-sm text-gray-300 hover:underline cursor-pointer">
            Forget password
          </div>
        {/* Login Button */}
<div className='flex items-center justify-center'>
        
        <button className="w-1/2 bg-pink-600 hover:bg-pink-700 border border-white text-white font-semibold py-2 rounded-md mb-4  transition-all duration-200">
          Login
        </button>
        </div>

        {/* Divider */}
        <div className="flex items-center my-4">
          <hr className="flex-grow border-white" />
          <span className="mx-3 text-white">or</span>
          <hr className="flex-grow border-white" />
        </div>

        {/* Google Button */}
        <div className='flex justify-center items-center'>
        <button className="w-1/2 flex items-center justify-center border border-gray-400 text-white py-2 rounded-md hover:bg-gray-800 transition-all duration-200">
                 <FcGoogle size={25}/>
               </button>
        </div>
      </div>
      
    </div>
  );
};

export default Login;
