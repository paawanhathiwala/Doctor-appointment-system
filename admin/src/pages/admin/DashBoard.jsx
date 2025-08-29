import React from 'react'
import { useContext } from 'react'
import { Admincontext } from '../../context/Admincontext'
import { useEffect ,useState} from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
const DashBoard = () => {

 const {atoken,cancelappoint,backendurl}=useContext(Admincontext)
 const[dashdata,setdashdata]=useState([]);


 const getdashdata=async ()=>
       {
          try
          {
              const {data}=await axios.get(backendurl + '/api/admin/dashboard',{headers : {atoken}})
              
              if(data.success)
              {  
                  setdashdata(data.dashData)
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
 

 useEffect(()=>
{
    if(atoken)
    {
       getdashdata()
    }
},[atoken])

  return dashdata &&  (
    <div className='mt-6 ml-6'>
       <div className='flex space-x-6 min-w-96 h-28'>
         <div className='flex flex-col items-center justify-center border-2 border-gray-300 bg-purple-300 rounded-md w-36 '>
           <p className='text-2xl text-gray-400 p-2'>{dashdata.doctors}</p>
           <p  className='text-lg text-gray-400 p-2'>Doctors</p>
         </div>
         <div className='flex flex-col items-center justify-center border-2 border-gray-300 bg-purple-300 rounded-md w-36'>
           <p className='text-2xl text-gray-400 p-2'>{dashdata.appointments}</p>
           <p className='text-lg text-gray-400 p-2'>Appointments</p>
         </div>
         <div className='flex flex-col items-center justify-center border-2 border-gray-300 bg-purple-300 rounded-md w-36'>
          <p className='text-2xl text-gray-400 p-2'>{dashdata.patients}</p>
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
        <img className='rounded-full h-14 w-14' src={item.docdata?.image} alt='Doctor' />
        <div>
          <p className='font-semibold text-gray-700'>{item.docdata?.name}</p>
          <p className='text-sm text-gray-500'>{item.slotDate} at {item.slotTime}</p>
          <p className='text-sm text-gray-500'>Patient: {item.userData?.name}</p>
        </div>
      </div>
      <div>
         {
                              item.cancelled ? <p className='text-red-500 file:bg-red-300 border-red-200 p-2 rounded-md '>Cancelled</p> : item.iscompleted ? <p className='text-green-500 file:bg-green-300 border-red-200 p-2 rounded-md'> Completed</p> : <img  onClick={ ()=>cancelappoint(item._id)} className='rounded full h-5 w-5' src="/src/assets/images.png" alt="" />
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

export default DashBoard