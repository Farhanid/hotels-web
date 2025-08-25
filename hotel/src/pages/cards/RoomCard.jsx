import React, { useState, useEffect, useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import imgl from '../../components/fn8.png'

import { motion, AnimatePresence } from "framer-motion";
import { FiPlus } from "react-icons/fi";
import img1 from "./gh7.jpg";
import img2 from "./gh8.jpg";
import img3 from "./gh9.jpg";
import img4 from "./gh10.jpg";

const cardsData = [
  { id: 1, title: "STANDARD ROOM", price: "$200 / Night", img: img1 },
  { id: 2, title: "DELUXE ROOM", price: "$300 / Night", img: img2 },
  { id: 3, title: "SUITE ROOM", price: "$400 / Night", img: img3 },
  { id: 4, title: "ROYAL ROOM", price: "$500 / Night", img: img4 },
];

export default function RoomCard() {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [activeCard, setActiveCard] = useState(null); 
  const intervalRef = useRef(null);


  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1); 
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2); 
      } else {
        setVisibleCount(3);
      }
    };

    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % cardsData.length);
    resetAutoSlide();
  };

  const prevSlide = () => {
    setStartIndex((prev) => (prev - 1 + cardsData.length) % cardsData.length);
    resetAutoSlide();
  };

  
  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  const startAutoSlide = () => {
    stopAutoSlide(); 
    intervalRef.current = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % cardsData.length);
    }, 3000);
  };

  const stopAutoSlide = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const resetAutoSlide = () => {
    startAutoSlide(); 
  };


  const toggleOverlay = (id, e) => {
    e.stopPropagation();
    setActiveCard((prev) => (prev === id ? null : id));
  };

  
  useEffect(() => {
    const handleClickOutside = () => setActiveCard(null);
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  
  const visibleCards = Array.from({ length: visibleCount }, (_, i) => {
    return cardsData[(startIndex + i) % cardsData.length];
  });

  return (
    <div className="w-full px-4 sm:px-6 md:px-8 py-12 md:py-24">
      <div className="max-w-7xl mx-auto">

         <div className="flex flex-col gap-5 mb-5 md:mb-12">
                      <h1 className="text-3xl md:text-5xl text-[#333] text-center">ROOMS WE OFFER</h1>
                      <img src={imgl} alt="" className="w-60 mx-auto" />
                    </div>
        <div className="w-full flex flex-col items-center">
        
          <div className="flex flex-wrap justify-center gap-6 mb-6 w-full">
            <AnimatePresence mode="popLayout">
              {visibleCards.map((card) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col w-full sm:w-[280px] md:w-[320px] bg-gray-100 shadow-md overflow-hidden"
                  onClick={(e) => toggleOverlay(card.id, e)} 
                >
               
                  <div className="relative cursor-pointer">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="w-full h-40 object-cover"
                    />
                    <motion.div
                      className={`absolute inset-0 flex items-center justify-center bg-orange-200/40 transition 
                        ${
                          activeCard === card.id
                            ? "opacity-100"
                            : "opacity-0 hover:opacity-100"
                        }`}
                    >
                      <FiPlus className="text-white rounded-full border border-white p-2 text-4xl" />
                    </motion.div>
                  </div>

               
                  <div className="px-6 py-4">
                    <h2 className="text-xl font-bold text-gray-800 mb-3">
                      {card.title}
                    </h2>
                    <p className="text-gray-600 mb-2">
                      Comfortable and stylish room with premium facilities.
                    </p>
                    <p className="text-teal-500 italic mb-5">
                      From {card.price}
                    </p>
                    <button className="w-full px-6 py-2 border-2 border-teal-400 text-gray-800 font-semibold hover:bg-teal-400 hover:text-white transition duration-300">
                      BOOK NOW
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

       
          <div className="flex gap-4 mt-4">
            <button
              onClick={prevSlide}
              className="px-2 py-2  text-black shadow hover:bg-teal-500 border-2 border-teal-400"
            >
             <FiChevronLeft size={20} />
            </button>
            <button
              onClick={nextSlide}
              className="px-2 py-2  text-black  shadow hover:bg-teal-500 border-2 border-teal-400"
            >
             <FiChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
