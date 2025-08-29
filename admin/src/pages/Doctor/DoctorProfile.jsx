import React, { useContext, useEffect, useState } from 'react'
import { Doctorcontext } from '../../context/Doctorcontext'
import axios from 'axios'
import {toast} from 'react-toastify'



const DoctorProfile = () => {

    const {dtoken,profiledata,getprofiledata,setprofiledata,backendurl}=useContext(Doctorcontext)
    const [edit,setisedit]=useState(false)

    const updateprofile=async ()=>
    {
        try
        {
             const updatedata={
                 address : profiledata.address,
                 fees : profiledata.fees,
                 available: profiledata.available
             }

             const {data}=await axios.post (backendurl + '/api/doctor/update-profile' ,updatedata,{headers:{dtoken}})

             if(data.success)
             {
                toast.success(data.message)
                setisedit(false)
                getprofiledata()
                             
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
        if(dtoken)
        {
            getprofiledata()
            console.log(profiledata)
        }
    },[dtoken])


  return profiledata && (
  <div className='ml-4 flex flex-col space-y-6 mt-4'>
    {/* Profile Image */}
    <div>
      <img  className=' h-36 w-36 ' src={profiledata.image} alt="Profile" />
    </div>

    {/* Name and Basic Info */}
    <div className='flex flex-col space-y-4'>
      <p>{profiledata.name}</p>

      <div>
        <p>{profiledata.degree} - {profiledata.speciality}</p>
        <button>{profiledata.experience}</button>
      </div>

      {/* About Section */}
      <div>
        <p>About</p>
        <p>{profiledata.about}</p>
      </div>

      {/* Appointment Fee */}
      <p>
        Appointment fee:{" "}
        <span>
          {edit ? (
            <input
              type="number"
              onChange={(e) =>
                setprofiledata((prev) => ({
                  ...prev,
                  fees: e.target.value,
                }))
              }
              value={profiledata.fees}
            />
          ) : (
            profiledata.fees
          )}
        </span>
      </p>

      {/* Address */}
      <div>
        <p>Address:</p>
        <p>
          {edit ? (
            <>
              <input
                type="text"
                onChange={(e) =>
                  setprofiledata((prev) => ({
                    ...prev,
                    address: { ...prev.address, line1: e.target.value },
                  }))
                }
                value={profiledata.address.line1}
              />
              <br />
              <input
                type="text"
                onChange={(e) =>
                  setprofiledata((prev) => ({
                    ...prev,
                    address: { ...prev.address, line2: e.target.value },
                  }))
                }
                value={profiledata.address.line2}
              />
            </>
          ) : (
            <>
              {profiledata.address.line1}
              <br />
              {profiledata.address.line2}
            </>
          )}
        </p>
      </div>

      {/* Availability Checkbox */}
      <div>
        <input
          type="checkbox"
          checked={profiledata.available}
          onChange={() =>
            edit &&
            setprofiledata((prev) => ({
              ...prev,
              available: !prev.available,
            }))
          }
        />
        <label>Available</label>
      </div>

      {/* Edit / Save Button */}
      {edit ? (
        <button onClick={updateprofile}>Save</button>
      ) : (
        <button  className='border-2 p-2 text-sm rounded-md border-gray-300 shadow-md' onClick={() => setisedit(true)}>Edit</button>
      )}
    </div>
  </div>
)

  
}

export default DoctorProfile