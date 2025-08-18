import React from 'react';
import CategoryImg from '../assets/images/category.jpg'
import Offer from './Offer';
import PopularItem from './PopularItem';
// import PopularItem from './PopularItem';


const categories = [
  { name: 'Cold Beverages', image: CategoryImg },
  { name: 'Italian Dishes', image: CategoryImg },
  { name: 'Desserts', image: CategoryImg },
  { name: 'Cold Beverages', image: CategoryImg },
  { name: 'Italian Dishes', image: CategoryImg },
 
];

const  Category = () => {
  return (
    <div className=" py-12 text-white">
      <div className="flex justify-between items-center mb-6 px-6 sm:flex-row sm:items-center">
        <h2 className="text-white text-2xl sm:text-3xl font-bold">Category</h2>
        <button className="text-white underline text-base sm:text-lg">Show all</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 place-items-center">
        {categories.map((category, index) => (
          
          <div key={index}
           className="relative rounded-lg overflow-hidden ">
            <img src={category.image} alt={category.name} className="w-full h-52 object-cover" />
            <div className="absolute bottom-0 left-0 w-full bg-[#1a1a1a] bg-opacity-70 py-2 text-center text-sm">
              {category.name}
            </div>
          </div>
        
        ))}
      </div>

    </div>
  );
};

export default  Category;
