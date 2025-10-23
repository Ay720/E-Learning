import mongoose from "mongoose";
import User from "./user.js";
import{ Course }from "./course.js"

const reviewSchema = new mongoose.Schema({
    user:
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    course:
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:"Course"
    },
    rating:
    {
        type:Number,
        required:true,
        min:1,
        max:5
    },
    reviewText:
    {
        type:String,
    },
    createdAt:
    {
        type:Date,
        default:Date.now
    }
})
const reviews = mongoose.model('Review',reviewSchema)
export default reviews