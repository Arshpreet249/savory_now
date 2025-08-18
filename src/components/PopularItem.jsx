import React from 'react';
import Burger from '../assets/images/burger.jpg';
import Offer from './Offer';

const PopularItem = () => {
  const items = [1, 2, 3, 4];

  return (
    <div className="  text-white w-full bg-[#0c0c0c]">
      {/* Header */}
      <div className="flex justify-between  px-6 sm:flex-row sm:items-center">
        <h2 className="text-2xl sm:text-3xl font-bold">Popular Items</h2>
        <button className="text-white underline text-base sm:text-lg">Show all</button>
      </div>

      {/* Items Grid */}
      <div className="pt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 md:px-4 lg:grid-cols-4 gap-6 place-items-center">
          {items.map((_, index) => (
            <div
              key={index}
              className="w-full max-w-[280px] rounded-xl bg-white/10 backdrop-blur-sm transition transform hover:scale-105 duration-300"
            >
              <div className="overflow-hidden w-full rounded-t-xl">
                <img className="w-full h-40 object-cover" src={Burger} alt="Burger" />
              </div>
              <div className="p-4 text-white flex justify-center items-center">
                <span className="font-medium text-base sm:text-lg">Cheese Burger</span>
              </div>
            </div>
          ))}
        </div>
      </div>
 
    </div>
  );
};

export default PopularItem;
