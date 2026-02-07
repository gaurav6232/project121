import React from 'react';
import Navbar from '../navigation/Navbar';

const Landingpage = () => {
  return (
    <div className='relative w-full h-screen overflow-hidden'>
      

      <div className='w-screen h-[30rem] top-[8rem] rotate-[155deg] flex justify-around items-center absolute mr-32 overflow-x-auto'>
        <div className='w-[20rem] h-[20rem] rounded-full bg-amber-400'></div>
        <div className='w-[30rem] h-[30rem] rounded-full bg-amber-300'></div>
        <div className='w-[30rem] h-[30rem] rounded-full bg-amber-300'></div>
      </div>

      <div className='w-[40rem] h-[20rem] flex justify-center absolute mr-20 overflow-x-auto'>
        <div className='w-[12rem] h-[12rem] bg-amber-50 rounded-full'></div>
        <div className='w-[10rem] h-[10rem] bg-amber-50 rounded-full'></div>
        <div className='w-[14rem] h-[14rem] bg-amber-50 rounded-full'></div>
      </div>

      <div className='w-[40rem] h-[20rem] flex justify-center absolute right-0 top-96 rotate-145 overflow-x-auto'>
        <div className='w-[12rem] h-[12rem] bg-amber-300 rounded-full'></div>
        <div className='w-[10rem] h-[10rem] bg-amber-300 rounded-full flex items-center justify-center animate-spin'>
          <img src="https://pictoric.com.ua/images/icons/star-wink.webp" alt="" />
        </div>
        <div className='w-[18rem] h-[18rem] bg-amber-300 rounded-full'></div>
      </div>
  <div className='w-full h-80 top-96 relative flex flex-col justify-around items-center  overflow-hidden px-4 text-center'>
        <h1 className='text-9xl p-2'>A World where illustration Speaks Up</h1>
        <h1 className='text-3xl text-lime-500 pt-5'>A World where illustration Speaks Up</h1>
      </div>
    
    </div>
  );
};

export default Landingpage;
