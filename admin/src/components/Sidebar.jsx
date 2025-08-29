import React, { useContext } from 'react'
import { Admincontext } from '../context/Admincontext'
import { NavLink } from 'react-router-dom'
import { Doctorcontext } from '../context/Doctorcontext'

const Sidebar = () => {
    const {atoken}=useContext(Admincontext)
    const {dtoken}=useContext(Doctorcontext)
  return (
    
        <>
            {
                atoken  && <div className='flex h-screen bg-slate-200 flex-col pt-6 w-60 border-r-2 border-slate-300'>
                     <ul className="flex flex-col space-y-8">
  <li className='text-center'>
    <NavLink
      to="/admin-dashboard"
      className={({ isActive }) =>
        `block font-medium text-lg p-2  ${
          isActive
            ? 'bg-purple-300 text-slate-500 border-r-2 border-purple-500'
            : 'hover:bg-gray-200'
        }`
      }
    >
      Dashboard
    </NavLink>
  </li>

  <li className='text-center'>
    <NavLink
      to="/all-appointments"
      className={({ isActive }) =>
        `block font-medium  text-lg p-2  ${
          isActive
            ? 'bg-purple-300 text-slate-500 border-r-2 border-purple-500'
            : 'hover:bg-gray-200'
        }`
      }
    >
      All Appointments
    </NavLink>
  </li>

  <li className='text-center'>
    <NavLink
      to="/add-doctor"
      className={({ isActive }) =>
        `block font-medium  text-lg p-2 ${
          isActive
            ? 'bg-purple-300 text-slate-500 border-r-2 border-purple-500'
            : 'hover:bg-gray-200'
        }`
      }
    >
      Add Doctor
    </NavLink>
  </li>

  <li className='text-center'>
    <NavLink
      to="/doctors-list"
      className={({ isActive }) =>
        `block font-medium  text-lg p-2 ${
          isActive
            ? 'bg-purple-300 text-slate-500 border-r-2 border-purple-500'
            : 'hover:bg-gray-200'
        }`
      }
    >
      Doctors List
    </NavLink>
  </li>
</ul>
                </div> 
    }

     {
                dtoken  && <div className='flex h-screen bg-slate-200 flex-col pt-6 w-60 border-r-2 border-slate-300'>
                     <ul className="flex flex-col space-y-8">
  <li className='text-center'>
    <NavLink
      to="/doctor-dashboard"
      className={({ isActive }) =>
        `block font-medium text-lg p-2  ${
          isActive
            ? 'bg-purple-300 text-slate-500 border-r-2 border-purple-500'
            : 'hover:bg-gray-200'
        }`
      }
    >
      Dashboard
    </NavLink>
  </li>

  <li className='text-center'>
    <NavLink
      to="/doctor-appointments"
      className={({ isActive }) =>
        `block font-medium  text-lg p-2  ${
          isActive
            ? 'bg-purple-300 text-slate-500 border-r-2 border-purple-500'
            : 'hover:bg-gray-200'
        }`
      }
    >
      All Appointments
    </NavLink>
  </li>

  

  <li className='text-center'>
    <NavLink
      to="/doctor-profile"
      className={({ isActive }) =>
        `block font-medium  text-lg p-2 ${
          isActive
            ? 'bg-purple-300 text-slate-500 border-r-2 border-purple-500'
            : 'hover:bg-gray-200'
        }`
      }
    >
      Profile
    </NavLink>
  </li>
</ul>
                </div> 
    }
    </>
        
    
  )
}

export default Sidebar