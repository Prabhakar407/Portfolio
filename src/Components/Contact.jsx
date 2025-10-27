import React from 'react'

function Contact() {
  return (
    <div className=' flex flex-col items-center  justify-center mt-10'>
      <h1 className='text-white font-display text-3xl font-semibold text-center'>CONTACT</h1>
      <p className='text-slate-200 text-center'>i'd love to hear from you- reach our any opportuniyies or questions!</p>
   <div className='font-display mb-10'>
    <form className='p-10 bg-slate-900 w-full max-w-sm mt-10 space-y-6 '>
      <h1 className='text-center font-display text-white text-2xl font-semibold'>Contact Me</h1>
      <input type="email"  placeholder='Enter Your Email' required
      className='p-2 bg-white rounded-xl w-75'/>
       <input type="text"  placeholder='Enter Your Name' required
      className='p-2 bg-white rounded-xl w-75'/>
       <input type="text"  placeholder='Enter Your Subject' required
      className='p-2 bg-white rounded-xl w-75'/>
     <textarea name="message" id="" rows="4" className='border border-blue-800 bg-white w-full rounded-xl' placeholder=' Type your message here..'></textarea>
   <button className='w-full py-3 bg-gradient-to-r from-purple-600 to-pink-500 rounded-xl text-center font-semibold  '> Submit</button>
    </form>
   </div>
    </div>
  )
}

export default Contact
