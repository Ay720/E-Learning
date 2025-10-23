import  Review from "../models/review.js";
import { Course } from "../models/course.js";

export const addReviews = async(req,res)=>
{
    try {
    const userId = req.user._id;
    const courseId = req.params.id
    const {rating , reviewText} = req.body;
    const existingReview = await Review.findOne({user:userId , course:courseId});
    if(existingReview)
    {
        return res.json({message:"you have already given the review"})
    }
     const newReview = await Review.create({
        user: userId,
      course: courseId,reviewText,rating
    })
    await Course.findByIdAndUpdate(courseId,{
        $push:{ reviews: newReview._id}
    })

    const course = await Course.findById(courseId)
  .populate({
    path: "comments",
    populate: { path: "user", select: "name email" }
  });

    return res.json({message:"rating and reviews get added to course",course})
    } 
    
    catch (error) 
    {
        console.log(error)
        res.status(401).json({
            message:error.message
        })
    }
    
}





export const deleteReview = async(req,res)=>
{
    try 
    {
         const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ message: "review not found" });
    }

    // 1️⃣ Delete comment document
    await review.deleteOne();

    // 2️⃣ Remove comment _id from course.comments array
    await Course.findByIdAndUpdate(review.course, {
      $pull: { review: review._id }
    });

    res.status(200).json({ message: "review deleted successfully" });

    } 
    catch (error) 
    {
        console.log(error)
        res.status(401).json({
            message:error.message
        })
    }
}