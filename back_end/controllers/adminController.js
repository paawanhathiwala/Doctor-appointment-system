import express from 'express'
import validator from 'validator'
import bcrypt from 'bcrypt'
import {v2 as cloudinary} from 'cloudinary'
import doctorModel from '../models/docoterModel.js'
import jwt from 'jsonwebtoken'
import appointmentModel from '../models/appointmentModel.js'
import userModel from '../models/userModel.js'

const adddoctor= async(req,res)=>
{
    try{

         const {name,email,password,speciality,degree,experience ,about,fees,address}  = req.body;

         const imageFile=req.file

         if(!name || !email || !password || !speciality  || !degree  || !experience || !about ||  !fees || ! address)
         {
            return res.json({
                success:false,message:"Missing Details"
            })
         }

         if(!validator.isEmail(email))
         {
            return res.json({success : false, message:"please enter  valid email"})
         }

         if(password.length < 8)
         {
            return res.json({success: false,message:"please enter strong password"})
         }
         

         const salt = await bcrypt.genSalt(10)

         const  hashpassword=await bcrypt.hash(password,salt)

         const imageupload =await cloudinary.uploader.upload(imageFile.path,{resource_type : "image"})
         const imageUrl=imageupload.secure_url

         const doctordata={
            name,
            email,
            image:imageUrl,
            password : hashpassword,
            speciality,
            degree,
            experience
             ,about
             ,fees
             ,address :JSON.parse(address),
             date:Date.now()
         }

      const newDoctor=new doctorModel(doctordata)
      await newDoctor.save()
      res.json({success: true, message :  " doctor added nsuccessfully "})

    }catch(error)
    {
           res.json({success: false, message :  error.message})

    }
}


const loginAdmin =(req,res)=>
{
     try
     {
        const { email,password} =req.body
        
        if(email ===process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASS)
        {
              const token =jwt.sign(email+password,process.env.JWT_SECRET)
              res.json({success:true ,token})
        }
        else
        {
            res.json({ success:  false , message :  'Invalid credentials'})
        }


     }catch(error)
     {
          res.json({success :  false, message : error.message})
     }
}

const alldoctors=async (req,res)=>
{
      try {
    const doctors = await doctorModel.find({}).select('-password');
 
    res.status(200).json({ success: true, data: doctors });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

const appointmentadmin =async (req,res)=>
{  

   try
   {
         const appointments=await appointmentModel.find({})
   res.json({success: true,appointments})

   }
   catch(error)
   {
      res.json({success:false ,message :  error.message})
   }

}

const appointmentcancel = async(req,res)=>
{

   try
   {

   const {appointmentId}=req.body

   const appointdata=await appointmentModel.findById(appointmentId)

   

   await appointmentModel.findByIdAndUpdate(appointmentId,{cancelled:true})

   const {docId,slotDate,slotTime}=appointdata

   const doctordata=await doctorModel.findById(docId)

   let slots_booked=doctordata.slots_booked

   slots_booked[slotDate]=slots_booked[slotDate].filter(e=>e!=slotTime)

   await doctorModel.findByIdAndUpdate(docId,{slots_booked})
     
   res.json({success: true, message:'Appointment Cancelled'})
     
   }
   catch(error)
   {
             res.json({success:false,message:error.message})
   }
   
}

const admindashboard=async (req,res)=>
{
    try
    {
       const doctors =await doctorModel.find({})
       const users= await userModel.find({})
       const appointments=await appointmentModel.find({})

       const dashData={
          doctors : doctors.length,
          appointments:appointments.length,
          patients: users.length,
          latestAppointments : [...appointments].reverse().slice(0,5)
       }

       res.json({success:  true ,dashData})
    }
    catch(error)
    {
           res.json({success:false,message:error.message})
    }
}

export { adddoctor,loginAdmin,alldoctors, appointmentadmin,appointmentcancel,admindashboard}