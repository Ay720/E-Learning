import mongoose from "mongoose"
import {Course} from "./course.js"
import User from "./user.js"
const commentSchema = new mongoose.Schema({
    user:
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    course:
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:"Course",
        required:true
    },
    text:
    {
        type:String,
        required:true
    },
    createdAt:
    {
        type:Date,
        default:Date.now()
    }

})

const Comment = mongoose.model("Comment",commentSchema)
export default Comment