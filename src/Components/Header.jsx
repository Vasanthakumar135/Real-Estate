import React from 'react'
import Navbar from './Navbar'
import headerImg from '../assets/header_img.png'

const Header = () => {
  return (
    <div className='min-h-screen bg-cover mb-4 bg-center flex
    items-center w-full overflow-hidden' style=
    {{backgroundImage:`url(${headerImg})`}} id='Header'>
        <Navbar/>


        <div className='container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white'>
            <h2 className='text-5xl sm:text-6xl md:text-[82px] inline-block
            max-w-3xl font-semibold pt-20'>Explore homes that fit your Dreams</h2>


            <div className='space-x-6 mt-16'>
                <a href="#Projects" className='border-2 border-white rounded px-6 py-3 
                font-semibold hover:text-black hover:bg-white'>Projects</a>
                
                <a href="#Contact" className='border-2 border-white rounded px-6 py-3 
                font-semibold hover:text-black hover:bg-blue-500'>Contact Us</a>
            </div>
        </div>
        
    </div>
  )
}

export default Header