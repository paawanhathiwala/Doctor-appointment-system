import React, { useState,useContext,useEffect } from 'react'
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import {toast} from 'react-toastify'


const Login = () => {
  const [page,setpage]=useState("SignUp");
  const [SignUpdetails,setSignUpdetails]=useState({name :"",email:"",password:"",confirm_password:""});
  const [logindetails,setlogindetail]=useState({email:"",password:""});
  const {token , settoken,backendurl}=useContext(AppContext);
  const navigate=useNavigate();

  const details=(event)=>
  {   
    const fdetails={...SignUpdetails}
      fdetails[event.target.name] =event.target.value
      setSignUpdetails(fdetails)
      
  }

  const ldetails=(event)=>
  {
            const fdetails={...logindetails}
      fdetails[event.target.name] =event.target.value
      setlogindetail(fdetails)
      
  }
  useEffect(() => {
  if (token) {
    navigate('/');
  }
}, [token]);

const onSubmithandler=async(event)=>
{
    try
    {     event.preventDefault()
         if(page==='SignUp')
         {
             const {data}=await axios.post(backendurl + '/api/user/register',SignUpdetails)
             if(data.success)
             {
                localStorage.setItem('token',data.token)
                settoken(data.token)

             }
             else
             {
                toast.error(data.message)
             }
         }
         else
         {
           const {data}=await axios.post(backendurl + '/api/user/login',logindetails)
             if(data.success)
             {
                localStorage.setItem('token',data.token)
                settoken(data.token)

             }
             else
             {
              toast.error(data.message)

             }
         }
         
    }
    catch(error)
    {
                       toast.error(error.message)
    }
}


  


  return (
    <div className='flex  items-center justify-center mt-20'>
    <div className=' w-80'>
      {
        page=="SignUp" ? <div className='border-gray-200 border-2 shadow-md p-2 rounded-md'>
          <h1 className='text-2xl  font-semibold mt-3'>Create Account</h1>
      <p className='font-light mt-1 text-sm'>Please signup to book appointment</p>
      <form  onSubmit={onSubmithandler} className=' flex flex-col justify-evenly'>
         <label className='font-normal text-gray-500 ' htmlFor='fname'>Fullname</label>
         <br />
         <input onChange={details} name='name'    value={SignUpdetails.name} type="text" id='fname' />
           <br/>
          <label className='font-normal text-gray-500 ' htmlFor="email">Email</label>
          <br />
         <input type='email' onChange={details} name='email'    value={SignUpdetails.email} id='email' />
           <br />
        <label className='font-normal text-gray-500 ' htmlFor="pass">Password</label>
        <br />
         <input type="text" id='pass' onChange={details} name='password'    value={SignUpdetails.password}   />
         <br />
        <label className='font-normal text-gray-500 ' htmlFor="cpass">Confirm Password</label>
        <br />
         <input type="text" id='cpass' onChange={details} name='confirm_password'    value={SignUpdetails.confirm_password}   />

           <br />
         <button  type='submit' className='text-white font-semibold mt-7 rounded-md bg-purple-500 py-2 px-2 mt--2'  >Create account</button>
      </form>
      <p className='font-light mt-1 text-sm' >Already have an account <a className='underline-offset-1 text-blue-500'onClick={()=>{setpage("login")}}>login here</a></p>
      </div> : <div className='border-gray-200 border-2 shadow-md p-2 rounded-md'>
        <h1 className='text-2xl  font-semibold mt-3'>Login</h1>
      <p className='font-light mt-1 text-sm'>Please login to  book appointment</p>
      <form  onSubmit={onSubmithandler} className=' flex flex-col justify-evenly' action="">
          <label className='font-normal text-gray-500 ' htmlFor="email">Email</label>
          <br />
         <input  type='email' onChange={ldetails} name='email'    value={logindetails.email} id='email' />
           <br />
        <label  className='font-normal text-gray-500 ' htmlFor="pass">Password</label>
        <br />
         <input type="text" id='pass' onChange={ldetails} name='password'    value={logindetails.password}   />

        

         <button  className='text-white font-semibold mt-7 rounded-md bg-purple-500 py-2 px-2 mt--2' type='submit'   >Login</button>
      </form>
      <p className='font-light mt-1 text-sm'>Don't  have an account <a className='underline-offset-1 text-blue-500' onClick={()=>{setpage("SignUp")}}>SignUp here</a></p>
      </div>
      }
      </div>
      </div>
  )
}

export default Login