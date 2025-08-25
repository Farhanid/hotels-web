import React from 'react'
import Galthree from '../gallery/Galthree'
import Galfive from '../gallery/Galfive'

const Restaraunt = () => {
  return (
    <div>
      <div className='px-4 sm:px-8 md:px-12'>
         <div className='flex flex-col sm:flex-row flex-wrap justify-start md:px-24 gap-4'>
                            <Galthree />
                            
                            <Galfive />
                           
                        </div>
      </div>
    </div>
  )
}

export default Restaraunt