import doctorModel from "../models/docoterModel.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import 'dotenv/config'
import appointmentModel from "../models/appointmentModel.js"



const changeAvailability = async(req,res)=>
{
    try
    {
       const {did}=req.body
       const docdata=await doctorModel.findById(did)
       await doctorModel.findByIdAndUpdate(did,{available : !docdata.available})
       res.json({success : true ,message :'Availability changed'})
    }
    catch(error)
    {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}


const doctorList=async(req,res)=>
{
    try
    {
        const doctors=await doctorModel.find({}).select(['-password','-email'])
        res.json({success:true,doctors})
    }
    catch(error)
    {
      res.json({success:false,message:error.message})
    }
}


const logindoctor=async(req,res)=>
{
    try
    {
        const {email,password}=req.body
        const doctor =await doctorModel.findOne({email})

        if(!doctor)
        {
            return res.json({success :  false,message : 'Invalid Credentials'})
        }

        const ismatch= await bcrypt.compare(password,doctor.password)

        if(ismatch)
        {
            const dtoken=jwt.sign({id:doctor._id},process.env.JWT_SECRET)
            res.json({success :true,dtoken})
        }
        else
        {
            res.json({success : false,message :'Invalid Credentials'})
        }
    }
    catch(error)
    {
        res.json({success:false,message:error.message})
    }
}

const  appointmentDoctor=async(req,res)=>
{   

    try
    {
        const {docId}=req
     const appointments =await appointmentModel.find({docId})

     res.json({success : true ,appointments})
    }
    catch(error)
    {
        res.json({success : false,message : error.message})
    }
     
}

const appointmentcomplete =async (req,res)=>
{
    try
    {
         const {docId }=req
         const { appointmentId}=req.body

         const appointData=await appointmentModel.findById(appointmentId)

         if(appointData && appointData.docId===docId)
         {
            await appointmentModel.findByIdAndUpdate(appointmentId,{iscompleted:true})
            return res.json({success : true , message : 'Appointment Completed'})
         }
         else
         {
            return res.json({success : false , message : 'Mark Failed'})
         }
    }
    catch(error)
    {
        res.json({success : false,message : error.message})
    }
}

const appointmentcancel =async (req,res)=>
{
    try
    {
         const {docId }=req
         const { appointmentId}=req.body

         const appointData=await appointmentModel.findById(appointmentId)

         if(appointData && appointData.docId===docId)
         {
            await appointmentModel.findByIdAndUpdate(appointmentId,{cancelled:true})
            return res.json({success : true , message : 'Appointment Cancelled'})
         }
         else
         {
            return res.json({success : false , message : 'cancellation  Failed'})
         }
    }
    catch(error)
    {
        res.json({success : false,message : error.message})
    }
}

const doctordashboard = async (req,res)=>
{   
    try
    {
         const {docId}=req
    const appointments =await appointmentModel.find({docId})

    let earnings=0

    appointments.map((item)=>
    {
        if(item.iscompleted || item.payment)
        {
            earnings +=item.amount
        }
    })

    let pateints=[]

    appointments.map((item)=>
    {
        if(!pateints.includes(item.userid))
        {
            pateints.push(item.userid)
        }
    })

    const dashData={
        earnings,appointment :appointments.length,
        pateints : pateints.length,
        latestAppointments:appointments.reverse().slice(0,5)
    }

    res.json({success:true,dashData})
    }
    catch(error)
    {
                 res.json({success : false,message : error.message})
    }
    
}

const doctorprofile=async(req,res)=>
{
    try
    {
        const {docId}=req
        const profiledata=await doctorModel.findById(docId).select('-password')
        

        res.json({success :  true , profiledata})
    }
    catch(error)
    {
           res.json({success : false,message : error.message})
    }
}

const updatedoctorprofile=async(req,res)=>
{
      try
      {

         const {docId}=req
         const {fees,address,available}=req.body
         await doctorModel.findByIdAndUpdate(docId,{fees,address,available})

         res.json({success :  true ,message : 'Profile Updated'})
          
      }
      catch(error)
      {
                     res.json({success : false,message : error.message})
      }
}

export {changeAvailability,doctorList,logindoctor,appointmentDoctor,appointmentcancel,appointmentcomplete,doctordashboard,doctorprofile,updatedoctorprofile}