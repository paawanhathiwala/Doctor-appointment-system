import React, { useContext, useState } from 'react'
import { NavLink, useNavigate} from 'react-router-dom'
import { AppContext } from '../context/AppContext';

const Navbar = () => {

  const navigate=useNavigate();
   

  const {token , settoken,userData}=useContext(AppContext)




  const logout =()=>
  {  

     settoken(false)
     localStorage.removeItem('token')
     navigate('/')
  }


   

 
 
   

  return (
    <div className=' mx-20 flex items-center justify-between text-sm py-4 mb-5 border-b-2 border-b-slate-500'>
      <img></img>
      <ul className='hidden md:flex items-start gap-5 font-medium'>
         <NavLink to='/'>
           <li>Home</li>
           <hr className=' border-none outline-none h-0.5 bg-purple-600 w-3/5   m-auto hidden'/>
         </NavLink>
        <NavLink to='/doctors'>
           <li>ALL Doctors</li>
           <hr className= ' border-none outline-none h-0.5 bg-purple-600 w-3/5 m-auto hidden'/>
        </NavLink >
                 <NavLink to='/about'>
           <li>About</li>
           <hr className=' border-none outline-none h-0.5bg-purple-600 w-3/5 m-auto hidden'/>
         </NavLink>
                  <NavLink to='/contact'>
           <li>Contact</li>
           <hr className=' border-none outline-none h-0.5 bg-purple-600 w-3/5 m-auto hidden'/>
         </NavLink>

      </ul>
      <div className='flex items-center'>
        {

          token ? 
        <div className='flex items-center gap-2 cursor-pointer  group relative'>
            <img className='w-8 rounded-full' src={userData.image?userData.image:'src/assets/upload_area.jpg'}></img>
            <p className='w-2.5 '>{userData.name}</p>
                 
            <div className=' absolute top-0 right-0 pt-14 hidden text-gray-600 group-hover:block' >
              <div className='flex flex-col gap-4'>
              <p onClick={()=>{navigate('/my-profile')}}>Myprofile</p>
              <p onClick={()=>{navigate('/my-appointments')}}>MyAppointments</p>
              <p onClick={logout}>Logout</p>
              </div>
            </div>
        </div>
            :<button onClick={()=>
        {
           navigate('/login')
           
        }
      } className='bg-purple-400 text-white px-8 py-3 rounded-full hidden md:block font-semibold'>Create account</button>
      }
      </div>

  </div>
  )
}

export default Navbar