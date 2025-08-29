import jwt from 'jsonwebtoken'
import 'dotenv/config'

const doctorauth =async ( req,res,next)=>
{
      try
      {
        const  { dtoken} =req.headers
        if(!dtoken)
        {
            return res.json({success:false,message:'Not authorized login again'})
        }

        const token_decode=jwt.verify(dtoken,process.env.JWT_SECRET)

        
        if(!token_decode.id)
        {
            return res.json({ success:  false, message:'id not found'})
        }
           req.docId = token_decode.id;
        next()
      }
      catch(error)
      {
           res.json({success :  false, message : error.message})
      }
}

export default doctorauth

