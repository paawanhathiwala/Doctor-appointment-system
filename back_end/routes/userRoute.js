import express from 'express'
import {bookappointment, cancelappointment, getProfile, listappointments, loginUser, paymentrazorpay, registerUser, updateprofile, verifyrazorpay} from '../controllers/userController.js'
import userauth from '../middleware/userAuth.js'
import upload from '../middleware/multer.js'

const userRouter=express.Router()

userRouter.post('/register',registerUser)
userRouter.post('/login',loginUser)
userRouter.get('/profile',userauth,getProfile)
userRouter.post('/update-profile',upload.single('image'),userauth,updateprofile)
userRouter.post('/book-appointment',userauth,bookappointment)
userRouter.get('/my-appointments',userauth,listappointments)
userRouter.post('/cancel-appoint',userauth,cancelappointment)
userRouter.post('/payment-razorpay',userauth,paymentrazorpay)
userRouter.post('/verifypayment',userauth,verifyrazorpay)


export default userRouter