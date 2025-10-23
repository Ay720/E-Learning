import Comment from "../models/comment.js";
import User from "../models/user.js"
import { Course } from "../models/course.js";

export const addComments = async(req,res)=>
{
    try 
    {
        const {text,courseId} = req.body
        const user = await User.findById(req.user._id);

        const comment = await Comment.create({
            user:user._id,
            course:courseId,
            text
        })

        await Course.findByIdAndUpdate(courseId, {
      $push: { comments: comment._id}
    });


    const course = await Course.findById(courseId)
  .populate({
    path: "comments",
    populate: { path: "user", select: "name email" }
  });


        return res.status(200).json({message:"comment added successfully",course})

    } 
    catch (error) 
    {
        console.log(error)
        res.status(401).json({
            message:error.message
        })
    }
}




export const deleteComment = async(req,res)=>
{
    try 
    {
         const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    // 1️⃣ Delete comment document
    await comment.deleteOne();

    // 2️⃣ Remove comment _id from course.comments array
    await Course.findByIdAndUpdate(comment.course, {
      $pull: { comments: comment._id }
    });

    res.status(200).json({ message: "Comment deleted successfully" });

    } 
    catch (error) 
    {
        console.log(error)
        res.status(401).json({
            message:error.message
        })
    }
}