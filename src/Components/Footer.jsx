import React from 'react'
import { MdCopyright } from "react-icons/md";
import { AiTwotoneThunderbolt } from "react-icons/ai";
import { motion } from "motion/react"

const Footer = () => {
  return (
    <div className='pt-10 px-4 md:px-20 lg:px-28 bg-gray-900 w-full overflow-hidden' id='Footer'>

      <div className='container mx-auto flex flex-col md:flex-row justify-between items-center '>

        <div className='w-full md:w-1/3 mb-8 md:mb-0'>
          <h2 className='text-white text-[30px] '>

            <AiTwotoneThunderbolt className='inline' /> TrueHaven
            </h2>
          <p className='text-gray-400 mt-4'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consectetur cumque voluptatem neque et enim quae.</p>
        </div>
        <div className='text-gray-400 w-full md:w-1/5 mb-8 md:mb-0 '>
          <h3 className='text-white text-lg font-bold mb-4 '>Company</h3>
          <ul className='flex flex-col gap-2 text-gray-400'>
            <a href="#Header" className='hover:text-white'>Home</a>
            <a href="#About" className='hover:text-white'>About</a>
            <a href="#Projects" className='hover:text-white'>Projects</a>

            <a href="#" className='hover:text-white'>Privacy policy
            </a>
          </ul>
        </div>

        <div className='w-full md:w-1/3'>

          <h3 className='text-white text-lg font-bold mb-4   '>Subscribe to our newsletter</h3>

          <p className='text-gray-400 mb-4 max-w-80 '>The latest news, articles, and resources, sent to your inbox weekly.</p>
          <div className='flex gap-2'>
            <input type="email" placeholder='Enter your Email ' className='p-2 rounded bg-gray-800 text-gray-400 border border-gray-700 focus:outline-none w-full md:w-auto' />
            <button className='py-2 px-4 rounded bg-blue-500 text-white'>Subscribe</button>
          </div>

        </div>

      </div>

      <div className='flex border-t border-gray-700 py-4 mt-10 text-center justify-center text-gray-500 '>

        Copyright 2024 <MdCopyright className='mt-1' /> TrueHaven. All Rights Reserved.

      </div>

    </div>
  )
}

export default Footer