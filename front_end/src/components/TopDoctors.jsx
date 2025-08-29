import React, { useContext } from 'react'

import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext';



const TopDoctors = () => {
    const navigate=useNavigate();
    const {doctors}=useContext(AppContext)
    console.log(doctors)
  return (
    <div className='mt-10 mx-20 flex flex-col items-center'>
        <h1 className='font-semibold text-black text-2xl mt-3 text-center'>Top Doctors to Book</h1>
        <p className='text-center mt-4'>Browse through our top rated doctors</p>
        <div className=' grid grid-cols-5  gap-5 mt-4'> 
            { doctors.slice(0,10).map((item,index)=>
            (<div key={index} className='flex flex-col p-2  border-gray-500 shadow-gray-500 shadow-sm  rounded-sm'>
                 <img onClick={()=>
                    {
                        navigate(`/appointment/${item._id}`)
                    }
                 } className='h-68 w-40' src={item.image} alt="" />
                <div>
                   {item.available ?  <p className='text-green-600'>Available</p> : <p className='text-red-600'>Not Available</p> }
                    <p className='font-bold '>{item.name}</p>
                    <p  className='font-thin'>{item.speciality}</p>
                </div>
            </div>))}
        </div>
            <button onClick={()=>
                {
                    navigate('\doctors');
                    scrollTo(0,0);
                }
            }className='text-white font-semibold mt-7 rounded-md bg-purple-500 py-2 px-2 w-20 '>More</button>
        
    </div>
  )
}

export default TopDoctors