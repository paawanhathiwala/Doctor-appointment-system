import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectdb from './config/mongodb.js'
import connectcd from './config/cloudinary.js'
import adminrouter from './routes/adminroute.js'
import doctorRouter from './routes/doctorroute.js'
import userRouter from './routes/userRoute.js'


const app=express()
const port = process.env.PORT || 4000

connectdb()
connectcd()

app.use(express.json())
app.use(cors())

app.use('/api/admin',adminrouter)
app.use('/api/doctor',doctorRouter)
app.use('/api/user',userRouter)


app.get(
    '/',(req,res)=>
    {
        res.send('API working finally')
    }
)


app.listen(port ,()=>console.log("server started"))