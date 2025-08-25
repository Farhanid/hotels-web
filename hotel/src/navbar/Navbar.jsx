  import { NavLink } from "react-router-dom";
  import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import img2 from './navaa1.svg'
import img1 from './hologo.png'
import { FaPhoneAlt, FaMapMarkerAlt, FaTwitter, FaFacebookF, FaGooglePlusG, FaLinkedinIn } from "react-icons/fa";

export default function Navbar() {
   const [isOpen, setIsOpen] = useState(false);



  return (
    <div className="w-full">
     
      <div>

        <div className="bg-[#2d2d2d] w-full  fixed top-0 left-0 z-50  flex items-center justify-between px-4 sm:px-6 md:px-8 xl:px-14 py-2 xl:py-0">
                     <div className="flex-shrink-0">
                       <img src={img2} alt="Logo" className="w-[100px] sm:w-[120px] md:w-[140px]" />
                     </div>

                    <div className="">
                       <button className=" bg-[#82b440] hover:bg-green-500 text-white text-sm px-4 py-2 rounded">
                         Buy now
                       </button>
                    </div>
                      
                    
               </div> 
      

      
      


      <div className="bg-[#31cec3] mt-12 text-white flex flex-col md:flex-row justify-between items-center px-6 md:px-12 py-4 text-sm">
        <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 space-x-6 py-2 ">
          <span className="flex items-center gap-2">
            <FaMapMarkerAlt /> 35, East St, New York, USA
          </span>
          <span className="flex items-center gap-2">
            <FaPhoneAlt /> (+01) 123 456 7890
          </span>
        </div>
        <div className="flex mt-3 md:mt-0 items-center gap-4">
          <span>FOLLOW US</span>
          <FaTwitter />
          <FaFacebookF />
          <FaGooglePlusG />
          <FaLinkedinIn />
        </div>
      </div>

      
     


    


  
    <nav className="bg-white md:py-10 shadow-md">
    
      <div className="flex md:flex-col items-center justify-between  px-4 md:px-8 py-4">
      
        <img src={img1} alt="Logo" className="mb-4" />

       
        <ul className="hidden md:flex flex-wrap space-x-8 md:mt-4 font-semibold text-gray-700">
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

     
      {isOpen && (
        <ul className="flex flex-col items-center space-y-4 font-semibold py-4 text-gray-700 md:hidden">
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
                    onClick={() => setIsOpen(false)} 
                  >
                    {names[i]}
                  </NavLink>
                </li>
              );
            }
          )}
        </ul>
      )}
    </nav>



      
   


    </div>
    </div>
  );
}
