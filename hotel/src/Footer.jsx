
import { FaFacebookF, FaLinkedinIn, FaYoutube, FaTwitter } from 'react-icons/fa';
import img1 from './assets/fn1.jpg';
import img2 from './assets/fn2.jpg';
import img3 from './assets/fn3.jpg';
import img4 from './assets/fn4.jpg';

const Footer = () => {
    
    const menu = ["Monday - 9:00AM to 6:00PM", "Tuesday - 9:00AM to 6:00PM","Wednesday - 9:00AM to 6:00PM","Thursday - 9:00AM to 6:00PM","Friday - 9:00AM to 6:00PM","Saturday - 9:00AM to 6:00PM",
]
     const links  = ["About us", "Our Packages", "Popular Destination", "Top Destination", "Latest News", "Our Gallery"]
  return (
    <div className='bg-[#333] text-[#dadada] w-full px-4 sm:px-8 md:px-12 lg:px-20 xl:px-30 py-12 md:pt-12 lg:pb-20'>
        <div className='max-w-7xl mx-auto'>
             <div className='flex flex-col gap-4 md:flex-row space-y-6 md:space-y-0  md:mt-16'>
            <div
             
             className='space-y-4 flex-1 md:space-y-8'>

               <h1 className='font-bold text-white text-md mb-5'>ABOUT OUR MAX</h1>
                 <div className="flex w-[100px] h-[3px] overflow-hidden md:mb-7">
                    <div className="w-[40%] bg-teal-500"></div>
                    <div className="w-[10%] "></div>
                    <div className="w-[50%]"></div>
                 </div>
               
                <p className='text-[#D2D2D1] '> That this group would somehow form a family that's the way we all became the Brady Bunch. Doin' it our way. There's nothing we wont try never heard word.</p>
                <div className='flex  items-center gap-2'>
                <div className='flex gap-2 bg-gray-700  hover:bg-red-500 transition'>
                    <a href="" className='flex items-center justify-center  border border-white/40 shadow-md p-2'>
                    <FaFacebookF className='text-white ' />
                    </a>
                </div>

                 <div className='flex gap-2 bg-gray-700 hover:bg-red-500 transition'>
                    <a href="" className='flex items-center justify-center  border border-white/40 shadow-md p-2'>
                    <FaTwitter className='text-white ' />
                    </a>
                </div>

                <div className='flex gap-2 bg-gray-700 hover:bg-red-500 transition'>
                    <a href="" className='flex items-center justify-center  border border-white/40 shadow-md p-2'>
                    < FaLinkedinIn className='text-white ' />
                    </a>
                </div>

                 <div className='flex gap-2 bg-gray-700 hover:bg-red-500 transition'>
                    <a href="" className='flex items-center justify-center  border border-white/40 shadow-md p-2'>
                    < FaYoutube className='text-white ' />
                    </a>
                </div>

                </div>
            </div>
     
        
        <div className='flex flex-col md:flex-row flex-[2] gap-6'>
            <div className=''>
                 <h1 className='font-bold text-white text-md mb-5'>USEFUL LINKS</h1>
                  <div className="flex w-[100px] h-[3px] overflow-hidden md:mb-7">
                    <div className="w-[40%] bg-teal-500"></div>
                    <div className="w-[10%] "></div>
                    <div className="w-[50%] "></div>
                 </div>
                 <div className='mt-4 md:mt-0'>
                {links.map((lin,index) => (
                   <ul key={index} className='flex gap-2 space-y-10  items-center'> 
                     <span className="text-[24px]  text-white"></span>
                        <li className=' text-gray-200  body-font hover:text-teal-500 hover:transition hover:duration-800 text-sm sm:text-base md:text-md xl:text-xl leading-7'>
                          {lin}
                        </li>
                    </ul>
                ))}
                </div>

            </div>

             <div  className=''>
                  <h1 className='font-bold text-white text-md mb-5'>OPENING HOURS</h1>
                 <div className="flex w-[100px] h-[3px] overflow-hidden md:mb-7">
                    <div className="w-[40%] bg-teal-500"></div>
                    <div className="w-[10%] "></div>
                    <div className="w-[50%]"></div>
                 </div>


                  <div className='mt-4 md:mt-0'>
                {menu.map((lin,index) => (
                    <ul key={index} className='flex gap-2 space-y-10 items-center'> 
                     <span className="text-[24px]  text-white"></span>
                        <li className=' text-gray-200 body-font  hover:text-teal-500 transition hover:duration-800  text-sm sm:text-base md:text-md xl:text-xl leading-7'>
                          {lin}
                        </li>
                    </ul>
                ))}
                </div>

            </div>
</div>


            <div className='flex-1 ' 
             >
              <div>
                 <h1 className='font-bold text-white text-md mb-5'>POPULAR DESTINATION</h1>
                 <div className="flex w-[100px] h-[3px] overflow-hidden md:mb-7">
                    <div className="w-[40%] bg-teal-500"></div>
                    <div className="w-[10%] "></div>
                    <div className="w-[50%] "></div>
                 </div>
                 </div>
                 <div className='flex flex-col gap-3 mt-6'>
                  <img src={img1} alt="" className='w-36' />
                   <img src={img2} alt="" className='w-36' />
                    <img src={img3} alt="" className='w-36' />
                     <img src={img4} alt="" className='w-36' />
                 </div>
            </div>

            

            </div>





           


        </div>
    </div>
  )
}

export default Footer