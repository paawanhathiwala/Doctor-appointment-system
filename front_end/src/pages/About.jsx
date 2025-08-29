import React from 'react'
import DocFooter from '../components/DocFooter'

const About = () => {
  return (
    <div className='flex flex-col '>
      <h1 className='font-semibold mt-4 text-center'>ABOUT US</h1>
      <div className='flex flex-row mt-4 mx-20'>
         <img className='h-64 w-52' src="src/assets/doctor_appoint.jpg" alt="" />
         <div className='ml-6 flex flex-col border-gray-300 border-2 justify-center' >
          <p className='font-light text-gray-500  text-sm mt-4 pl-2 pr-2'>BookDoc is a user-friendly doctor appointment booking web application designed to streamline the process of finding and scheduling medical consultations. The platform allows patients to view a curated list of doctors along with their profiles, which include qualifications, specializations, experience, and available time slots. By integrating a clean and intuitive interface, users can easily navigate through doctor details and make informed decisions when choosing healthcare providers.</p>
         <p className='font-light text-gray-500  text-sm mt-4 pl-2 pr-2'>The core functionality of BookDoc revolves around its appointment booking system. Patients can view current and upcoming weekly slots for a specific doctor, with each day displaying available time slots from 8:00 AM to 11:30 PM. Upon selecting a preferred slot, users can confirm their appointments seamlessly. The system ensures that appointments are synchronized in real-time, preventing double bookings and maintaining accuracy. </p>
         <p className='font-light text-gray-500  text-sm mt-4 pl-2 pr-2'>From a technical perspective, BookDoc is built using modern frontend technologies like React.js with Tailwind CSS for a responsive and visually appealing design. The application handles dynamic data using React’s state and context management features, enabling smooth interactions. </p>
         </div>

      </div>
      <div className='mx-20'>
        <h1 className='font-semibold mt-4 '>KEY FEATURES:-</h1>
        <ul>
          <li className='font-light text-gray-500  text-sm mt-4 pl-2 pr-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex neque necessitatibus rem nobis placeat blanditiis?
          </li>
          <li className='font-light text-gray-500  text-sm mt-2 pl-2 pr-2'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repellat, quasi!</li>
          <li className='font-light text-gray-500  text-sm mt-2 pl-2 pr-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid tempora laborum quas omnis voluptas nesciunt in dolores deserunt asperiores modi.</li>
          <li className='font-light text-gray-500  text-sm mt-2 pl-2 pr-2'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deleniti ipsam sit obcaecati!</li>
          <li className='font-light text-gray-500  text-sm mt-2 pl-2 pr-2'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptatum ullam perferendis inventore itaque.</li>
          <li className='font-light text-gray-500  text-sm mt-2 pl-2 pr-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum sequi deserunt ipsa doloribus. Ex, excepturi.</li>
          <li className='font-light text-gray-500  text-sm mt-2 pl-2 pr-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque ea doloribus repudiandae.</li>
          <li className='font-light text-gray-500  text-sm mt-2 pl-2 pr-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis temporibus perspiciatis nulla veritatis.</li>
          <li className='font-light text-gray-500  text-sm mt-2 pl-2 pr-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae vero molestias aut facere cumque.</li>
          <li className='font-light text-gray-500  text-sm mt-2 pl-2 pr-2'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minima quasi animi cumque?</li>        
          </ul>

      </div>
      <DocFooter/>
    </div>
  )
}

export default About