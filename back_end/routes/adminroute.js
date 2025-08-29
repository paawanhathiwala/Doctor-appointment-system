import express from 'express'
import {adddoctor, admindashboard, alldoctors, appointmentadmin, appointmentcancel} from '../controllers/adminController.js'
import upload from '../middleware/multer.js'
import { loginAdmin } from '../controllers/adminController.js'
import authAdmin from '../middleware/authadmin.js'
import { changeAvailability } from '../controllers/doctorController.js'
const adminrouter =express.Router()

adminrouter.post('/add-doctor',authAdmin,upload.single('image'),adddoctor)
adminrouter.post('/login',loginAdmin)
adminrouter.get('/doctors-list', authAdmin,alldoctors)
adminrouter.post('/change-availability', authAdmin,changeAvailability)
adminrouter.get('/all-appointments',authAdmin,appointmentadmin)
adminrouter.post('/appointmentcancel',authAdmin,appointmentcancel)
adminrouter.get('/dashboard',authAdmin,admindashboard)

export default adminrouter
