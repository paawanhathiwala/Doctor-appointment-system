import { createContext,useState } from "react";
import axios from 'axios';
import {toast} from 'react-toastify'




export const Admincontext= createContext()

const AdmincontextProvider = (props)=>
{
      const[atoken,setatoken]=useState(localStorage.getItem('atoken')?localStorage.getItem('atoken'):'') ;
      const [doctors, setDoctors] = useState([]);
      const [appointments,setappointments]=useState([]);
      
      
      const backendurl =import.meta.env.VITE_BACKEND_URL
     const getalldoctors = async () => {
         try {
           
           const  {data}  = await axios.get(backendurl +'/api/admin/doctors-list', {
             headers: { atoken },
           });

           
          
           if (data.success) {
            console.log(data)
           setDoctors(data.data);
               
           }
         } catch (err) {
           console.error('Error fetching doctors:', err);
         }
       };

       

       const changeAvailibility=async(did)=>
       {
          try
          {
             const {data}=await axios.post(backendurl +'/api/admin/change-availability',{did},{headers :{atoken}})
             if(data.success)
             {
              toast.success(data.message)
              getalldoctors()
             }else
             {
              toast.error(data.message)
             }
          }
          catch(error)
          {
              toast.error(error.message)
          }
       }

       const getallappointments=async()=>
       {
           try
           {
              const {data}= await axios.get(backendurl + '/api/admin/all-appointments',{headers :{atoken}})

              if(data.success)
              {  
                 setappointments(data.appointments.reverse())
              }
           }
           catch(error)
           {
                toast.error(error.message)
           }
       }


       const cancelappoint=async(appointmentId)=>
       {
          try
          {
              const {data}=await axios.post(backendurl + '/api/admin/appointmentcancel',{appointmentId},{headers:{atoken}})
              if(data.success)
              {
                  toast.success(data.message)
                  getallappointments()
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
         atoken,setatoken,
         backendurl,doctors,getalldoctors,changeAvailibility,appointments,getallappointments,cancelappoint
      }

      return (
        <Admincontext.Provider value={value}>
            {props.children}
        </Admincontext.Provider>
      )
}
export default AdmincontextProvider