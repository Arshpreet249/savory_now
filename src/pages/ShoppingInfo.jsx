import React from 'react'

const ShoppingInfo = () => {

    return (
        <div className='bg-[#0c0c0c] min-h-screen w-full text-white '>
            {/* Stepper */} 
            <div className="w-full flex flex-col sm:flex-row items-center justify-center py-12 px-4 sm:px-8 relative gap-6 sm:gap-0">
                {[1, 2, 3, 4].map((step, i) => (
                    <div key={step} className="flex flex-col items-center relative sm:flex-row sm:items-center">
                        <div className="flex items-center justify-center">
                            <div
                                className={` flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full ${step === 1 || step === 2 ? 'bg-pink-600' : 'bg-transparent'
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

            <div className='bg-white/10 w-full min-h-screen text-white '>
                <div>

                </div>
            </div>

        </div>
    )
}

export default ShoppingInfo