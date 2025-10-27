import React, { useContext, useState } from 'react'
import { ImageContext } from '../App';
import { NavLink } from 'react-router';
import { GiHamburgerMenu } from "react-icons/gi";
function Navbar() {
  const Image = useContext(ImageContext);
  const [display, setDisplay] = useState(false)
  const handleChange = () => {
    setDisplay(display => !display)
  }
  return (
    <div className='bg-slate-800 w-full h-16 relative'>
     <div className='flex justify-between items-center'> <div>
        <img src={Image} className='h-15 w-15 rounded-2xl border hover:border-gray-500  hover:scale-110 transition transform duration-300' alt="" />
      </div>
      {/* navLinks */}
      <ul className='hidden sm:flex sm:justify-around w-[600px] '>
        <li className='text-white text-lg md:text-xl font-semibold hover:scale-110 md:hover:scale-110 hover:text-gray-400 transform transition duration-300'><NavLink to="/" className={({ isActive }) => isActive ? "underline " : ""}>About</NavLink></li>
        <li className='text-white text-lg md:text-xl font-semibold  hover:scale-110  md:hover:scale-110 hover:text-gray-400 transform transition duration-300'><NavLink to="/skills" className={({ isActive }) => isActive ? "underline " : ""}>Skills</NavLink></li>
        <li className='text-white text-lg md:text-xl font-semibold  hover:scale-110  md:hover:scale-110 hover:text-gray-400 transform transition duration-300'><NavLink to="/education" className={({ isActive }) => isActive ? "underline " : ""}>Education</NavLink></li>
        <li className='text-white text-lg md:text-xl font-semibold  hover:scale-110  md:hover:scale-110 hover:text-gray-400 transform transition duration-300'><NavLink to="/contact" className={({ isActive }) => isActive ? "underline " : ""}>Contact</NavLink></li>
      </ul>
      <div className=' hidden sm:flex items-center justify-around gap-3 mr-3'>
        <a href="https://www.linkedin.com/in/prabhakar-rajbhar-b454811b8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target='_blank' >
          <img src="/linkdin.webp" alt="" className='h-10 w-10 hover:scale-120 transition transform duration-300 rounded-2xl' /></a>
        <a href="https://leetcode.com/u/prabhakar00/">
          <img src="/leetcode.webp" alt="" className='h-10 bg-slate-900 w-10 hover:scale-120 transition transform duration-300 rounded-2xl' /></a>
      </div>
      {/* hamIcon */}
      <div className=' sm:hidden'>
        <button onClick={handleChange} className=' text-yellow-600 text-2xl mr-3 bg-slate-900 '>
          <GiHamburgerMenu />
        </button>
      </div>
      </div>

      {/* toggle button */}
       <div className={`sm:hidden absolute right-0 ${display ? 'block' : 'hidden' } `}>
    <ul className='flex flex-col space-y-3 mt-2 absolute right-0 w-[200px] h-[200px] px-18 py-6 rounded-2xl  bg-slate-900'>
        <li className='text-white text-lg md:text-xl font-semibold hover:text-xl md:hover:text-2xl hover:text-gray-400 '><NavLink to="/" className={({ isActive }) => isActive ? "underline " : ""}>About</NavLink></li>
        <li className='text-white text-lg md:text-xl font-semibold hover:text-xl md:hover:text-2xl hover:text-gray-400'><NavLink to="/skills" className={({ isActive }) => isActive ? "underline " : ""}>Skills</NavLink></li>
        <li className='text-white text-lg md:text-xl font-semibold hover:text-xl md:hover:text-2xl hover:text-gray-400'><NavLink to="/education" className={({ isActive }) => isActive ? "underline " : ""}>Education</NavLink></li>
        <li className='text-white text-lg md:text-xl font-semibold hover:text-xl md:hover:text-2xl hover:text-gray-400'><NavLink to="/contact" className={({ isActive }) => isActive ? "underline " : ""}>Contact</NavLink></li>
      </ul>
     
    </div>
    </div>
  )
}

export default Navbar
