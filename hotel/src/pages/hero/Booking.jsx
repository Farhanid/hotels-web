import { FiCalendar, FiChevronDown } from "react-icons/fi";


export default function Booking() {
  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto">
    <div className="flex flex-col md:flex-row items-center justify-between bg-teal-400">
     
      <div className="bg-black text-teal-400 px-10  md:px-16 py-6 clip-diagonal">
        <h2 className="text-4xl font-bold leading-tight">
          BOOK <br /> YOUR ROOMS
        </h2>
      </div>

      
      <div className="flex flex-col md:flex-row gap-4 md:px-8 py-6">
        <div className="border border-white flex justify-between px-4 py-2 text-white font-bold min-w-[160px]">
          Arrival Date
          <FiCalendar className="text-white text-2xl" />
          </div>
        <div className="border border-white flex justify-between px-4 py-2 text-white font-bold min-w-[160px]">Depature da
            <FiCalendar className="text-white text-2xl" />
        </div>
        <div className="border border-white flex justify-between px-4 py-2 text-white  font-bold min-w-[160px]">No of Rooms
          <select name="dropdown" id="">
            
          </select>
        </div>
        <button className="border hidden md:block border-white px-3 md:px-6 py-2 text-white  font-bold hover:bg-white hover:text-teal-500 duration-800 transition">
          BOOK NOW
          
        </button>
      </div>
       <button className="border md:hidden  border-white px-3 mb-8 md:mb-0 md:px-6 py-2 text-white  font-bold hover:bg-white hover:text-teal-500 duration-800 transition">
          BOOK NOW
          
        </button>

     
      <style>
        {`
          .clip-diagonal {
            clip-path: polygon(0 0, 100% 0, 80% 100%, 0% 100%);
          }
        `}
      </style>
    </div>
    </div>
    </div>
  );
}

