import React, { useContext, useState } from 'react'
import DocFooter from '../components/DocFooter'
import { AppContext } from '../context/AppContext';
import axios from 'axios'
import {toast} from 'react-toastify'


const MyProfile = () => {
   
    
  const {userData,setUserData ,token,backendurl,loaduserdata}=useContext(AppContext)
  
  

   const [isedit, setisedit]=useState(false);
   const [image,setimage]=useState(false);

   const updateprofiledata=async()=>
   {
       try
       {
          const formdata=new FormData()

          formdata.append('name',userData.name)
          formdata.append('phone',userData.phone)
          formdata.append('address',JSON.stringify(userData.address))
          formdata.append('gender',userData.gender)
          formdata.append('dob',userData.dob)

          console.log(formdata)

          image && formdata.append('image' ,image)

          const {data}=await axios.post(backendurl + '/api/user/update-profile',formdata,{headers:{token}})

         

          if(data.success)
          {
             toast.success(data.message)
             await loaduserdata()
             setisedit(false)
             setimage(false)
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


  return userData && (
    <div>
    <div className='w-72 mx-auto space-y-3'>
        { isedit ?
          <label htmlFor="image">
            <div>
              <img src={image ? URL.createObjectURL(image) : userData.image} alt="" />
              
              </div>
              <input type="file"  onChange={(e)=>setimage(e.target.files[0])} id='image' hidden />
          </label> 
          : <img src={userData.image} alt="" />
        }


       { 
         isedit ? <input type="text" value={userData.name}  onChange={e=> setUserData(prev=> ({...prev,name: e.target.value}))} /> :
         <p className='mt-3 font-light '>{userData.name}</p>
       }

       <hr className='h-0.5 w-full bg-slate-400'/>
       <div>
        <p>CONTACT INFORMATION</p>
        <div className='space-y-2'>
          <p className='font-light mt-2'>Email id:</p>
          
        
         <p>{userData.email}</p>
          
          <p className='font-light'>Phone :</p>
              { 
         isedit ? <input type="text" value={userData.phone}  onChange={e=> setUserData(prev=> ({...prev,phone: e.target.value}))} /> :
         <p>{userData.phone}</p>
              }

       <p className='font-light'> Address:</p>
       {
         isedit ? <p><input type="text" value={userData.address.line1}  onChange={e=> setUserData(prev=> ({...prev,address:{...prev.address,line1: e.target.value}}))} />
         <br />
         <input type="text" value={userData.address.line2}  onChange={e=> setUserData(prev=> ({...prev,address:{...prev.address,line2: e.target.value}}))} /></p> :
         <p>{userData.address.line1}
         <br />
         {userData.address.line2}</p>
       }

        </div>
       </div>

       <div>
        <p>BASIC INFORMATION</p>
        <div className='space-y-2'>
          <p className='font-light'>Gender : </p>
          {
                      isedit ? <select value={userData.gender}  onChange={e=> setUserData(prev=> ({...prev,gender: e.target.value}))} >
                        <option value="Select Gender">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select> :
         <p>{userData.gender}</p>
          }

          <p className='font-light' >Birthday: </p>
          {
                      isedit ? <input type="date" value={userData.dob}  onChange={e=> setUserData(prev=> ({...prev,dob: e.target.value}))} />  :
         <p>{userData.dob}</p>
          }
          
        </div>

       </div>
       <div>
        {
           isedit ? <button className='border-2 border-gray-400 shadow-md rounded-md p-2' onClick={updateprofiledata}>Save Information</button>: <button className='border-2 border-gray-400 shadow-md rounded-md p-2' onClick={()=>{setisedit(true)}}>Edit Profile</button>
        }
       </div>
       
    </div>
     <DocFooter />
    </div>
  )
}

export default MyProfile