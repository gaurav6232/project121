import React from 'react'

const Browse = () => {
  return (
    <div className='w-full h-[150vh] relative flex flex-col justify-center items-center bg-[#f2e8dc]'>
      <img className='w-screen h-[150vh] absolute z-20' src="https://cdn.prod.website-files.com/67079a31e71560a787d9fcc4/6707b45e1c28f88fc781209a_noise.webp" alt="" />
      <div className='w-full h-[50vh]  flex justify-between items-center p-20'>
        <h1 className='text-[4.1vw] font-semibold leading-[90%] uppercase w-[30vw]'>We've been there. we know what it takes.</h1>
        <p className='w-96'>Lorem ipsum dolor sit amet consectetur adipisicing elit. <span className='bg-[#f0b420] p-0.5 rounded-xl'>Voluptas</span> <span  className='bg-[#b0a5f4] p-0.5 rounded-xl'>culpa</span> <span  className='bg-[#f36c5a] p-0.5 rounded-xl'>possimus</span> dolore sequi error fugiat officiis delectus soluta explicabo quaerat.</p>
      </div>
      <div className='w-full h-screen relative flex justify-center items-center bg-[#f2e8dc]'>

      
      <div className='w-md h-[80vh] flex flex-col justify-around items-center bg-red-400 absolute z-10 shadow-lg left-64 rounded-3xl -rotate-6'>
       <div className="w-56 h-64">
        <img src="https://cdn.prod.website-files.com/67079a31e71560a787d9fcc4/673cc0d695d81fca4e6b0b9e_illustration-forcompanies.svg" alt="" />
        </div>
        <p className='w-80'>Lorem ipsum elit. Recusandae assumenda modi corporis, delectus voluptatem dolorem.</p>
        <div  className='w-44 flex flex-col items-center'>
          <h3 className='text-gray-700 font-bold text-xl'>Sarah</h3>
          <h3 className='text-gray-200'>HR Manager</h3>
        </div>
        <button className='w-50 h-14 bg-blue-500 rounded-4xl'> Complete Our team</button>
      </div>

      <div className='w-md h-[80vh] flex flex-col justify-around items-center bg-green-50 absolute right-72 rounded-3xl rotate-6 top-28'>
       <div className="w-56 h-64">
        <img className="w-full h-full object-contain"src="https://cdn.prod.website-files.com/67079a31e71560a787d9fcc4/673cc0d68a1a1b4719476306_illustration-forcandidates.svg"alt="For Candidates Illustration"/>
        </div>
        <p className='w-80'>Lorem ipsum elit. Recusandae assumenda modi corporis, delectus voluptatem dolorem.</p>
        <div  className='w-44 flex flex-col items-center'>
          <h3 className='text-gray-700 font-bold text-xl'>Sarah</h3>
          <h3 className='text-gray-400'>HR Manager</h3>
        </div>
        <button className='w-50 h-14 bg-amber-400 rounded-4xl'> Complete Our team</button>
      </div>
      </div>

    </div>
  )
}

export default Browse
 