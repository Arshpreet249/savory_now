import React from 'react'
import Soup from '../assets/images/soup.jpg'
// import Footer from './Footer'
import Pizza from '../assets/images/pizza.png'


const Offer = () => {
  return (
    <div className=' w-full h-auto bg-[#0c0c0c]'>
      {/* Header */}
      <div className="flex justify-between items-center sm:flex-row sm:items-center sm:py-6 mb-6 px-6 ">
        <h2 className="text-white text-2xl sm:text-3xl font-bold ">Today's Offer</h2>
        <button className="text-white underline text-base sm:text-lg ">Show all</button>
      </div>

      {/* Offer Card */}
      <div className='py-4 px-10 sm:px-10 lg:px-20 mb-10 flex items-center '>
        <div className='w-full h-40 px-4 py-4 bg-gradient-to-r from-pink-600 to-black/10 rounded-lg flex flex-col md:flex-row items-center justify-between'>
          <div className='p-2 md:p-4 text-center md:text-left'>
            <h1 className='text-white text-2xl sm:text-3xl lg:text-4xl'>Uk Pizza</h1>
            <p className='text-white text-sm sm:text-base lg:text-lg mt-3'>Order over 500/- get one code free</p>
          </div >
           <img className='w-40 sm:w-52 md:w-60 lg:w-72 object-contain ' src={Pizza} alt="Pizza" />
        </div>
       
      </div>

    
      <div className='pt-16' >
        <img className='w-full h-[50vh] object-cover' src={Soup} alt="Soup" />
      </div>

      
    </div>
  );
};

export default Offer;
