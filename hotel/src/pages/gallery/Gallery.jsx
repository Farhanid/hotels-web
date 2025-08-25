import React from 'react'
import Galone from './Galone'
import Galtwo from './Galtwo'
import Galthree from './Galthree'
import Galfour from './Galfour'
import Galfive from './Galfive'
import Galsix from './Galsix'


const Gallery = () => {
  return (
    <div className=' px-4 md:px-12 py-1'>

     
          
        <div className='flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4'>
            <Galone />
            <Galtwo />
            <Galthree />
            <Galfour />
            <Galfive />
            <Galsix />
        </div>
    </div>
  )
}

export default Gallery