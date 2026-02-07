import React from 'react'
import { Link } from 'react-router-dom'
import Infoabout from '../component/About/Infoabout'

const Navbar = () => {
  return (
    <div className='max-w-full bg-amber-200 flex justify-around h-11'>
      
      <div className='w-1/4 flex justify-around p-2 items-center'>
        <Link to="/" className='font-bold'>
          piotoric
        </Link>
        <Link to="/engykp">
          ENGykp
        </Link>
      </div>

      <div className='w-1/4 bg-blue-300 flex justify-center items-center'>
        <Link to="/profile">
          @akash
        </Link>
      </div>

      <div className='w-1/2 bg-blue-100 flex justify-around items-center'>
        <Link to="/project">Project</Link>
        <Link to="/infoabout">InfoAbout</Link>
        <Link to="/contest">Contact</Link>
        <Link to="/boutique">Boutique</Link>
      </div>

    </div>
  )
}

export default Navbar
