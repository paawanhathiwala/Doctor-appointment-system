import React from 'react'
import { useContext } from 'react'
import { Admincontext } from '../../context/Admincontext'
import { useEffect } from 'react'

const AllApointments = () => {
   
  const {appointments,getallappointments,atoken,cancelappoint}=useContext(Admincontext)
  function calculateAge(dob) {
  const birthDate = new Date(dob); 
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const hasBirthdayPassed =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());



  return age;
}

  useEffect(()=>
  {
    if(atoken)
    {
         getallappointments()
         console.log(appointments)
    }
   
  },[atoken])

  return (
    
       <div className='max-h-screen overflow-y-auto  scrollbar-hide'>
          <p>All Appointments</p>
          <div className='h-full  bg-slate-200'>
            <div  className='grid grid-cols-7 w-11/12 ml-10 mt-8'>
              <p>#</p>
              <p>Patient</p>
              <p>Age</p>
              <p>Date & Time</p>
              <p>Doctor</p>
              <p>Fees</p>
              <p>Actions</p>
            </div>
            <div  className='space-y-3'>
              {
                  appointments.map((item,index)=>
                  (   

                     <div className='grid grid-cols-7 w-11/12 ml-10  items-center ' key={index}>
                         <p className='mt-4'>{index+1}</p>
                         <div className='flex items-start'>
                          <img className='mt-3 rounded-full h-14 w-14 ' src={item.userData.image} alt="" />
                          <p className='mt-5'>{item.userData.name}</p>
                         </div>
                         <p>{calculateAge(item.userData.dob)}</p>
                         <p className=''>{item.slotDate},{item.slotTime}</p>
                          <div className='flex items-start'>
                          <img  className='rounded-full h-14 w-14 ' src={item.docdata.image} alt="" />
                          <p className='mt-5'>{item.docdata.name}</p>
                         </div>
                         <p>{item.docdata.fees}</p>
                         <div>
                           {
                              item.cancelled ? <p className='text-red-500 bg-red-300 border-red-200 p-2 rounded-md '>Cancelled</p> : item.iscompleted ? <p className='text-green-500 bg-green-300 border-green-200 p-2 rounded-md'> Completed</p> : <img  onClick={ ()=>cancelappoint(item._id)} className='rounded full h-5 w-5' src="/src/assets/images.png" alt="" />
                           }
                         </div>
                     </div>
                  ))
                

                  
              }


            </div>
          </div>

       </div>
    
  )
}

export default AllApointments