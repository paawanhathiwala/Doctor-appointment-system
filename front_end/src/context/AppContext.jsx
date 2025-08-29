import { createContext, useEffect } from "react";
import {toast} from 'react-toastify'
import { useState } from "react";
import axios from 'axios'



export const AppContext=createContext();

const AppContextProvider =(props)=>
{    
    const backendurl=import.meta.env.VITE_BACKEND_URL
    const[doctors,setDoctors]=useState([])
   
const[token, settoken]=useState(localStorage.getItem('token')? localStorage.getItem('token') :false);
    const getdocotrsdata=async()=>
    {
        try
        {
           const {data}=await axios.get(backendurl +'/api/doctor/list')
           console.log(data)
           
           if(data.success)
           {
              setDoctors(data.doctors)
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

    useEffect(
        ()=>
        {
            getdocotrsdata()
        },[]
    )

     const[userData,setUserData]=useState(false)
    const loaduserdata=async()=>
    {
        try
        {
              const {data}=await axios.get(backendurl + '/api/user/profile',{headers :{token}})
              if(data.success)
              {  
                
              setUserData(data.userData)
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
              if(token)
              {
                 loaduserdata()
              }
              else
              {
                 setUserData(false)
              }
        },[token]
    )

    
    const value=
    ({
        doctors,
        token,
        settoken,
        backendurl
        ,userData,setUserData,loaduserdata,getdocotrsdata
        

    })

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider