import React from 'react'

function Education() {
  return ( <div>
    <h1 className='text-white mt-10 text-center font-display text-3xl font-semibold underline shadow hover:shadow-blue-800 hover:shadow-2xl'> Education Qualification</h1>
    <div className='flex-col ml-15 grid md:grid-cols-2 gap-7 font-display  mb-3'>

      {/* Btech  */}
      <div className='bg-slate-900  max-w-100  mt-10 transition transform duration-300 md:h-[220px]
      md:ml-10 hover:scale-105 rounded-3xl border hover:border-blue-900 shadow-blue-900 hover:shadow-2xl'>
         <div className='h-[160px] flex gap-7 pt-5'>
          <img src="JSS logo.webp" className='w-15 h-13 pl-2 ' alt="" />
          <div className='text-gray-300'>
            <h1 className='text-white font-semibold '>Bachelor of Technology (B.Tech)</h1>
            <h2> (Information Technology)</h2>
            <p>JSS Academy of Technical Education</p>
            <p> AKTU Board:  2023 - 2026</p>
            <p className="text-gray-200">Grade- <span className='font-semibold text-white'> 75.2%</span></p>
          </div>
          </div>
          </div>
      
      {/* Diploma  */}

        <div className='bg-slate-900  max-w-100  mt-10  md:h-[220px] transition transform duration-300 hover:scale-105 rounded-3xl border hover:border-blue-900 shadow-blue-900 hover:shadow-2xl'>
         <div className='h-[160px] flex gap-7 pt-5'>
          <img src="up.webp" className='w-15 h-13 pl-2 ' alt="" />
          <div className='text-gray-300'>
            <h1 className='text-white font-semibold '>Diploma in Mechanical Engineering</h1>
            <h2>(Production)</h2>
            <p>Govt. Polytechnic Bareilly</p>
            <p>BTEUP Board:  2020-2023</p>
            <p className="text-gray-200">Grade- <span className='font-semibold text-white'>74%</span></p>
          </div>
          </div>
          </div>

          {/* Intermediate  */}
          <div className='bg-slate-900  max-w-100  md:ml-10 mt-10  transition transform duration-300 hover:scale-105 rounded-3xl border hover:border-blue-900 shadow-blue-900 hover:shadow-2xl'>
         <div className='h-[140px] flex gap-7 pt-5 '>
          <img src="dc.jpeg" className='w-15 h-13 pl-2' alt="" />
          <div className='text-gray-300'>
            <h1 className='text-white font-semibold '>Intermediate </h1>
            
            <p>D.C.Lewis Memorial School</p>
            <p> ISC Board: 2018 - 2020</p>
            <p className="text-gray-200">Grade- <span className='font-semibold text-white'>79.5%</span></p>
          </div>
          </div>
          </div>

          {/* High School  */}
           <div className='bg-slate-900  max-w-100  mt-10  transition transform duration-300 hover:scale-105  rounded-3xl border hover:border-blue-900 shadow-blue-900 hover:shadow-2xl'>
         <div className='h-[140px] flex gap-7 pt-5'>
          <img src="dc.jpeg" className='w-15 h-13 pl-2' alt="" />
          <div className='text-gray-300'>
            <h1 className='text-white font-semibold '>High School</h1>
            
            <p>D.C.Lewis Memorial School</p>
            <p> ICSE Board: 2016 - 2018</p>
            <p className="text-gray-200">Grade- <span className='font-semibold text-white'>78%</span></p>
          </div>
          </div>
          </div>
    </div>
    </div>
  )
}

export default Education
