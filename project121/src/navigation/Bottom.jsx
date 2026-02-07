import React from 'react'
import { Link } from 'react-router-dom'

const Bottom = () => {
  return (
    <div className='w-full relative flex flex-col bg-[#f2e8dc]'>

      <div className='w-full h-screen relative flex'>
        <img
          className='w-screen h-screen absolute'
          src="https://cdn.prod.website-files.com/67079a31e71560a787d9fcc4/6707b45e1c28f88fc781209a_noise.webp"
          alt=""
        />

        <div className='w-[30vw] h-[60vh] ml-56 mt-32'>
          <img
            src="https://cdn.prod.website-files.com/67079a31e71560a787d9fcc4/6720fb304fc9e5207aa650cd_01_work-call-1600px-transparent.gif"
            alt=""
          />
        </div>

        <h1 className='text-8xl mt-20 font-semibold'>WORK</h1>

        <div className='w-32 h-30 bg-amber-600 mt-20'>
          <img
            src="https://cdn.prod.website-files.com/67079a31e71560a787d9fcc4/671f8d4e6862fc4943cefbc8_Static-6-yellow.gif"
            alt=""
          />
        </div>

        <div className='w-72 absolute left-1/2 top-46'>
          <h2 className='text-[10vw] leading-none'>THAT MATTERS</h2>
        </div>
      </div>

      <div className='w-[45vw] h-[30vh] absolute top-[59vh] right-30 flex flex-col justify-center items-center'>
        <Link
          to="/contact"
          className='w-80 h-15 bg-amber-100 flex justify-between items-center p-2 rounded-2xl'
        >
          <div className='w-12 h-10 rounded-xl bg-[#f0b420]'></div>
          <h3 className='text-3xl'>contact Us.</h3>
        </Link>

        <div className='w-80 h-15 bg-amber-100 flex justify-between items-center p-2 rounded-2xl mt-4'>
          <div className='w-12 h-10 rounded-xl bg-[#f0b420]'></div>
          <h3 className='text-3xl'>Message Type.</h3>
        </div>
      </div>

      <div className='w-full h-[10vh] absolute top-[90vh]'>
        <div className='max-w-full bg-amber-200 flex justify-around h-11'>

          <div className='w-1/4 flex justify-around p-2 items-center'>
            <Link to="/">piotoric</Link>
            <h3>ENGykp</h3>
          </div>

          <div className='w-1/4 flex justify-center items-center'>
            <Link to="/profile">@akash</Link>
          </div>

          <div className='w-1/2 flex justify-around items-center'>
            <Link to="/project">Project</Link>
            <Link to="/infoabout">abouts</Link>
            <Link to="/contact">contest</Link>
            <Link to="/boutique">boutique</Link>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Bottom
