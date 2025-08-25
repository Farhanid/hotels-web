import React from 'react'
import { NavLink } from "react-router-dom";
import imgl from '../../components/fn8.png'



const Gallink = () => {
  return (
    <div>

        <div className="flex flex-col gap-5 mb-5 md:mb-8">
                     <h1 className="text-3xl md:text-5xl text-black text-center">OUR GALLERY</h1>
                     <img src={imgl} alt="" className="w-60 mx-auto" />
                   </div>

        <div className='flex justify-center px-6  mb-4 md:mb-12'>
            <ul className="flex flex-wrap  space-y-2 space-x-8 font-semibold text-gray-700">
  <li>
    <NavLink 
      to="/all" 
      className={({ isActive }) => 
        `hover:text-teal-400 relative ${isActive ? 'after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-teal-400' : ''}`
      }
    >
      ALL
    </NavLink>
  </li>
  <li>
    <NavLink 
      to="/room" 
      className={({ isActive }) => 
        `hover:text-teal-400 relative ${isActive ? 'after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-teal-400' : ''}`
      }
    >
     ROOMS
    </NavLink>
  </li>
  <li>
    <NavLink 
      to="/resl" 
      className={({ isActive }) => 
        `hover:text-teal-400 relative ${isActive ? 'after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-teal-400' : ''}`
      }
    >
      RESORTS
    </NavLink>
  </li>
  <li>
    <NavLink 
      to="/resta" 
      className={({ isActive }) => 
        `hover:text-teal-400 relative ${isActive ? 'after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-teal-400' : ''}`
      }
    >
     RESTARAUNT
    </NavLink>
  </li>
  <li>
    <NavLink 
      to="/spa" 
      className={({ isActive }) => 
        `hover:text-teal-400 relative ${isActive ? 'after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-teal-400' : ''}`
      }
    >
     SPA & POOL
    </NavLink>
  </li>
 
</ul>

        </div>
    </div>
  )
}

export default Gallink