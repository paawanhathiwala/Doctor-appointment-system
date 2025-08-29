import React from 'react'



const Header = () => {
  return (
    <div className=' mx-20 bg-slate-500 flex items-center w-fit justify-between rounded-sm'>
        <div className='w-1/3 px-1 flex flex-col items-center my-auto  py-10 ml-5  '>
            <h2 className='text-5xl font-bold text-white '>Your Health ,Our Responsibility</h2>
            <p className='text-white text-left mt-10  '>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Temporibus doloremque sit magni iusto eum voluptatibus vitae, nobis enim recusandae distinctio beatae ut cumque accusantium sequi adipisci nam similique cupiditate</p>
            <button className='text-white font-semibold mt-7 rounded-md bg-purple-500 py-2 px-2'> <a href='#speciality'> Book Appointment</a></button>
        </div>
        <div className='my-4 mx-4 rounded-md '>
            <img src='src/assets/heroimg.jpg'></img>
        </div>
    </div>
  )
}

export default Header