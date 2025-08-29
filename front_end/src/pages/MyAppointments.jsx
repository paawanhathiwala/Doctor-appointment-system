import React, { useContext, useEffect, useState } from 'react'
import DocFooter from '../components/DocFooter'
import { AppContext } from '../context/AppContext'
import {toast} from 'react-toastify'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'




const MyAppointments = () => {
  const {backendurl,token,getdocotrsdata}=useContext(AppContext)
  const navigate=useNavigate();

  const[appointdoctors,setappointdoctors]=useState([])

      const listmyappointments=async()=>
    {
        const {data}=await axios.get(backendurl + '/api/user/my-appointments',{headers :{token}})

        if(data.success)
        {   
            setappointdoctors(data.appointment.reverse())
        }
        else
        {
             toast.error(error.message)
        }
    }


  

   const cancelappoint= async(appointmentId)=>
   {  
    
      try
      { 
        
           const {data}=await axios.post(backendurl + '/api/user/cancel-appoint',{appointmentId},{headers :{token}})

        
              
           if(data.success)
           {
             toast.success(data.message)
             listmyappointments()
             getdocotrsdata()
             
           }
           else
           {
            toast.error(data.message)
           }
      }
      catch(error)
      {
           toast.error(error.message)
      }
   }

   const initpay=(order)=>
   {
      const  options=
      {
         key : import.meta.env.VITE_RAZORPAY_KEY_ID,
         amount : order.amount,
         currency : order.currency,
         name : 'Appointment Payment',
         order_id : order.id,

         receipt : order.receipt,
         handler : async(response)=>
         {
            try
            {
                const { data}=await axios.post(backendurl + '/api/user/verifypayment',response,{headers :{token}})
                if(data.success)
                {
                   listmyappointments()
                   navigate('/my-appointments')
                }
            }
            catch(error)
            {
               toast.error(error.message)
            }
         }
      }

      const rzp=new window.Razorpay(options)
      rzp.open()
   }

   const appointmentrazorpay=async(appointmentId)=>
   {
       try
       {
           const {data}=await axios.post(backendurl + '/api/user/payment-razorpay',{appointmentId},{headers:{token}})
           if(data.success)
           {
              initpay(data.order)
           }
       }
       catch(error)
       {

       }
   }
  
    useEffect(()=>
    {   
      if(token)
       {
          listmyappointments()
       }
        
    },[token])

  

  
  
  return (
    <div>
    <div className='mx-20 flex flex-col'>

      <p className='font-bold text-xl mt-3'>My Appointments</p>
      <div className=' flex flex-col '>
        {
          appointdoctors.map((item,index)=>
          (     

              <div key={index} className='flex flex-row items-center shadow-md justify-between w-2/3 mt-3 border-2 border-gray-400 rounded-md  '>
               <div className='h-60 w-44 '>
                  <img src={item.docdata.image} alt="" />
               </div>
               <div className='space-y-1'>
                <p className='font-normal text-xl text-gray-400'>{item.docdata.name}</p>
                <p className='font-normal text-lg text-gray-400'>{item.docdata.speciality}</p>
                <p className='font-normal text-base text-gray-400' >Address:</p>
                <p className='font-normal text-sm text-gray-400'>{item.docdata.address.line1}</p>
                <p className='font-normal text-sm text-gray-400'>{item.docdata.address.line2}</p>
                <p className='font-normal text-xs text-gray-400'><span>Date and Time : </span>{item.slotDate} | {item.slotTime}</p>
               </div>
               <div></div>
                 <div className='flex flex-col gap-2'>
                {!item.cancelled && item.payment && !item.iscompleted &&  <button className='p-2 text-green-400 border-2 border-green-300 rounded-md mr-3'>Paid</button>}
                {!item.cancelled  && !item.payment && !item.iscompleted &&  <button onClick={()=>appointmentrazorpay(item._id)} className="p-2 border-2 mr-3 text-stone-400 border-gray-300 shadow-md rounded-md hover:bg-purple-400 hover:text-white">Pay Online</button>}
                {!item.cancelled && !item.iscompleted &&  <button onClick={()=> cancelappoint(item._id)} className="p-2 border-2 mr-3 text-stone-400 border-gray-300 shadow-md rounded-md hover:bg-red-500 hover:text-white"> Cancel appointment</button>}
               {item.cancelled && !item.iscompleted &&  <button className='p-2 text-red-400 border-2 border-red-300 rounded-md mr-3 '>Appointment cancelled</button>}
               {item.iscompleted && <button className='p-2 text-green-400 border-2 border-green-300 rounded-md mr-3 '>Completed</button>} 
                 </div>

               
              
            </div>
          ))
        }
      


    </div>
          <DocFooter/>
    </div>
    </div>
  )
}

export default MyAppointments