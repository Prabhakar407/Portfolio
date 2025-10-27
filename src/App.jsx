import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './Components/About'
import Skills from './Components/Skills'
import { createContext } from 'react'
import Education from './Components/Education'
import Navbar from './Components/Navbar'
import Contact from './Components/Contact'

  const ImageContext=createContext();
function App() {
  const router=createBrowserRouter([{
    path:"/",
    element:
    <div>
      <Navbar/>
      <About/>
    </div>
  },{
      path:"/skills",
    element:
    <div>
      <Navbar/>
      <Skills/>
    </div>
  },{
      path:"/education",
    element:
    <div>
      <Navbar/>
      <Education/>
    </div>
  },{
      path:"/contact",
    element:
    <div>
      <Navbar/>
      <Contact/>
    </div>
  }])


  return (
    <ImageContext.Provider value={"/profile.png"}>
  <div className='bg-[url("/background1.jpg")]  bg-cover overflow-scroll bg-center h-screen w-full'>
    <RouterProvider router={router}/>
  </div>
  </ImageContext.Provider>
  )
}

export default App
export {ImageContext}
