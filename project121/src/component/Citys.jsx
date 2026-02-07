import React from 'react'
import mig1 from '../files/mig001.webp' 

const Citys = () => {
  return (
    <div className='w-full h-screen relative flex flex-col justify-between overflow-hidden'>
        <div className='w-full h-[100vh] bg-gradient-to-b from-yellow-400 via-green-400 to-white absolute inset-0'>
          {/* <img className='object-cover w-full h-full' src="https://api.pictoric.com.ua/uploads/large_Main_one_project_photo_01_01_19637ec4b4.jpg" alt="" /> */}
        </div>
        <div className='w-full h-54   absolute z-40'>
          <h1 className='text-[5vw] font-medium ml-50 mt-5'>GEN-Z</h1>
          <h1 className='text-[7vw] font-bold -mt-8 ml-60  '> <span className='bg-amber-400 h-14'>trusts</span> quieter</h1>
        </div>
        <div className='w-[42vw] h-[60vh]  absolute right-0 top-64 z-10'>
          <h1 className='text-[5vw] font-serif'>Platform</h1>

          <div className='w-[30vw] h-[15vh] bg-green-400 rounded-3xl flex items-center'>
            <p>I've been super happy with my Alex Mill cardigans - recommend!</p>
          </div>
         <div className='w-[20vw] h-[12vh] flex items-center justify-center bg-green-100 rounded-full mt-20 [clip-path:polygon(31%_74%,31%_21%,93%_20%,93%_79%,33%_81%,20%_87%)]'>
            <p className='ml-10'>you have in mind?</p>
         </div>
          
        </div>
        <div className='w-[35vw] h-[60vh]  absolute left-0 top-64'>
          <h1 className='text-[5vw] font-serif -mt-5'>Social</h1>

          <div className='w-[26vw] h-[15vh] bg-green-400 rounded-3xl -mt-10 flex justify-center items-center p-10'>
            <p>Looking for a solid cardigan, been struggling to find 'the one' for months. Any suggestions?</p>
          </div>
          <div className='w-[30vw] h-[15vh] bg-green-400 rounded-3xl mt-10 ml-20 flex justify-center items-center p-10'>
            <p>Just got this one from Zara. Went down a size for a more slim fit.</p>
          </div>
         <div className='w-[28vw] h-[12vh] flex items-center justify-center bg-green-400 rounded-full mt-20 [clip-path:polygon(31%_74%,31%_21%,93%_20%,93%_79%,33%_81%,20%_87%)] rotate-180'>
           <h1 className='rotate-180 ml-20'> COS knits are worth the investment.</h1>
         </div>
        </div>
        <div className='w-[25vw] h-[70vh] rounded-full overflow-hidden  top-40 left-1/3 absolute'>
        <img className='w-full h-full object-cover'src={mig1} alt="" />
        </div>
        {/* <div className='w-full h-[15vh]  flex  justify-between items-center bottom-0 relative top-[85vh]'>
          <div className='w-[45vw] h-full bg-red-300 [clip-path:polygon(0%_0%,_94%_0,_95%_55%,_100%_100%,_0%_100%)]'></div>
           <div className='w-46 h-46  rounded-l-full rounded-r-full mb-16 [clip-path:polygon(30%_0%,_70%_0%,_100%_30%,_100%_70%,_70%_100%,_30%_100%,_0%_70%,_0%_30%)] absolute left-[42vw]'></div>
          <div className='w-[46vw] h-full bg-amber-200 [clip-path:polygon(4%_0,_100%_0%,_100%_100%,_0_100%,_4%_52%)]'></div>
        </div> */}
       
    </div>
  )
}

export default Citys
