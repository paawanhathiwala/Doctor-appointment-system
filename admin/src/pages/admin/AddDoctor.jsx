import axios from 'axios';
import React, { useContext, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { Admincontext } from '../../context/Admincontext';

const AddDoctor = () => {
      
  const[image,setimage]=useState(false)

  const {atoken,backendurl}=useContext(Admincontext)

  const[formData,setformData]=useState({
          name: '',
        email:'',
        image: '',
        password: '',
        speciality: 'General Physician',
        degree: '',
        experience:'1 Year',
        about:'',

        fees:'',
        address : {line1 :'' ,line2 : ""},
  })

  const changeformData=(event)=>
  {
     const { name, value } = event.target;

  if (name === 'line1' || name === 'line2') {
    setformData((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        [name]: value,
      },
    }));
  } else {
    setformData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
  }

   const onsubmithandler= async(event)=>
   {   event.preventDefault()

        

       try
       {
            if(!image)
       {
          return toast.error('image not uploaded')
       }
             const fd = new FormData();

  // Append scalar fields
  fd.append('name', formData.name);
  fd.append('email', formData.email);
  fd.append('password', formData.password);
  fd.append('speciality', formData.speciality);
  fd.append('degree', formData.degree);
  fd.append('experience', formData.experience);
  fd.append('about', formData.about);
  fd.append('fees', formData.fees);
  fd.append('image', image);

  // Append nested address fields
  fd.append('address', JSON.stringify({line1:formData.address.line1,line2:formData.address.line2}))

    

    const {data}=await axios.post(backendurl +'/api/admin/add-doctor',fd,{headers:{atoken}})

        if(data.success)
        {
           toast.success(data.message)
           setimage(false)
           setformData({
          name: '',
          email:'',
          image: '',
          password: '',
          speciality: 'General Physician',
           degree: '',
           experience:'1 Year',
           about:'',

           fees:'',
           address : {line1 :'' ,line2 : ""},
  })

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

  return   (
    <div className='mx-6 mt-4'> 
        <p className='text-lg font-semibold p-2  '>Add Doctor</p>
       <form onSubmit={onsubmithandler} className='flex flex-col gap-2'>
         <div className='flex gap-2 items-center'>
            <label htmlFor="img"><img className=' h-16 w-16  rounded-full' src={image ?URL.createObjectURL(image) : '/src/assets/userimg.jpg'} alt="" /></label>
             <input type='file' id='img' hidden onChange={(e)=> setimage(e.target.files[0])} />
           
            <div className='flex flex-col '>
              <p>Upload  Doctor</p>
              <p>Picture</p>
              
            </div>
            
         </div>
         <div className='flex gap-10'>
                   <div className='flex flex-col gap-2'>
          <label htmlFor='name'>Doctor name</label>

          <input type='text'name='name' onChange={changeformData} value={formData.name} id='name'></input>

          <label htmlFor='email'>Docotor email</label>
          <input type='email' onChange={changeformData} value={formData.email} name='email' id='email'></input>

          <label htmlFor='pass'>Docotor Password</label>
          <input type='text' onChange={changeformData}  value={formData.password} name='password'id='pass'></input>
            <label htmlFor='exp'>Experience</label>
<select name="experience" id="exp" value={formData.experience}  onChange={changeformData}>
  <option value="1 Year">1 Year</option>
  <option value="2 Year">2 Year</option>
  <option value="3 Year">3 Year</option>
  <option value="4 Year">4 Year</option>
  <option value="5 Year">5 Year</option>
  <option value="6 Year">6 Year</option>
  <option value="7 Year">7 Year</option>
  <option value="8 Year">8 Year</option>
  <option value="9 Year">9 Year</option>
  <option value="10 Year">10 Year</option>
</select>

          <label htmlFor='fees'>Fees</label>
          <input type='text' onChange={changeformData} name='fees' value={formData.fees }id='fees'></input>
         </div>

         <div className='flex flex-col  gap-2'>
            <label htmlFor='spe'>Speciality</label>
<select name="speciality" id="spe" value={formData.speciality} onChange={changeformData}>
  <option value="General Physician">General Physician</option>
  <option value="Gynecologist">Gynecologist</option>
  <option value="Dermatologist">Dermatologist</option>
  <option value="Pediatricians">Pediatricians</option>
  <option value="Neurologist">Neurologist</option>
  <option value="Gastroenterologist">Gastroenterologist</option>
</select>
            <label htmlFor='edu'>Education</label>

          <input type='text' name='degree'  onChange={changeformData}  value={formData.degree}id='edu'></input>

          <label htmlFor='add'>Address</label>

          <input type='text' name='line1'  onChange={changeformData} value={formData.address.line1} id='add' className='mb-2'></input>
          <input type='text' name='line2'  onChange={changeformData} value={formData.address.line2} id='add'></input>


         </div>
         </div>

         <div className='flex flex-col'>
            <label htmlFor="about">About me</label>
            <textarea name="about" onChange={changeformData} value={formData.about} id="about"></textarea>
         </div>

         <button className='text-white font-semibold mt-7  w-32 h-10 rounded-md bg-purple-500 py-2 px-2' type='submit'> Add Docotor</button>
       </form>
    </div>
  )
}

export default AddDoctor