import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import imgl from './fn8.png'

import img1 from "./fc1.png";
import img2 from "./fc2.png";
import img3 from "./fc3.png";
import img4 from "./fc4.png";

const logos = [img1, img2, img3, img4, img1, img2, img3];

export default function Pages() {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(getVisibleCount());
  const [direction, setDirection] = useState(1); 
  
  function getVisibleCount() {
    if (window.innerWidth < 640) return 1; 
    if (window.innerWidth < 1024) return 2;
    return 4;
  }

 
  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount());
      setStartIndex(0);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNext = () => {
    setDirection(1);
    setStartIndex((prev) => (prev + 1) % logos.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setStartIndex((prev) => (prev - 1 + logos.length) % logos.length);
  };

  
  const visibleLogos = [];
  for (let i = 0; i < visibleCount; i++) {
    visibleLogos.push(logos[(startIndex + i) % logos.length]);
  }

  return (
    <div className="w-full bg-[#f2f2f2] px-4 sm:px-7 md:px-10 lg:px-12 xl:px-24 py-12 md:py-18 lg:pt-24 lg:pb-32">
      <div className="mx-auto max-w-7xl">


    <div className=" flex flex-col items-center">
      <div className="flex flex-col gap-5 mb-5 md:mb-12">
        <h1 className="text-3xl md:text-4xl text-black text-center">OUR TRUSTED CLIENTS</h1>
        <img src={imgl} alt="" className="w-60 mx-auto" />
      </div>
     
      <div className="flex gap-4 justify-center flex-wrap overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          {visibleLogos.map((logo, idx) => (
            <motion.div
              key={logo + "-" + idx + "-" + startIndex}
              className="w-54 h-48 flex items-center justify-center bg-white shadow-md"
              initial={{ x: direction === 1 ? 100 : -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction === 1 ? -100 : 100, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <img
                src={logo}
                alt={`logo-${idx}`}
                className="w-40 h-40 object-contain"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

   
      <div className="flex gap-4 mt-6">
        <button
          onClick={handlePrev}
          className="px-3 py-3 bg-white hover:bg-gray-300  border-2 border-teal-400 transition"
        >
          <FiChevronLeft size={20} />
        </button>
        <button
          onClick={handleNext}
          className="px-3 py-3 bg-white  hover:bg-gray-300  border-2 border-teal-400 transition"
        >
         <FiChevronRight size={20} />
        </button>
      </div>
    </div>
    </div>
    </div>
  );
}
