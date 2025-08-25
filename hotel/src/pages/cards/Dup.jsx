import { useState } from "react";
import RoomCard from "./RoomCard"; 
export default function Dup() {
  const rooms = [1, 2, 3, 4]; 
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3; 

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % rooms.length);
  };

  const handlePrev = () => {
    setStartIndex((prev) =>
      prev - 1 < 0 ? rooms.length - 1 : prev - 1
    );
  };

  return (
    <div className="flex flex-col items-center gap-4">
    
      <div className="flex gap-4 overflow-hidden">
        {rooms.map((room, index) => {
         
          let isVisible = false;
          for (let i = 0; i < visibleCount; i++) {
            if ((startIndex + i) % rooms.length === index) {
              isVisible = true;
              break;
            }
          }

          return (
            <div
              key={index}
              className={`flex-shrink-0 transition-transform duration-500 ease-in-out ${
                isVisible ? "block" : "hidden"
              } w-full md:w-[300px]`}
            >
              <RoomCard />
            </div>
          );
        })}
      </div>

     
      <div className="flex gap-4 mt-4">
        <button
          onClick={handlePrev}
          className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600 transition"
        >
          Previous
        </button>
        <button
          onClick={handleNext}
          className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}
