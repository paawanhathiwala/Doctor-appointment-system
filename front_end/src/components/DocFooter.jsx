import React from 'react'

const DocFooter = () => {
  return (
    <div>
    <div className=' mx-20 mt-10 flex justify-between items-center'>
        <div className=' w-1/3 p-2 '>
            <div className='flex flex-col '>
                <img src="" alt="" />
                <h1 className='font-bold text-purple-500 text-xl pl-5'>BookDoc</h1>
            </div>
            <div>
                <p className='p-2 text-sm font-light text-gray-600 mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Non laboriosam nam provident, cupiditate vero itaque! Amet aliquam possimus dolorem adipisci dolor minus numquam. Accusamus praesentium veritatis, provident unde voluptatibus fugiat?</p>
            </div>
        </div>
        <div >
        
            <h2 className=' text-10px font-semibold  text-black  mt-3 '>COMPANY</h2>
            <ul className=' mt-4'>
                <li className='font-light text-gray-600'>Home</li>
                <li className='font-light text-gray-600'>About Us</li>
                <li className='font-light text-gray-600'>Contact Us</li>
                <li className='font-light text-gray-600'>Privacy Policy</li>
            </ul>
        </div>
        <div>
            <h2 className=' text-10px font-semibold  text-black  mt-3 '>GET IN TOUCH</h2>
            <ul className=' mt-4'>
                <li className='font-light text-gray-600'>+917000803998</li>
                <li className='font-light text-gray-600'>paawanhathiwala314@gmail.com</li>

            </ul>

            <h2 className='text-10px font-semibold  text-black  mt-3 '>SOCIAL LINK</h2>
            <div><img src="" alt="" /><img src="" alt="" /><img src="" alt="" /></div>
        </div>

    </div>
        <hr className='bg-slate-600 h-0.5 mt-4'/>
    <div className='bg-slate-500 text-white text-center font-semibold p-2'><p>Made By Paawan</p></div>
    </div>
  )
}

export default DocFooter 