import React, { useContext, useEffect } from 'react'
import { Doctorcontext } from '../../context/Doctorcontext'

const DoctorAppointment = () => {
  
    const {appointments,setappointmnets,getappointment,dtoken,completeappointment,cancelappointment}=useContext(Doctorcontext)

    function calculateAge(dob) {
  const birthDate = new Date(dob); 
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const hasBirthdayPassed =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());



  return age;
}

    useEffect(
        ()=>
        {
            if(dtoken)
            {
                getappointment()
                
            }
        },[dtoken]
    )



  return (
           <div className='max-h-screen overflow-y-auto  scrollbar-hide'>
          <p>All Appointments</p>
          <div className='h-full  bg-slate-200'>
            <div  className='grid grid-cols-7 w-11/12 ml-10 mt-8'>
              <p>#</p>
              <p>Patient</p>
              <p>Age</p>
              <p>Date & Time</p>
              <p>Payment</p>
              <p>Fees</p>
              <p>Actions</p>
            </div>
            <div >
              {
                  appointments.reverse().map((item,index)=>
                  (
                     <div className='grid grid-cols-7 w-11/12 ml-10 space-y-3 items-center ' key={index}>
                         <p className='mt-4'>{index+1}</p>
                         <div className='flex items-start'>
                          <img className='mt-3 rounded-full h-14 w-14 ' src={item.userData.image} alt="" />
                          <p className='mt-5'>{item.userData.name}</p>
                         </div>
                         <p>{calculateAge(item.userData.dob)}</p>
                         <p className=''>{item.slotDate},{item.slotTime}</p>
                          
                          <p className='mt-5'>{item.payment ? 'Online' : 'Cash'}</p>
                         
                         <p>{item.docdata.fees}</p>
                         {
                            item.cancelled ? <p>Cancelled</p> : item.iscompleted ? <p>Completed</p>
                            :<div className='flex flex-row gap-x-4'> 
                           
                             <img  onClick={ ()=>cancelappointment(item._id)} className='rounded full h-5 w-5' src="/src/assets/images.png" alt="" />
                             <img  onClick={ ()=>completeappointment(item._id)} className='rounded full h-5 w-5' src="/src/assets/check.png" alt="" />
                             
                         </div>

                         }
                         
                     </div>
                  ))
                

                  
              }


            </div>
          </div>

       </div>
  )
}

export default DoctorAppointment