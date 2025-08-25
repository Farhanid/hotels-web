import React, { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi"; 
import img1 from "./hohero.jpg"; 
import img2 from "./hologo2.jpg"; 

const Hero = () => {
  const images = [img1, img2];
  const [currentIndex, setCurrentIndex] = useState(0);

  
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000); 
    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="w-full">
        <div className="max-w-7xl mx-auto">
    <section className="relative h-screen xl:h-[1000px] w-full overflow-hidden">
     
      <div
        className="h-full w-full bg-cover bg-center transition-all duration-700"
        style={{ backgroundImage: `url(${images[currentIndex]})` }}
      ></div>

     
      <div className="absolute inset-0 bg-black/40"></div>

     
      <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">
        <h1 className="text-2xl md:text-3xl font-bold">
          Discover a Hotel  that  Defines <br /> a New Dimension of Luxury
        </h1>
        <p className="mt-4 text-lg md:text-2xl max-w-2xl">
         Contact Us
        </p>
       
      </div>

    
      <button
        onClick={handlePrev}
        className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8 bg-white/60 hover:bg-teal-500 transition duration-700 text-black p-0.5 md:p-3 shadow-md"
      >
        <FiChevronLeft size={28} />
      </button>

     
      <button
        onClick={handleNext}
        className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 bg-white/60 hover:bg-teal-500 transition duration-700 text-black p-0.5 md:p-3 shadow-md"
      >
        <FiChevronRight size={28} />
      </button>
    </section>
    </div>
    </div>
  );
};

export default Hero;
