import { createContext,useState } from "react";
import axios from 'axios'
import {toast} from 'react-toastify'

export const Doctorcontext= createContext()

const DoctorcontextProvider = (props)=>
{
     
      const backendurl=import.meta.env.VITE_BACKEND_URL

      const[dtoken,setdtoken]=useState(localStorage.getItem('dtoken')?localStorage.getItem('dtoken'):'')
      const [appointments,setappointmnets]=useState([])
      const [dashdata,setdashdata]=useState(false)
      const [profiledata,setprofiledata]=useState(false)

      const getappointment=async()=>
      {
         try
         {
            const {data}=await axios.get(backendurl + '/api/doctor/appointments',{headers:{dtoken}})

            if(data.success)
            {
              setappointmnets(data.appointments)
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

      const completeappointment=async(appointmentId)=>
      {
           try
           {
               const {data}=await axios.post(backendurl  + '/api/doctor/appointment-complete',{appointmentId},{headers :{dtoken}})
               if(data.succes)
               {
                  toast.success(data.message)
                  getappointment()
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


      const cancelappointment=async(appointmentId)=>
      {
           try
           {
               const {data}=await axios.post(backendurl  + '/api/doctor/appointment-cancel',{appointmentId},{headers :{dtoken}})
               if(data.succes)
               {
                  toast.success(data.message)
                  getappointment()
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


      const getdashdata=async()=>
      {

        try
        {
             const  {data}=await axios.get(backendurl + '/api/doctor/dashboard',{headers : {dtoken}})
                 console.log(data)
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

      const getprofiledata=async()=>
      {
          try
          {
             const {data}=await axios.get(backendurl + '/api/doctor/profile',{headers :{dtoken}})
             if(data.success)
             {
                setprofiledata(data.profiledata)
                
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



      const value ={
         dtoken,setdtoken,appointments,setappointmnets,getappointment,completeappointment,cancelappointment,dashdata,setdashdata,getdashdata,
         profiledata,getprofiledata,setprofiledata,backendurl
      }

      return (
        <Doctorcontext.Provider value={value}>
            {props.children}
        </Doctorcontext.Provider>
      )
}
export default DoctorcontextProvider