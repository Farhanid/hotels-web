import React from "react";
import { FiMapPin, FiUser } from "react-icons/fi";
import img1 from './fn5.jpg'
import img2 from './fn6.jpg'
import img3 from './fn7.jpg'
import imgl from '../../components/fn8.png'

const events = [
  {
    id: 1,
    title: "COLORFULL NIGHT EVENTS",
    date: "15",
    month: "MAY",
    img: img1,
    location: "Victoria, USA",
    author: "Mike Hurry",
  },
  {
    id: 2,
    title: "MOVIE FAIR",
    date: "25",
    month: "MAY",
    img: img2, 
    location: "Victoria, USA",
    author: "Mike Hurry",
  },
  {
    id: 3,
    title: "SUMMER HOLIDAY TRIP",
    date: "28",
    month: "MAY",
    img: img3,
    location: "Victoria, USA",
    author: "Mike Hurry",
  },
];

const Card = () => {
  return (


    <div className="w-full px-6 sm:px-8 md:px-12 lg:px-24 xl:px-32 py-12 md:py-16 lg:pt-24 lg:pb-36">
      <div className="max-w-7xl mx-auto">
     <div className="flex flex-col gap-5 mb-5 md:mb-12">
          
            <h1 className=" text-[#474747] text-center">
                <span className="text-lg leading-normal">Upcomming</span> <br />
              <h1 className="text-3xl md:text-5xl font-bold"> EVENTS</h1>  </h1>
            <img src={imgl} alt="" className="w-40 mx-auto" />
          </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto ">
      {events.map((event) => (
        <div key={event.id} className="group">
          
          <div className="relative overflow-hidden ">
            <img
              src={event.img}
              alt={event.title}
              className="w-full h-50 object-cover transform group-hover:scale-105 transition duration-500"
            />
            <div className="absolute top-4 right-4 flex flex-col px-3 py-2 text-center">
              <p className="text-2xl font-bold text-teal-500 px-4 py-2 bg-white">{event.date}</p>
              <p className="text-sm font-semibold text-white bg-teal-500  px-2 py-2">
                {event.month}
              </p>
            </div>
          </div>

          
          <div className="mt-4 p-3 ">
            <h3 className="text-md font-bold text-gray-900 hover:text-teal-500 uppercase">
              {event.title}
            </h3>
            <div className="flex flex-col gap-1  mt-2 text-sm text-gray-600">
              <p className="flex items-center gap-1">
                <FiMapPin className="text-teal-500" /> {event.location}
              </p>
              <p className="flex items-center gap-1">
                <FiUser className="text-teal-500" /> {event.author}
              </p>
            </div>

            
            <a
              href="#"
              className="inline-block mt-3 text-sm  font-semibold hover:underline"
            >
              VIEW DETAIL &raquo;
            </a>
          </div>
        </div>
      ))}
    </div>
</div>
    </div>
  );
};

export default Card;
