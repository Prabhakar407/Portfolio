import React from 'react'

function Skills() {
  return (


    <div className=''>
      <h1 className=' text-center text-white text-3xl font-display mt-20 shadow hover:shadow-blue-800 hover:shadow-2xl'>Skills</h1>
      <div className='md:grid md:grid-cols-2 gap-5 pl-2 font-display '>
        {/* frontend items */}
        <div className='flex flex-col w-[350px] gap-3 bg-slate-800 pl-[100px] mt-6 ml-25 rounded-4xl border hover:border-slate-200 hover:scale-105
       transition transform duration-500 shadow hover:shadow-blue-800 hover:shadow-2xl'>
          <h1 className='text-white text-3xl font-semibold pt-3 pl-2 underline'>Frontend</h1>
          <div className='flex items-center'>
            <img src="/html.webp" className='w-15 h-15 transition transform duration-300 hover:scale-110  rounded-2xl ' alt="" />
            <p className='text-white '>Html</p>
          </div>
          <div className='flex items-center'>
            <img src="/css.webp" className='w-15 h-15 transition transform duration-300 hover:scale-110  rounded-2xl ' alt="" />
            <p className='text-white'>CSS</p>
          </div>
          <div className='flex items-center'>
            <img src="/javascript.webp" className='w-15 h-15 transition transform duration-300 hover:scale-110 rounded-2xl ' rounded-2xl alt="" />
            <p className='text-white'>JavaScript</p>
          </div>
          <div className='flex items-center'>
            <img src="/tailwind.webp" className='w-15 h-15 transition transform duration-300 hover:scale-110  rounded-2xl ' alt="" />
            <p className='text-white'>Tailwind CSS</p>
          </div>
          <div className='flex items-center'>
            <img src="/react.webp" className='w-15 h-15 transition transform duration-300 hover:scale-110  rounded-2xl ' alt="" />
            <p className='text-white'>React</p>
          </div>
        </div>
{/* Tools  */}
 {/* tools items       */}
        <div className='shadow hover:shadow-blue-800 hover:shadow-2xl flex flex-col w-[350px] gap-3 bg-slate-800 pl-[100px] mt-6 ml-25 rounded-4xl border hover:border-slate-200 hover:scale-105
     mb-15  transition transform duration-500'>
          <h1 className='text-white text-3xl font-semibold pt-3 pl-6 underline'>Tools</h1>
          <div className='flex items-center'>
            <img src="/git.webp" className='w-15 h-15 transition transform duration-300 hover:scale-110  rounded-2xl ' alt="" />
            <p className='text-white'>Git</p>
          </div>
          <div className='flex items-center'>
            <img src="/github.webp" className='w-15 h-15 transition transform duration-300 hover:scale-110  rounded-2xl ' alt="" />
            <p className='text-white'>Github</p>
          </div>
          <div className='flex items-center'>
            <img src="/vs-code.webp" className='w-15 h-15 transition transform duration-300 hover:scale-110 rounded-2xl ' rounded-2xl alt="" />
            <p className='text-white'>VsCode</p>
          </div>

          <div className='flex items-center'>
            <img src="/linux.webp" className='w-15 h-15 transition transform duration-300 hover:scale-110  rounded-2xl ' alt="" />
            <p className='text-white'>Linux</p>
          </div>
        </div>

        {/* language items  */}
        <div className='shadow hover:shadow-blue-800 hover:shadow-2xl flex flex-col w-[350px] gap-3 bg-slate-800 pl-[100px] mt-6 ml-25 rounded-4xl border hover:border-slate-200 hover:scale-105
       transition transform duration-500'>
          <h1 className='text-white text-3xl font-semibold pt-3 pl-1 underline'>Language</h1>
          <div className='flex items-center'>
            <img src="/java.webp" className='w-15 h-15 transition transform duration-300 hover:scale-110  rounded-2xl ' alt="" />
            <p className='text-white'>Java</p>
          </div>

          <div className='flex items-center pb-5 '>
            <img src="/javascript.webp" className='w-15 h-15 transition transform duration-300 hover:scale-110 rounded-2xl ' rounded-2xl alt="" />
            <p className='text-white'>JavaScript</p>
          </div>

        </div>


       
      </div>
    </div>
  )
}

export default Skills
