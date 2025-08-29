import React, { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import DocFooter from '../components/DocFooter'
import { toast } from 'react-toastify'
import axios from 'axios'

const Appointment = () => {
  const { docId } = useParams()
  const { doctors, backendurl, token, getdocotrsdata } = useContext(AppContext)
  const navigate = useNavigate()

  const [docSlots, setDocSlots] = useState([])
  const [slotIndex, setslotIndex] = useState(0)
  const [slotTime, setslotTime] = useState('')
  const [filterdoc, setfilterdoc] = useState([])
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
  const [docInfo, setDocInfo] = useState(null)

  const fetchDocInfo = () => {
    const doc = doctors.find(doc => doc._id === docId)
    setDocInfo(doc)
  }

  useEffect(() => {
    fetchDocInfo()
  }, [doctors, docId])

  useEffect(() => {
    getAvailableSlots()
  }, [])

  useEffect(() => {
    if (docInfo && docInfo.speciality) {
      const filteredDoctors = doctors.filter(doc =>
        doc.speciality.toLowerCase() === docInfo.speciality.toLowerCase() &&
        doc._id !== docInfo._id
      )
      setfilterdoc(filteredDoctors)
    }
  }, [docInfo, doctors])

  const bookappointment = async () => {
    if (!token) {
      toast.warn('Login to book appointment')
      return navigate('/login')
    } 

    try
    {
         const date = docSlots[slotIndex][0].datetime

         let day=date.getDate()
         let month=date.getMonth()+1
         let year =date.getFullYear()

         const slotDate=day + "_"+ month + "_" + year

         const {data}=await axios.post(backendurl +'/api/user/book-appointment',{docId,slotDate,slotTime},{headers:{token}})
         if(data.success)
         {
           toast.success(data.message)
           getdocotrsdata()
           navigate('/my-appointments')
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

  const getAvailableSlots = async () => {
  if (!docInfo) return;

  const newDocSlots = [];
  const today = new Date();

  for (let i = 0; i < 7; i++) {
    let currentDate = new Date(today);
    currentDate.setDate(today.getDate() + i);

    // Build the slot date key: e.g. "7_7_2025"
    const slotDateKey = `${currentDate.getDate()}_${currentDate.getMonth() + 1}_${currentDate.getFullYear()}`;
    const bookedSlots = docInfo?.slots_booked?.[slotDateKey] || [];

    let startTime = new Date(currentDate);
    let endTime = new Date(currentDate);
    endTime.setHours(21, 0, 0, 0); // End at 9:00 PM

    // Set proper start time
    if (i === 0) {
      const now = new Date();
      startTime.setHours(now.getHours() > 10 ? now.getHours() + 1 : 10);
      startTime.setMinutes(now.getMinutes() > 30 ? 30 : 0);
    } else {
      startTime.setHours(10, 0, 0, 0); // Start at 10:00 AM
    }

    let timeSlots = [];

    while (startTime < endTime) {
      const timeStr = startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      if (!bookedSlots.includes(timeStr)) {
        timeSlots.push({
          datetime: new Date(startTime),
          time: timeStr,
        });
      }

      startTime.setMinutes(startTime.getMinutes() + 30);
    }

    newDocSlots.push(timeSlots);
  }

  setDocSlots(newDocSlots);
};

useEffect(() => {
  if (docInfo) {
    getAvailableSlots();
  }
}, [docInfo]);




   

  return docInfo && (
    <div className='flex flex-col'>
      <div className='flex mx-20 mr-6 mt-4 gap-4 justify-center'>
        <img className='bg-purple-500 rounded-md h-60' src={docInfo.image} alt="" />
        <div className='p-2 border-2 border-gray-300 w-1/2'>
          <h1 className='font-semibold text-2xl p-2 mt-2'>{docInfo.name}</h1>
          <h4 className='text-sm mt-2'>{docInfo.degree} - {docInfo.speciality}
            <span className='text-xs border-2 border-purple-400 p-1 rounded-full ml-2'>{docInfo.experience}</span>
          </h4>
          <p className='text-xs font-semibold mt-3'>About</p>
          <p className='text-xs font-thin text-gray-800'>{docInfo.about}</p>
          <p className='mt-2 text-sm'>Appointment:
            <span className='text-sm font-semibold'> ₹{docInfo.fees}</span>
          </p>
        </div>
      </div>

      {/* Booking Slots Section */}
      <div className='flex flex-col items-center w-full mt-5'>
        <h1 className='text-lg font-medium mt-4'>Booking slots</h1>

        {/* Dates */}
        <div className="flex gap-4 overflow-x-auto mt-4 px-4">
          {docSlots.length > 0 && docSlots.map((item, index) => (
            <div
              key={index}
              onClick={() => setslotIndex(index)}
              className={`flex flex-col items-center justify-center h-24 w-14 border-2 rounded-full cursor-pointer
                ${slotIndex === index ? 'bg-purple-500 text-white' : 'bg-white text-black'}`}
            >
              <p className="text-xs font-semibold">
                {item[0] && daysOfWeek[item[0].datetime.getDay()]}
              </p>
              <p className="text-sm font-medium">
                {item[0] && item[0].datetime.getDate()}
              </p>
            </div>
          ))}
        </div>

        {/* Time Slots */}
        <div className="flex gap-3 overflow-x-auto mt-6 px-4 w-1/2">
          {docSlots.length > 0 && docSlots[slotIndex]?.map((item, index) => (
            <p
              key={index}
              onClick={() => setslotTime(item.time)}
              className={`text-sm font-light px-5 py-2 border-2 border-gray-300 rounded-full cursor-pointer 
                ${item.time === slotTime ? 'bg-purple-500 text-white' : 'bg-white text-black'}`}
            >
              {item.time}
            </p>
          ))}
        </div>

        {/* Book Button */}
        <button
          onClick={bookappointment}
          className='text-white font-semibold mt-7 rounded-md bg-purple-500 py-2 px-4'
        >
          <a href="#speciality">Book an Appointment</a>
        </button>
      </div>

      {/* Related Doctors */}
      <div className='flex flex-col items-center justify-center'>
        <h1 className='text-lg font-medium mt-8'>Related Doctors</h1>
        <p className='text-sm font-light mt-3 text-center'>Browse through other related doctors</p>
        <div className='grid grid-cols-5 gap-5 mt-8 mx-10'>
          {filterdoc.map((item, index) => (
            <div
              key={index}
              className='h-80 w-50 flex flex-col pl-2 pt-5 border-gray-500 shadow-gray-500 shadow-sm rounded-sm'
            >
              <img
                onClick={() => {
                  navigate(`/appointment/${item._id}`)
                  scrollTo(0, 0)
                }}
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

      <DocFooter />
    </div>
  )
}

  

export default Appointment