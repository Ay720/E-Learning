import { Course } from "../models/course.js";
import Like from "../models/like.js";
export const toggleLike = async(req,res)=>
{
    try 
    {
        const courseId = req.params.id;

        const userId = req.user._id
        
        const existingLike = await Like.findOne({user:userId , course:courseId})
        if(existingLike)
        {
           await  existingLike.deleteOne()
           await Course.findByIdAndUpdate(courseId,{
            $pull:{likes:existingLike._id}})
            return res.status(200).json({ message: "Course unliked" });
        }

         const newLike =await Like.create({
            user:userId,
            course:courseId
        })
        await Course.findByIdAndUpdate(courseId,{
            $push:{likes:newLike._id}
        })
        return res.status(200).json({ message: "Course liked", like: newLike });


    } 
     catch (error) 
    {
        console.log(error)
        res.status(401).json({
            message:error.message
        })
    }
}