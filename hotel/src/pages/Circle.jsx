import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiAward, FiSend, FiClock } from "react-icons/fi";
import imgl from "../components/fn8.png";

const Circle = () => {
  const [activeCard, setActiveCard] = useState(null);

  const cards = [
    { id: 1, title: "Best Hotel Booking Website Award", subtitle: "Winner of", icon: FiAward },
    { id: 2, title: "Luxury Hotel and Resorts", subtitle: "A true", icon: FiSend },
    { id: 3, title: "Offers and low Cost", subtitle: "A true", icon: FiClock },
  ];

  const toggleCard = (id) => {
    setActiveCard(activeCard === id ? null : id);
  };

  return (
    <div className="w-full px-8 md:px-16 lg:px-24 xl:px-30 py-12 md:py-16 lg:pt-36 lg:pb-42">
      <div className="max-w-7xl mx-auto ">
        <div className="flex flex-col gap-5 mb-5 md:mb-12">
          <h1 className="text-3xl md:text-5xl text-black text-center">
            WELCOME TO <span className="text-teal-400">MAX</span> HOTEL BOOKING
          </h1>
          <img src={imgl} alt="" className="w-60 mx-auto" />
        </div>
        <div className="text-center mb-8 md:mb-16">
          <p className="text-xl leading-relaxed text-[#444]">
            Now were up in the big leagues getting' our turn at bat. One two
            three four five six seven eight Sclemeel schlemazel hasenfeffer
            incorporated. Love exciting and new. Come aboard were expecting you.
            Love life's sweetest reward Let it flow it floats back to you.But
            they got diff'rent strokes. It takes diff'rent strokes are the
            voyages of the Starship Enterprise.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-8 justify-center">
        {cards.map((card) => {
          const isActive = activeCard === card.id;
          return (
            <motion.div
              key={card.id}
              className={`relative w-64 h-64 group flex items-center justify-center rounded-full border-2 cursor-pointer transition-colors duration-500
                ${isActive ? "bg-teal-400 border-teal-400" : "border-teal-400 hover:bg-teal-400"}
              `}
              onClick={() => toggleCard(card.id)}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
             
              <motion.div
                className={`absolute z-40 rounded-full p-3 bg-white top-2 right-6 text-xl
                  ${isActive ? "text-blue-500 border border-blue-500" : "text-teal-400 group-hover:border-1 group-hover:border-blue-500 transition duration-900"}
                `}
              >
                <card.icon />
              </motion.div>

             
              <motion.div
                className="absolute inset-0 rounded-full"
                animate={{
                  borderColor: isActive ? "#3b82f6" : "#14b8a6",
                }}
                transition={{ duration: 0.4 }}
                style={{ borderWidth: "2px", borderStyle: "solid" }}
              />

              <div className="text-center z-10">
                <p
                  className={`italic ${
                    isActive ? "text-white" : "text-gray-600 group-hover:text-white"
                  }`}
                >
                  {card.subtitle}
                </p>
                <h2
                  className={`text-lg font-semibold ${
                    isActive ? "text-white" : "text-gray-800 group-hover:text-white"
                  }`}
                >
                  {card.title}
                </h2>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Circle;
