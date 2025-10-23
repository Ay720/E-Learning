import jwt from 'jsonwebtoken'
import User from "../models/user.js";
import { Admin } from 'mongodb';

export const isAuth = async(req, res, next) =>
{
    try 
    {
        const token = req.headers.authorization?.split(" ")[1] || req.cookies?.token || req.body.token;
        if(!token)
        {
            return res.status(403).json({
                message:"please login!"
            })
        }

        const decodedData = jwt.verify(token,process.env.JWT_SECRET)
        console.log()
        req.user = await User.findById(decodedData._id)

        console.log(req.user)
        next()
    } 
    
    catch (error) {
        res.status(500).json({
            message:"login first"
        })
    }
}


export const isAdmin = (req,res,next) =>
{
    try 
    {
        
        if(req.user.role!="admin") return res.status(403).json({message:"you are not admin"});
            next();
    } 
    catch (error) 
    {
        console.log(error)
        res.status(500).json({
            message:error.message
        })
    }
}