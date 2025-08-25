import './App.css'
import Cards from './components/cards/Cards'
import Number from './components/numbers/Number'
import Pages from './components/Pages'
import Card from './pages/card/Card'
import Big from './pages/cards/Big'
import Dup from './pages/cards/Dup'
import Circle from './pages/Circle'
import Gallery from '././pages/gallery/Gallery'
import Booking from './pages/hero/Booking'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Navbar from "./navbar/Navbar";
import Footer from './Footer'
import Resorts from '././pages/home/Resorts'
import Rooms from '././pages/home/Rooms'
import Spa from '././pages/home/Spa'
import Restaraunt from '././pages/home/Restaraunt'
import Book from './pages/book/Book'
import Gallink from './pages/gallery/Gallink'
import Hero from './hero/Hero'
import Bottom from './Bottom'


function App() {
  return (
   <>
    <Router>
<div className='overflow-hidden'>

<div className='w-full '>
  <div className='max-w-7xl mx-auto'>
     <Navbar />
   </div>
</div>
      <Hero />  
      <Booking />
      <Circle />
      <Cards />
      <Big />
      <Number />
      <div className=' w-full py-12 md:py-16 lg:pt-24 lg:pb-30 bg-[#f9f9f9]'>
          <div className='max-w-7xl mx-auto'>
           <Gallink />
           <Routes>

        <Route path="/all" element={<Gallery />} />
        <Route path="/room" element={< Rooms/>} />
        <Route path="/resl" element={<Resorts  />} />
        <Route path="/resta" element={< Restaraunt />} />
        
        <Route path="/spa" element={<Spa />} />
               
      </Routes>
</div>
   </div>     
      <Book />
      <Pages />
      <Card />
      <Footer />
      <Bottom />
      </div>
    </Router>

 

   </>
  )
}

export default App

