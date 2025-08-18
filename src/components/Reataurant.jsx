import React, { useEffect, useRef } from 'react';
import Urban from '../assets/images/urban.jpg';
import gsap from 'gsap';
import Category from './Category';

const Restaurant = () => {
  const cardWrapperRef = useRef();

  useEffect(() => {
    gsap.to(cardWrapperRef.current, {
      x: "-50%",
      ease: "none",
      duration: 40,
      repeat: Infinity,
    });
  }, []);

  const cards = [1, 2, 3, 4, 5, 6];

  return (
    <div className="w-full h-auto bg-[#0C0C0C] py-12 relative overflow-hidden">
      {/* Radial Glow */}
      <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-600/50 blur-2xl z-0"></div>

      {/* Content Layer */}
      <div className="relative z-10 ">
        <div className="flex justify-between items-center mb-6 sm:flex-row sm:items-center gap-4 px-6">
          <h2 className="text-white text-2xl sm:text-3xl font-bold">Nearby Restaurants</h2>
          <button className="text-white underline text-base sm:text-lg">Show all</button>
        </div>

        {/* Restaurants */}
        <div className="overflow-hidden">
          <div
            ref={cardWrapperRef}
            className="flex gap-10 w-max"
          >
            {[...cards, ...cards].map((_, index) => (
              <div
                key={index}
                className="w-64 sm:w-72 flex-shrink-0 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 shadow-md"
              >
                <div className="overflow-hidden w-full rounded-t-xl">
                  <img
                    src={Urban}
                    alt="Urban Cafe"
                    className="w-full h-40 sm:h-44 object-cover"
                  />
                </div>
                <div className="p-4 text-white flex justify-between items-center">
                  <span className="font-medium text-base sm:text-lg">Urban Cafe</span>
                  <div className="flex space-x-1">
                    <span className="w-3 h-3 bg-red-600 rounded-full"></span>
                    <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
   <Category/>
    </div>
  );
};

export default Restaurant;
