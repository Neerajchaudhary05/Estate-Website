import React from 'react'
import Profile1 from '../assets/Estate-images/Profile1.jpg'
import Profile2 from '../assets/Estate-images/Profile2.jpg'
import Profile3 from '../assets/Estate-images/Profile3.jpg'
import { FaStar } from "react-icons/fa";
import { motion } from "motion/react"

export const testimonialsData = [
  {
    name: "Donald Jackman",
    title: "Marketing Manager",
    image: Profile1,
    alt: "Portrait of Donald Jackman",
    rating: 5,
    text: "From the very first meeting, they understood my vision and helped me find the perfect property. Their attention to detail and commitment to client satisfaction is unmatched."
  },
  {
    name: "Richard Nelson",
    title: "UI/UX Designer",
    image: Profile2,
    alt: "Portrait of Richard Nelson",
    rating: 4,
    text: "From the very first meeting, they understood my vision and helped me find the perfect property. Their attention to detail and commitment to client satisfaction is unmatched."
  },
  {
    name: "James Washington",
    title: "Co-Founder",
    image: Profile3,
    alt: "Portrait of James Washington",
    rating: 5,
    text: "From the very first meeting, they understood my vision and helped me find the perfect property. Their attention to detail and commitment to client satisfaction is unmatched."
  }
];


const Testimonails = () => {
  return (
    <motion.div

      initial={{ opacity: 0, x: 200 }}
      transition={{ duration: 1.5 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}

      className='container mx-auto py-10 lg:px-24 w-full overflow-hidden' id='Testimonails'>

      <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center '>Customer <span className='underline underline-offset-4 decoration-1 under font-light '>Testimonails</span></h1>

      <p className='text-center text-gray-500 mb-12 max-w-80 mx-auto'>Real Stories from Those Who Found Home with Us</p>

      <div className='flex flex-wrap justify-center gap-8 '>
        {testimonialsData.map((testimonail, index) => (

          <div key={index} className='max-w-[340px] border shadow-lg rounded px-8 py-12 text-center ' >
            <img className='w-20 h-20 rounded-full mx-auto mb-4' src={testimonail.image} alt={testimonail.alt} />

            <h2 className='text-xl text-gray-700 font-medium'>{testimonail.name}</h2>
            <p className='text-gray-500 mb-4 text-sm *:'>{testimonail.title}</p>
            <div className='flex justify-center gap-1 text-red-500 mb-4'>
              {Array.from({ length: testimonail.rating }, (item, index) => (
                <FaStar className='text-amber-600' key={index} />
              ))}
            </div>
            <p className='text-gray-600'>{testimonail.text}</p>
          </div>

        ))}
      </div>

    </motion.div>
  )
}

export default Testimonails