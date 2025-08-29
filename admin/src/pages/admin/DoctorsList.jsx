import React ,{ useContext, useState , useEffect}from 'react'
import { Admincontext } from '../../context/Admincontext';


const DoctorsList = () => {
  const { doctors,atoken,getalldoctors,changeAvailibility } = useContext(Admincontext);
  
  

  useEffect(() => {

    if(atoken)
    {
        getalldoctors();
    
    }
   
  },[atoken]);

  

  

  return (
      <div className='h-screen bg-slate-200 w-screen  mt-4' >
      <div className=' ml-4 '>
        <p className="text-xl font-bold mb-4 ">All Doctors</p>
        <div className="grid h-64 w-2/3 mr-20  grid-cols-4 gap-4 ">
          {doctors.map((doc) => (
            <div key={doc._id} className="p-4 border rounded shadow">
              <img className='h-40 w-34' src={doc.image} alt="" />
              <p>{doc.name}</p>
              
              <p> {doc.speciality}</p>
              <div className='flex '>
                <input type="checkbox" onChange={()=>changeAvailibility(doc._id)} checked={doc.available} />
                <p>Available</p>
              </div>
              
            </div>
          ))}
        </div>
      </div>
      </div>
    
  );
};

export default DoctorsList