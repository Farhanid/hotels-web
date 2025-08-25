import { motion } from "framer-motion";
import { FiLink, FiSearch } from "react-icons/fi";
import img1 from "./gh1.jpg";
import { useState } from "react";

export default function Galone() {
  const [isHovered, setIsHovered] = useState(false);


  const fadeUp = {
    initial: { opacity: 0, y: -20 },
    hovered: { opacity: 1, y: 0 },
  };

  const handleTap = () => {
   
    setIsHovered((prev) => !prev);
  };

  return (
    <motion.div
      className="relative  w-72 h-48 overflow-hidden shadow-lg cursor-pointer group"
      onHoverStart={() => setIsHovered(true)}  
      onHoverEnd={() => setIsHovered(false)} 
      onClick={handleTap}                    
    >
     
      <img src={img1} alt="Spa & Pool" className="w-full h-full object-cover" />


      <motion.div
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 bg-black/60"
      ></motion.div>

     
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
     
        <motion.p
          variants={fadeUp}
          animate={isHovered ? "hovered" : "initial"}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold"
        >
          Beach View
        </motion.p>

       
        <motion.p
          variants={fadeUp}
          animate={isHovered ? "hovered" : "initial"}
          transition={{ duration: 0.4, delay: isHovered ? 0.3 : 0 }}
          className="text-lg mt-2"
        >
          Victoria
        </motion.p>

      
        <motion.div
          variants={fadeUp}
          animate={isHovered ? "hovered" : "initial"}
          transition={{ duration: 0.4, delay: isHovered ? 0.6 : 0 }}
          className="flex gap-4 mt-3 text-2xl"
        >
          <FiSearch className="bg-black/50 p-2 text-4xl border border-teal-400 hover:bg-teal-500 transition" />
          <FiLink className="bg-black/50 p-2 text-4xl border border-teal-400 hover:bg-teal-500 transition" />
        </motion.div>
      </div>
    </motion.div>
  );
}
