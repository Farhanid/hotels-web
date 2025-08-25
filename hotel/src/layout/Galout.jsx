import React from 'react'
import Gallink from '../pages/gallery/Gallink'
import { Outlet } from 'react-router-dom'

const Galout = () => {
  return (
    <div>
        <div>
            <Gallink />
            <Outlet />
        </div>
    </div>
  )
}

export default Galout