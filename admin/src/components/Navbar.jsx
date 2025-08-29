import React, { useContext } from 'react'
import { Admincontext } from '../context/Admincontext'
import { Doctorcontext  } from '../context/Doctorcontext'
import {useNavigate} from 'react-router-dom'

const Navbar = () => {

    const {atoken,setatoken}=useContext(Admincontext)
    const {dtoken,setdtoken}=useContext(Doctorcontext)

    const navigate =useNavigate()

     const logout=()=>
    {
       navigate('/')
       atoken && setatoken('')
       atoken && localStorage.removeItem('atoken')
       dtoken && setdtoken('')
       dtoken && localStorage.removeItem('dtoken')
    }

    

    


  return (
    <div >
         
        <div className=' mx-10 flex justify-between p-4 items-center'>

            <div className='flex gap-8'>
            <img src="" alt="" />
        <p className='font-semibold text-xl text-purple-400 '>BookDoc</p>

        {
            atoken ? <p className='font-light text-xs pd-1 w-12 rounded-md border-2 border-gray-300 flex items-center justify-center'>Admin</p> : <p className='font-light text-xs pd-1 w-12 rounded-md border-2 border-gray-300 flex items-center justify-center'>Doctor</p>
        }
</div>
        
        <button onClick={logout} className='font-semibold text-white bg-purple-400 rounded-md p-2 '>Logout</button>

        </div>
        <hr  className='h-0.5 bg-slate-300'/>


    </div>
  )
}

export default Navbar