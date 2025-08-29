import React, { useContext } from 'react'
import { useState } from 'react'
import { Admincontext } from '../context/Admincontext';
import axios from 'axios'
import { toast } from 'react-toastify';
import { Doctorcontext } from '../context/Doctorcontext';

const Login_admin = () => {

    const [status,setstatus]=useState("Admin");
    const [email,Setemail]=useState('')
     const [password,Setpassword]=useState('')

     const {backendurl,setatoken}=useContext(Admincontext)
     const {setdtoken}= useContext(Doctorcontext)

     

     const onSubmithandler=async(event)=>
     {  
        

        event.preventDefault()
        
        try
        {
           if(status==='Admin')
           {
            const {data}=await axios.post(backendurl +'/api/admin/login',{email,password})
            if(data.success)
            {   localStorage.setItem('atoken',data.token)
                setatoken(data.token)
            }
            else
            {
               toast.error(data.message)
            }
           }
           else
           {
            const {data}=await axios.post(backendurl +'/api/doctor/dlogin',{email,password})
            if(data.success)
            {   localStorage.setItem('dtoken',data.dtoken)
                setdtoken(data.dtoken)
            }
            else
            {
               toast.error(data.message)
            }
           }
        }
        catch(error){
              
        }
     }




  return (
       <form onSubmit={onSubmithandler} className='flex items-center justify-center h-screen'>
      <div className='flex flex-col h-80 w-60'>
        <p className='font-semibold text-xl text-purple-400 mb-2'>
          {status} <span className='font-semibold text-xl text-purple-400'>Login</span>
        </p>

        <label className='font-normal text-sm' htmlFor="email">Email</label>
        <input onChange={(e) => Setemail(e.target.value)} value={email} className='rounded-md' type="email" id='email' />

        <label className='font-normal text-sm' htmlFor="pass">Password</label>
        <input onChange={(e) => Setpassword(e.target.value)} value={password} className='rounded-md' type="text" id='pass' />

        <button type="submit" className='p-2 bg-purple-500 text-white font-semibold rounded-md mt-3 mb-3'>Login</button>

        <div>
          {
            status === "Admin"
              ? <p className='text-sm font-light'>Doctor login <a  onClick={() => setstatus("Doctor")} className='text-blue-500 underline'>click here</a></p>
              : <p className='text-sm font-light'>Admin login <a   onClick={() => setstatus("Admin")} className='text-blue-500 underline'>click here</a></p>
          }
        </div>
      </div>
    </form>
  )
}

export default Login_admin