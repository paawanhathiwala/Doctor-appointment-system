
import jwt from 'jsonwebtoken'
import 'dotenv/config'

const userauth =async ( req,res,next)=>
{
      try
      {
        const  { token} =req.headers
        if(!token)
        {
            return res.json({success:false,message:'Not authorized login again'})
        }

        const token_decode=jwt.verify(token,process.env.JWT_SECRET)

        
        if(!token_decode.id)
        {
            return res.json({ success:  false, message:'id not found'})
        }
           req.userid = token_decode.id;
        next()
      }
      catch(error)
      {
           res.json({success :  false, message : error.message})
      }
}

export default userauth

