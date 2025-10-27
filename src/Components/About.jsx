import React, { useContext } from 'react';
import { ImageContext } from '../App';
import Skills from './Skills';
import Education from './Education';
import Contact from './Contact';

function About() {
  const image = useContext(ImageContext);

  return (
    <div className='flex flex-col  md:gap-8 md:mt-[30px] p-4 md:space-x-10 md:ml-[30px]'>
      {/* Image Section */}
      <div className='sm:flex sm:gap-10 '>
      <div className="flex justify-center md:justify-start">
        <img
          src={image}
          className='w-[230px] h-[300px] rounded-4xl md:w-[270px] md:h-[300px] sm:w-[240px] sm:h-[280px] 
            sm:mr-[70px] sm:mt-[100px] mt-[80px] mx-auto md:mx-0 lg:ml-25 shadow-2xl  shadow-gray-100
            border hover:border-slate-200 transform transition duration-300 hover:shadow-blue-800 hover:scale-105 sm:ml-10 min-w-[230px] max-w-[270px] sm:max-w-[240px]'
          alt="Profile"
        />
      </div>

      {/* Text Section */}
      <div className='text-white flex-col sm:mt-25 md:mt-1 md:gap2'>
        <div className="text-center font-display md:text-left mt-8 md:mt-[160px]">
          <p className="text-xl text-slate-200">Hey! This is</p>
          <p className="text-3xl text-white font-semibold">Prabhakar Rajbhar</p>
          <p className="text-xl text-slate-200">Frontend Developer</p>
          <p className="text-lg text-slate-200 md:w-[500px] mx-auto md:mx-0">
            Passionate about crafting clean, responsive, and user-friendly web experiences.
          </p>
        </div>

        {/* Social Icons Section */}
        <div className='flex justify-center gap-7 mt-8 md:justify-start'>
          {/* LinkedIn Icon */}
          <a
            href="https://www.linkedin.com/in/prabhakar-rajbhar-b454811b8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            target='_blank'
            rel="noopener noreferrer"
          >
            <img
              src="/linkdin.webp"
              alt="LinkedIn"
              className='h-10 w-10 hover:scale-120 transition duration-300 rounded-2xl border hover:border-slate-200'
            />
          </a>

          {/* Leetcode Icon */}
          <a href="https://leetcode.com/u/prabhakar00/" target='_blank' rel="noopener noreferrer">
            <img
              src="/leetcode.webp"
              alt="Leetcode"
              className='h-10 w-10 hover:scale-120 transition duration-300 rounded-2xl border hover:border-slate-200 '
            />
          </a>
        </div>
      </div>
      </div>


      <Skills/>
      <Education/>
      <Contact/>
    </div>
  );
}

export default About;
