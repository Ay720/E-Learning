import { Course } from "../models/course.js";
import { Lecture } from "../models/lecture.js";
import {rm} from "fs";
import { promisify } from "util";
import fs from "fs";
import User from "../models/user.js"
import { subscribe } from "diagnostics_channel";



export const createCourse = async(req,res)=>
{
    try 
    {
        const{title,desciption,category,createdBy,duration,price,role} = req.body
        const image = req.file;

        await Course.create({
            title,
            desciption,
            category,
            createdBy,
            image:image?.path,
            duration,
            price,
            role,
        })
        res.status(201).json({
            message:"Courses Created Successfully",
        })
    } 
    
    catch (error) 
    {
        console.log(error)
        res.status(401).json({
            message:error.message
        })
    }
}






export const addLecture = async(req,res)=>
{
    try 
    {
        const course = await Course.findById(req.params.id)
        if(!course)
        {
            return res.status(404).json({message:"no course with this id"})
        }
        const {title,description} = req.body
        const file = req.file

       const lecture =  await  Lecture.create({
            title,description,video:file?.path,course:course._id
        })
        return res.status(201).json({message:"lecture added successfully"})
    } 
    
     catch (error) 
    {
        console.log(error)
        res.status(401).json({
            message:error.message
        })
    }
}






export const deleteLecture = async(req,res)=>
{
    try 
    {
        const lecture = await Lecture.findById(req.params.id)
        
        rm(lecture.video,()=>
        {
            console.log("video deleted")
        })

        await lecture.deleteOne();
        res.json({message:"lecture deleted"})
    } 
    catch (error) 
    {
        console.log(error)
        res.status(401).json({
            message:error.message
        })
    }
}



//delete all lectures
//delete lecture from database
//delete course thumbnail
//delete course from database
//remove this from user subscription array

const unlinkAsync = promisify(fs.unlink)
export const deleteCourse = async(req,res)=>
{
    try 
    {
        const course = await Course.findById(req.params.id)
        const lectures = await Lecture.find({course: course._id})

        await Promise.all(
            lectures.map(async(lecture)=>
            {
                await unlinkAsync(lecture.video);
                console.log("video deleted")
            })
        )

        rm(course.image,()=>
        {
            console.log("image deleted")
        })
        await Lecture.deleteMany({ course: req.params.id });

        await course.deleteOne()

        await User.updateMany({},{$pull:{subscription:req.params.id}})
        res.json({
            message:"Course Deleted"
        })


    } catch (error) 
    {
        console.log(error)
        res.status(401).json({
            message:error.message
        })
    }
}





export const getAllStats = async(req,res)=>
{
    try 
    {
     const totalCourses = (await Course.find()).length   
     const totalLectures = (await Lecture.find()).length   
     const totalUser = (await User.find()).length
     
     const stats = {
        totalCourses,totalLectures,totalUser
     }
     res.json({stats})
    } 
    catch (error) 
    {
        console.log(error)
        res.status(401).json({
            message:error.message
        })
    }
}