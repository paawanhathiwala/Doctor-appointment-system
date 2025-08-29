import express from 'express'

import { appointmentcomplete, appointmentDoctor, doctordashboard, doctorList, doctorprofile, logindoctor, updatedoctorprofile } from '../controllers/doctorController.js'
import doctorauth from '../middleware/authDoctor.js'
import { appointmentcancel } from '../controllers/adminController.js'

const doctorRouter =express.Router()
doctorRouter.get('/list',doctorList)
doctorRouter.post('/dlogin',logindoctor)
doctorRouter.get('/appointments',doctorauth,appointmentDoctor)
doctorRouter.post('/appointment-cancel',doctorauth,appointmentcancel)
doctorRouter.post('/appointment-complete',doctorauth,appointmentcomplete)
doctorRouter.get('/dashboard',doctorauth,doctordashboard)
doctorRouter.get('/profile',doctorauth,doctorprofile)
doctorRouter.post('/update-profile',doctorauth,updatedoctorprofile)

export default doctorRouter