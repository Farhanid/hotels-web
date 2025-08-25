import React, { useState, useEffect } from "react";
import img1 from './hp1.jpg'
import img2 from './hp2.jpg'
import img3 from './hp3.jpg'
import img4 from './hp4.jpg'
import { FiLink } from "react-icons/fi";
import { motion } from "framer-motion";
import imgl from "../../components/fn8.png";

const cards = [
  { img: img1, title: "The World Class Restaurant", text: "Go Speed Racer. Go Speed Racer. Go Speed Racer go! Come and knock on our door. We've waiting for you. Where the kisses are hers and hers and his." },
  { img: img2, title: "Luxury Rooms and Resorts", text: "Go Speed Racer. Go Speed Racer. Go Speed Racer go! Come and knock on our door. We've waiting for you. Where the kisses are hers and hers and his." },
  { img: img3, title: "Relaxing Spa & Wellness", text: "Go Speed Racer. Go Speed Racer. Go Speed Racer go! Come and knock on our door. We've waiting for you. Where the kisses are hers and hers and his." },
  { img: img4, title: "Adventure & Activities", text: "Go Speed Racer. Go Speed Racer. Go Speed Racer go! Come and knock on our door. We've waiting for you. Where the kisses are hers and hers and his." }
];

const Cards = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);


  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const handleTap = (index) => {
    if (isMobile) {
      setActiveIndex(activeIndex === index ? null : index);
    }
  };

  return (
    <div className="w-full bg-[#f2f2f2] px-6 md:px-12 lg:px-24 py-12 md:py-24 lg:pt-32 lg:pb-36 ">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-5 mb-5 md:mb-12">
          <h1 className="text-3xl md:text-5xl text-gray-700 text-center">
            WHY TO CHOOSE US ?
          </h1>
          <img src={imgl} alt="" className="w-60 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="flex flex-col relative group sm:flex-row bg-white shadow-md gap-4"
            >
           
              <div
                className="relative cursor-pointer"
                onClick={() => handleTap(index)}
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full sm:w-150 h-40 object-cover"
                />

              
                <motion.div
                  initial={{ y: -40, opacity: 0 }}
                  animate={
                    isMobile
                      ? activeIndex === index
                        ? { y: 0, opacity: 1 }
                        : { y: -40, opacity: 0 }
                      : {}
                  }
                  whileHover={!isMobile ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="absolute inset-0 flex justify-center items-center text-white text-3xl 
                             bg-black/40 opacity-0 group-hover:opacity-100"
                >
                  <div className="p-2 bg-teal-400 rounded-full">
                    <FiLink className="text-white" />
                  </div>
                </motion.div>
              </div>

           
              <div className="flex flex-col justify-between p-4">
                <div>
                  <h3 className="text-lg font-semibold">{card.title}</h3>
                  <p className="text-sm text-[#333] mt-2 leading-relaxed">
                    {card.text}
                  </p>
                </div>
                <div className="mt-4">
                  <span className="px-2 py-2 border border-[#dfd8c8] hover:border-gray-600 hover:bg-gray-300 transition">
                    READ MORE
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cards;
