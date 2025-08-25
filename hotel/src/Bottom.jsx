
  import React, { useState } from "react";
  import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const Bottom = () => {
     const [isOpen, setIsOpen] = useState(false);
  return (
    <div className='w-full bg-black px-4 sm:px-6 md:px-12 lg:px-24 py-4  '>
        <div className='max-w-7xl mx-auto '>
         <div className="flex items-center justify-center md:justify-between ">
    <div className="flex items-center justify-center pt-2">
      <h1 className="text-white text-lg font-bold">© 2016 All Rights Reserved</h1>
    </div>
    <div className="hidden md:block">

      <ul className="hidden md:flex flex-wrap space-x-8 md:mt-4 font-medium text-white">
                {["/", "/about", "/rooms", "/services", "/gallery", "/contact"].map(
                  (path, i) => {
                    const names = ["HOME", "ABOUT US", "ROOMS", "SERVICES", "GALLERY", "CONTACT"];
                    return (
                      <li key={i}>
                        <NavLink
                          to={path}
                          className={({ isActive }) =>
                            `hover:text-teal-400 relative ${
                              isActive
                                ? "after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-teal-400"
                                : ""
                            }`
                          }
                        >
                          {names[i]}
                        </NavLink>
                      </li>
                    );
                  }
                )}
              </ul>
      
             
              <button
                className="md:hidden bg-teal-500 px-3 py-2 text-white text-2xl"
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? <FiX /> : <FiMenu />}
              </button>
    </div>
 </div>
    </div>
    </div>
  )
}

export default Bottom