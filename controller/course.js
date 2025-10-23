import { Course } from "../models/course.js"
import { Lecture } from "../models/lecture.js"
import User from "../models/user.js"

export const getAllCourses = async(req,res) =>
{
    const courses = await Course.find()
    res.json({
        courses
    })
}

export const getSingleCourse = async(req,res)=>
{
    const course = await Course.findById(req.params.id)
    res.json({course})
}

export const fetchLectures = async(req,res)=>
{
    const lectures = await User.findById(req.params.id)

    const user = await User.findById(req.user._id);

    if(user.role=="admin")
    {
        return res.json({lectures});
    }
    if(!user.subscription.includes(req.params.id))
        return res.status(400).json({message:"you have not subscribed to this code"})

    res.json({lectures})

}




export const fetchLecture = async(req,res)=>
{
    const lectures = await Lecture.findById(req.params.id)

    const user = await User.findById(req.user._id);

    if(user.role=="admin")
    {
        return res.json({lectures});
    }
    if(!user.subscription.includes(req.params.id))
        return res.status(400).json({message:"you have not subscribed to this code"})

    res.json({lecture})

}



//get all courses that subscribed
export const getMyCourses = async(req,res)=>
{
    try 
    {
        const courses =await Course.find({_id:req.user.subscription})
        res.json({courses});
    }
     catch (error) 
    {
        console.log(error)
        res.status(401).json({
            message:error.message
        })
    }
}