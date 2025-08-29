import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialitySymptoms = () => {
  return (
    <div id='speciality' className='mt-10 flex flex-col justify-center items-center '>
        <h1 className='font-semibold text-black text-2xl '>Find By Speciality</h1>
        <p className='mt-4 font-normal from-neutral-400 '>Schedule your appointment from the list  of following doctors on the basis of speciality</p>
        <div className=' flex  mt-9'>
            {
                specialityData.map((item,index)=>(
                    <Link  onClick={()=>scrollTo(0,0)}className='flex flex-col item-center justify-center' key={index} to={`/doctors/${item.speciality}`}>
                        <img  className='w-12 h-13 ml-5' src={item.image} alt=""/>
                        <p className='text-xs p-2 '>{item.speciality}</p>
                    </Link>

                ))
            }
        </div>
        
    </div>
  )
}

export default SpecialitySymptoms