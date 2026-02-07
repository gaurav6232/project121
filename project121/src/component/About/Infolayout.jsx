import React from 'react'

const Infolayout = () => {
  return (
    <div className='w-full h-[100vh] bg-amber-200 relative flex flex-col items-center justify-center'>
      <div className='w-full h-screen bg-cyan-700 relative flex'>
        <div className='w-[40vw] h-full bg-emerald-200 flex flex-col items-center justify-center'>
          <h1 className='w-[40vw] font-bold text-[8vw]'>Create any</h1>
          <h1  className='w-[40vw] font-bold text-[8vw] -mt-12'>Challenge!</h1>

        </div>
        <div className='w-[60vw] h-full bg-emerald-600 relative'>
          <div className='w-[27vw] h-[60vh] bg-green-500 clip-polygon-[9%_9%,_99%_0,_90%_95%,_4%_98%] rounded-4xl  absolute left-42 top-14 z-50'>
            <img className='w-full h-full object-cover rounded-4xl ' src="https://images.unsplash.com/photo-1761839257789-20147513121a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1469" alt="" />
            <div className='w-48 h-20 rounded-3xl flex items-center justify-center bg-red-700 absolute top-8 z-50 -left-10 rotate-6'>
              <h1 className='text-3xl font-semibold'>Meditate</h1>
            </div>
          </div>
          <div className='w-[25vw] h-[60vh] bg-green-500 clip-polygon-[9%_9%,_99%_0,_90%_95%,_4%_98%] rounded-4xl  absolute right-4 top-28'>
            <img className='w-full h-full object-cover rounded-4xl ' src="https://images.unsplash.com/photo-1761839256545-4268b03606c0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470" alt="" />
            <div className='w-48 h-20 rounded-3xl flex items-center justify-center bg-red-700 absolute top-2 z-50 left-50 rotate-6'>
              <h1 className='text-3xl font-semibold'>Meditate</h1>
            </div>
          </div>
          <div className='w-[27vw] h-[60vh] bg-green-500 clip-polygon-[9%_9%,_99%_0,_90%_95%,_4%_98%] rounded-4xl  absolute bottom-16 left-2 z-20'>
            <img className='w-full h-full object-cover rounded-4xl' src="https://images.unsplash.com/photo-1762376303818-04b067ce452d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870" alt="" />
            <div className='w-48 h-20 rounded-3xl flex items-center justify-center bg-red-700 absolute top-80 z-50 -left-10 rotate-6'>
              <h1 className='text-3xl font-semibold'>Exercise</h1>
            </div>
          </div>
          <div className='w-[27vw] h-[60vh] bg-green-500 clip-polygon-[9%_9%,_99%_0,_90%_95%,_4%_98%] rounded-4xl   absolute bottom-4 right-12'>
            <img className='w-full h-full object-cover rounded-4xl ' src="https://images.unsplash.com/photo-1761839257165-44f08ed617c7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=869" alt="" />
            <div className='w-48 h-20 rounded-3xl flex items-center justify-center bg-red-700 absolute top-80 z-50 -left-10 rotate-6'>
              <h1 className='text-3xl font-semibold'>Meditate</h1>
            </div>
          </div>
        </div>
      </div>




      {/* <div  className='w-full h-[100vh] bg-amber-200 relative flex flex-col items-center justify-center'>
        <div className='w-[70vw] h-48 bg-amber-400 flex'>
          <div className='w-[30vw] h-full bg-amber-50'></div>
          <div className='w-[40vw] h-full bg-amber-500'>
            <h1 className='w-[40vw] font-bold text-[5vw] -mt-5'>I Would</h1>
            <h1 className='w-[40vw] font-bold text-[5vw] -mt-12'>work with</h1>
            <h1 className='w-[40vw] font-bold text-[5vw] -mt-14'>purpose again</h1>
          </div> 
        </div>
        <div className="w-[80vw] h-48 bg-amber-400 flex flex-col items-center justify-center gap-2 relative">
        <h1 className="w-[80vw] font-bold text-[4vw] text-center -mt-8">in a heartbeat. I’ve been wowed by</h1>
         <h1 className="w-[80vw] font-bold text-[4vw] text-center -mt-12">their ability to lead me to mission-</h1>
         <h1 className="w-[80vw] font-bold text-[4vw] text-center -mt-12">focused opportunities.</h1>
        </div>

      </div> */}
         
    </div>
  )
}

export default Infolayout
