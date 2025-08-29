import React, { useContext, useEffect } from 'react'
import { Doctorcontext } from '../../context/Doctorcontext'

const DoctorDashboard = () => {

    const {dashdata,setdashdata,getdashdata,dtoken,cancelappointment,completeappointment}=useContext(Doctorcontext)
    useEffect(()=>
    {
        if(dtoken)
        {
            getdashdata()
        }
    },[dtoken])
  return dashdata && (
       <div className='mt-6 ml-6'>
       <div className='flex space-x-6 min-w-96 h-28'>
         <div className='flex flex-col items-center justify-center border-2 border-gray-300 bg-purple-300 rounded-md w-36 '>
           <p className='text-2xl text-gray-400 p-2'>{dashdata.earnings}</p>
           <p  className='text-lg text-gray-400 p-2'>Earnings</p>
         </div>
         <div className='flex flex-col items-center justify-center border-2 border-gray-300 bg-purple-300 rounded-md w-36'>
           <p className='text-2xl text-gray-400 p-2'>{dashdata.appointment}</p>
           <p className='text-lg text-gray-400 p-2'>Appointments</p>
         </div>
         <div className='flex flex-col items-center justify-center border-2 border-gray-300 bg-purple-300 rounded-md w-36'>
          <p className='text-2xl text-gray-400 p-2'>{dashdata.pateints}</p>
          <p className='text-lg text-gray-400 p-2'>Patients</p>
         </div>
       </div>
       <div className='mt-4'>
         <p className='text-lg'>Latest Bookings</p>
         <div>
          {dashdata?.latestAppointments?.length > 0 ? (
  dashdata.latestAppointments.map((item, index) => (
    <div key={index} className='flex justify-between items-center border-2 border-gray-200 p-2 rounded-md w-80 mb-2'>
      <div className='flex items-center space-x-2'>
        <img className='rounded-full h-14 w-14' src={item.userData?.image} alt='Doctor' />
        <div>
          <p className='font-semibold text-gray-700'>{item.userData?.name}</p>
          <p className='text-sm text-gray-500'>{item.slotDate} at {item.slotTime}</p>
          
        </div>
      </div>
      <div>
                                 {
                            item.cancelled ? <p>Cancelled</p> : item.iscompleted ? <p>Completed</p>
                            :<div className='flex flex-row gap-x-4'> 
                           
                             <img  onClick={ ()=>cancelappointment(item._id)} className='rounded full h-5 w-5' src="/src/assets/images.png" alt="" />
                             <img  onClick={ ()=>completeappointment(item._id)} className='rounded full h-5 w-5' src="/src/assets/check.png" alt="" />
                             
                         </div>

                         }
                         
      </div>
    </div>
  ))
) : (
  <p className='text-gray-500'>No recent bookings.</p>
)}
         </div>
             
       </div>
    </div>
  )
}

export default DoctorDashboard