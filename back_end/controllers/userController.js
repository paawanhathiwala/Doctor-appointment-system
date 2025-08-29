import  validator from 'validator'
import bcrypt from 'bcrypt'
import userModel from '../models/userModel.js'
import jwt from 'jsonwebtoken'
import 'dotenv/config'
import {v2 as cloudinary} from 'cloudinary'
import doctorModel from '../models/docoterModel.js'
import appointmentModel from '../models/appointmentModel.js'
import razorpay from 'razorpay'

const registerUser=async(req,res)=>
{
    try
    {
         const {name,email,password,confirm_password}=req.body
         if(!name || !password || ! email|| !confirm_password)
         {
            return res.json({success:false,message:"Missing  details"})
         }

         if(!validator.isEmail(email))
         {
            return res.json({success:false,message:"enter a valid email"})
         }


         if(password.length <8 )
         {
            return res.json({success:false ,message :"enter  a strong password"})
         }

         if(password !==confirm_password)
         {
            return res.json({success:false,message:"confirm password doesnt match"})
         }

         const  salt =await bcrypt.genSalt(10)
         const hashedpassword=await bcrypt.hash(password,salt)

         const userData={
            name,email,password:hashedpassword
         }

         const newuser = new userModel(userData)

         const  user=await newuser.save()


         const token=jwt.sign({id:user._id}, process.env.JWT_SECRET)

         res.json({success:true, token})




    } 
    catch(error)
    {
            res.json({success:false, message:error.message})
    }
}


const loginUser=async(req,res)=>
{  

    try
    {
       const  {email,password}=req.body
    const  user =await userModel.findOne({email})

    if(!user)
    {
       return  res.json({success:false ,message:'user not found'})
    }

    const  isMatch = await bcrypt.compare(password,user.password)

    if(isMatch)
    {
        const  token =jwt.sign({id:user._id },process.env.JWT_SECRET) 
        res.json({success:true,token})
    }
    else
    {
       return   res.json({success:false ,message:'Invalid credentials'})
    }
    }
    catch(error)
    {
          res.json({success:false, message:error.message})
    }
    
}


const getProfile=async(req,res)=>
{
    try
    {
       const userid = req.userid

       


       const userData=await userModel.findById(userid).select('-password')
       res.json({success:true,userData})
    }
    catch(error)
    {
        res.json({success:false,message:error.message})
    }
}


const updateprofile=async(req,res)=>
{
    try
    {
          const{  name,phone,address,dob,gender}=req.body
          const userid = req.userid

          const imagefile=req.file

          if(!name || !phone || !dob || !gender)
          {
             return res.json({success : false , message : " data missing"})
          }


          await userModel.findByIdAndUpdate(userid ,{name,phone,address:JSON.parse(address),dob,gender})

          if(imagefile)
          {
               const imageupload=await cloudinary.uploader.upload(imagefile.path,{resource_type:'image'})
               const imgurl= imageupload.secure_url

               await userModel.findByIdAndUpdate(userid,{image:imgurl})
          }


          res.json({success:true,message:"profile updated"})
    }
    catch(error)
    {
          res.json({success : false ,message:error.message})
    }
}


const bookappointment=async(req,res)=>
{
   try
   {
        const {docId , slotDate,slotTime}=req.body
    const userid=req.userid

    const  docdata=await doctorModel.findById(docId).select('-password')

    if(!docdata.available)
    {
        return res.json({success:false ,message:'doctor Not available'})
    }
      

    let slots_booked = docdata.slots_booked

    if(slots_booked[slotDate])
    {
        if(slots_booked[slotDate].includes(slotTime))
        {
          return res.json({success:false,message:'Slot not available'})
        }
        else
        {
          slots_booked[slotDate].push(slotTime)
        }
    }
    else
    {
      slots_booked[slotDate]=[]
      slots_booked[slotDate].push(slotTime)
    }

    const userData=await userModel.findById(userid).select('-password')

    delete docdata.slots_booked

    const appointmentData=
    {
        userid,docId,userData,docdata,
        amount:docdata.fees,
        slotTime,slotDate,
        date : Date.now()
    }

    const newappointment= new appointmentModel(appointmentData)
    await newappointment.save()
    await doctorModel.findByIdAndUpdate(docId,{slots_booked})

    res.json({success:true,message:'Appointment Booked'})
   }
   catch(error)
   {
       res.json({success:false,message:error.message})
   }

}


const  listappointments=async(req,res)=>
{
    try
    {
        const userid=req.userid
        const appointment=await appointmentModel.find({userid})


        res.json({success:true,appointment})
    }
    catch(error)
    {
       res.json({success:false,message:error.message})
    }
}


const cancelappointment = async(req,res)=>
{

   try
   {
        const userid=req.userid
   const {appointmentId}=req.body

   const appointdata=await appointmentModel.findById(appointmentId)

   if(appointdata.userid!==userid)
   {
      return res.json({success:false,message:'unauthorized action'})
   }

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

const razorpayInstance=new razorpay(
   {
      key_id:process.env.RAZORPAY_KEY_ID,
      key_secret:process.env.RAZORPAY_KEY_SECRET
   }
)

const paymentrazorpay=async(req,res)=>
{
   try
   {
       const {appointmentId}=req.body
       const appointmentData=await appointmentModel.findById(appointmentId)
       if(!appointmentData || appointmentData.cancelled)
       {
         return res.json({success: false,message:"Appointment Cancelled or not Found"})
       }

       const options={
         amount : appointmentData.amount *100,
         currency : process.env.CURRENCY,
         receipt : appointmentId
       }

       const order = await razorpayInstance.orders.create(options)
       res.json({success: true,order})
   }
   catch(error)
   {
      res.json({success:false,message:error.message})
   }
}

const verifyrazorpay =async(req,res)=>
{
   try
   {
        const {razorpay_order_id}=req.body
        const orderInfo =await razorpayInstance.orders.fetch(razorpay_order_id)
        if(orderInfo.status==='paid')
        {
          await appointmentModel.findByIdAndUpdate(orderInfo.receipt,{payment : true})
                  res.json({success : true ,message : " payment Successful"})
        }
        else
        {
           res.json({success :  false ,message : "payment failed"})
        }



   }
   catch(error)
   {
res.json({success:false,message:error.message})
   }
}

export {registerUser,loginUser,getProfile,updateprofile,bookappointment,listappointments,cancelappointment,paymentrazorpay,verifyrazorpay}