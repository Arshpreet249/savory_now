import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Cart from '../assets/images/cart.png';
import Menu from '../assets/images/menu.png';
import Hero from '../assets/images/hero.jpg';

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="relative w-full">
      {/* Hero Section (only on home page) */}
      {isHome && (
        <div className="relative h-screen w-full">
          {/* Background Image */}
          <img
            src={Hero}
            alt="Burger Background"
            className="absolute inset-0 object-cover w-full h-full z-0"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/60 z-10"></div>

          {/* Sticky Navbar */}
          <header className="sticky top-0 z-50 flex justify-center">
            <nav className="px-4 py-4 bg-[rgba(255,255,255,0.1)] backdrop-blur-md rounded-full w-[97%] mx-auto mt-4 text-white">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-3xl ml-4 font-bold tracking-wider font-irish">Delights</h1>
                </div>
                <div className="hidden md:flex gap-6 text-lg">
                  <Link to='/home' className="hover:underline cursor-pointer">Home</Link>
                  <h1 className="hover:underline cursor-pointer">Restaurants</h1>
                </div>
                <div className="flex gap-6 items-center text-lg">
                  <Link to='/signin' className="hidden md:inline hover:underline cursor-pointer">Sign In</Link>
                  <Link to="/login" className="hidden md:inline hover:underline cursor-pointer">
                    Login
                  </Link>
                  <Link to='/shoppingcart' className="w-[25px] h-[25px]">
                    <img src={Cart} alt="Cart" />
                  </Link>
                  <button className="w-[25px] h-[25px] mr-8">
                    <img src={Menu} alt="Menu" />
                  </button>
                </div>
              </div>
            </nav>
          </header>

          {/* Hero Text */}
          <div className="relative z-20 h-full flex flex-col justify-center items-center text-white text-center px-4 mt-36">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 font-irish">
              Hungry Now? We’re already on the Way
            </h2>
            <p className="text-lg md:text-xl p-2 font-light">
              Flavor You Can’t Shake. Cravings You Can’t Fake.
            </p>
          </div>
        </div>
      )}

      {/* Navbar only (for other pages) */}
      {!isHome && (
        <header className="sticky top-0 z-50 flex justify-center bg-[#0c0c0c]">
          <nav className="px-4 py-4 bg-white/10 backdrop-blur-md rounded-full w-[97%] mx-auto mt-4 text-white border-none shadow-none">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl ml-4 font-bold tracking-wider font-irish">Delights</h1>
              </div>
              <div className="hidden md:flex gap-6 text-lg">
                <Link to='/home' className="hover:underline cursor-pointer">Home</Link>
                <h1 className="hover:underline cursor-pointer">Restaurants</h1>
              </div>
              <div className="flex gap-6 items-center text-lg">
                <Link to="/signin" className="hidden md:inline hover:underline cursor-pointer">Sign In</Link>
                <Link to="/login" className="hidden md:inline hover:underline cursor-pointer">
                  Login
                </Link>
                <Link to='/shoppingcart'className="w-[25px] h-[25px]">
                  <img src={Cart} alt="Cart" />
                </Link>
                <button className="w-[25px] h-[25px] mr-8">
                  <img src={Menu} alt="Menu" />
                </button>
              </div>
            </div>
          </nav>
        </header>
      )}
    </div>
  );
};

export default Navbar;




       