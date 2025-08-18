import React, { useState } from 'react';
import CartItem from '../assets/images/cartItem.jpg';
import { useNavigate } from 'react-router-dom';

const ShoppingCart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Cheese Burger', price: 140, quantity: 2 },
    { id: 2, name: 'Cheese Burger', price: 140, quantity: 2 },
    { id: 3, name: 'Cheese Burger', price: 140, quantity: 2 },
  ]);

  const updateQuantity = (id, delta) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  return (
    <div className="bg-[#0c0c0c] min-h-screen w-full text-white">

  {/* Stepper */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-center py-12 px-4 sm:px-8 relative gap-6 sm:gap-0">
        {[1, 2, 3, 4].map((step, i) => (
          <div key={step} className="flex flex-col items-center relative sm:flex-row sm:items-center">
            <div className="flex items-center justify-center">
              <div
                className={` flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full ${
                  step === 1 ? 'bg-pink-600' : 'bg-transparent'
                } border border-white flex items-center justify-center text-xl sm:text-2xl`}
              >
                {step}
              </div>
            </div>
            <div className='flex items-center justify-center'>
            <p className="text-sm mt-2 mr-[50px] sm:absolute sm:flex items-center sm:top-16 whitespace-nowrap text-center">
              {['Shopping Cart', 'Shopping Info', 'Address', 'Payment Method'][i]}
            </p>
            </div>
            {step !== 4 && (
          
                <div className=' hidden sm:flex w-20 sm:w-40 md:w-60  '>
             <hr className='flex-grow border-white'></hr>
               </div> 
             )}
          </div>
        ))}
      </div>


      {/* Cart Items */}
      <div className="flex justify-center items-center py-6 px-4">
        <div className="w-full max-w-5xl bg-white/10 rounded-xl p-4 sm:p-6">
          {cartItems.map(item => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-0 mb-6"
            >
              <div className="flex items-center gap-4">
                <img
                  src={CartItem}
                  alt="burger"
                  className="w-24 h-20 rounded-md object-cover"
                />
                <p className="text-lg font-semibold">{item.name}</p>
              </div>

              <div className="flex items-center gap-2 justify-center">
                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  className="bg-pink-600 text-white px-3 py-1 rounded"
                >
                  +
                </button>
                <span className="bg-pink-700 px-4 py-1 rounded">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  className="bg-pink-600 text-white px-3 py-1 rounded"
                >
                  -
                </button>
              </div>

              <p className="text-lg font-semibold text-center sm:text-right">
                Rs. {item.price}/-
              </p>
            </div>
          ))}

          {/* Next Button */}
          <div className="flex justify-center sm:justify-end mt-6">
            <button
              onClick={() => navigate('/shoppinginfo')}
              className="bg-pink-600 px-8 py-2 rounded text-white font-bold text-lg hover:bg-pink-700"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
