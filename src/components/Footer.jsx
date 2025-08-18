import React from 'react'

const Footer = () => {
  return (
    <div className='w-full h-auto bg-[#171717]'>
   
      <div className='flex justify-center md:justify-between items-center flex-wrap gap-4 py-10 px-6 md:px-20'>
        <h1 className='text-2xl sm:text-3xl text-white font-bold tracking-wider font-irish'>Delights</h1>
      </div>

      <div className='flex flex-col md:flex-row justify-around gap-8 md:gap-0 items-start px-6 md:px-20 pb-10'>
    
        <div className='text-white'>
          <h1 className='text-xl md:text-2xl mb-2'>Quick Links</h1>
          <p className='p-1'>Home</p>
          <p className='p-1'>Browse Restaurant</p>
          <p className='p-1'>Special Offer</p>
          <p className='p-1'>Contact Us</p>
        </div>

     
        <div className='text-white'>
          <h1 className='text-xl md:text-2xl mb-2'>Need Help?</h1>
          <p className='p-1'>FAQs</p>
          <p className='p-1'>Customer Support</p>
          <p className='p-1'>Order Tracking</p>
          <p className='p-1'>Delivery Information</p>
          <p className='p-1'>Payment Methods</p>
          <p className='p-1'>Terms & Conditions</p>
          <p className='p-1'>Privacy Policy</p>
        </div>

 
        <div className='text-white'>
          <h1 className='text-xl md:text-2xl mb-2'>Stay Connected</h1>
          <p className='p-1'>Facebook</p>
          <p className='p-1'>Instagram</p>
          <p className='p-1'>Twitter</p>
        </div>
      </div>

     
      <div className='w-full bg-[#282828] flex justify-center items-center  gap-1 py-3 px-2 text-white text-sm'>
        <p>2025</p>
        <p className='font-bold tracking-wider font-irish'>Delights.</p>
        <p>All Rights Reserved</p>
      </div>
    </div>
  );
};

export default Footer;
