import React from 'react'
import Galone from '../gallery/Galone'
import Galfour from '../gallery/Galfour'

const Rooms = () => {
  return (
    <div className='px-4 sm:px-8 md:px-12  '>
         <div className='flex flex-col sm:flex-row flex-wrap justify-start md:px-24 gap-4'>
                    <Galone />
                    
                    <Galfour />
                   
                </div>
    </div>
  )
}

export default Rooms