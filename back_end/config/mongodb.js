import mongoose from 'mongoose'
import 'dotenv/config'

const  connectdb= async ()=>
{   
    mongoose.connection.on('connected',()=> console.log("Database Connected"))
    await mongoose.connect(`${process.env.MONGODB_URL}/BookDoc`)
}

export default connectdb