import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import DocFooter from '../components/DocFooter';

const Doctors = () => {
  const {speciality} =useParams();
  const {doctors}=useContext(AppContext)
  const navigate=useNavigate();

   const filteredDoctors = speciality
    ? doctors.filter(doc => doc.speciality.toLowerCase() === speciality.toLowerCase())
    : doctors;

  const handleSpecialityClick = (spec) => {
    navigate(`/doctors/${spec}`);
  };
  
  return (
    <div>
    <div className='flex mx-10  '>
      <div className='mx-20 flex flex-col w-[25%]'>
        <h3 className='p-2 text-sm font-light text-gray-600 mt-4'>
          Browse through the doctors specialist
        </h3>

        <div className='flex flex-col items-start'>
          {["General physician", "Gynecologist", "Dermatologist", "Pediatricians", "Neurologist", "Gastroenterologist"].map((spec) => (
            <button
              key={spec}
              onClick={() => handleSpecialityClick(spec)}
              className='h-30 w-50 bg-slate-100 text-center p-3 mt-3 rounded-md text-gray-400 font-medium shadow-md'
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      <div className='grid grid-cols-5 gap-5 mt-2 mx-10'>
        {filteredDoctors.map((item, index) => (
          <div key={index} className='h-80 w-50 flex flex-col pl-2 pt-5 border-gray-500 shadow-gray-500 shadow-sm rounded-sm'>
            <img
              onClick={() => navigate(`/appointment/${item._id}`)}
              className='h-68 w-40 cursor-pointer'
              src={item.image}
              alt=""
            />
            <div>
                           {item.available ?  <p className='text-green-600'>Available</p> : <p className='text-red-600'>Not Available</p> }
              <p className='font-bold'>{item.name}</p>
              <p className='font-thin'>{item.speciality}</p>
            </div>
          </div>
        ))}
      </div>
      
    </div>
    <DocFooter/>
    </div>
  );
};

export default Doctors