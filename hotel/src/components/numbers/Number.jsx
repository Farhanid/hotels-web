import React, { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { FaUsers, FaHotel, FaUserTie, FaTrophy } from "react-icons/fa";
import bgimg from './bgh.jpg'

const stats = [
  { id: 1, icon: FaUsers, value: 1434, label: "HAPPY CLIENTS" },
  { id: 2, icon: FaHotel, value: 74, label: "HOTELS" },
  { id: 3, icon: FaUserTie, value: 726, label: "OUR EMPLOYEES" },
  { id: 4, icon: FaTrophy, value: 46, label: "AWARDS" },
];


const Counter = ({ value }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.floor(latest));

  useEffect(() => {
    const controls = animate(count, value, { duration: 2, ease: "easeOut" });
    return controls.stop;
  }, [value]);

  return <motion.span>{rounded}</motion.span>;
};

const Number = () => {
  return (
    <section className="w-full relative text-white z-0 ">
      <div className="max-w-7xl mx-auto">
      <div className="bg-black/50 absolute inset-0 z-10 "></div>
      <div 
      style={{ backgroundImage: `url(${bgimg})` }}
      className="max-w-7xl min-h-screen md:min-h-0 mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12 md:py-24 text-center ">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="flex flex-col items-center space-y-3 z-60"
            >
              <Icon className="text-4xl text-white" />
              <h2 className="text-3xl font-bold">
                <Counter value={item.value} />
              </h2>
              <p className="uppercase text-sm font-medium tracking-wide">
                {item.label}
              </p>
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
};

export default Number;
