import React from 'react'
import img from './imagehotel.jpg'

const Book = () => {
  return (
    <div className='w-full'>
        <div className='max-w-7xl mx-auto'>
            <div className='relative '>
                <img src={img} alt="" className='w-full min-h-screen xl:min-h-0 xl:h-[1000px] md:h-100 bg-cover bg-center' />
                <div className=' absolute inset-0 flex items-center justify-center px-7'>
                  <div className='bg-gray-900/80 space-y-4 p-5 md:p-12'>
                      <h1 className='font-medium text-3xl md:text-5xl text-white'>We are MAX, Your top Holiday Booker</h1>
                      <h2 className='text-white text-md md:text-lg'>Thank you for being a friend. Travelled down the road and back <br /> again.Your heart is true you're a pal and a confidant.</h2>
                      <button className='bg-gray-800 font-bold text-white px-4 md:px-6 py-2 md:py-2 border-3 border-teal-400 hover:bg-teal-500 hover:transition hover:duration-700'>BOOK NOW</button>
                  </div>
                 
                </div>
            </div>
        </div>
    </div>
  )
}

export default Book