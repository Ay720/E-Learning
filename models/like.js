import mongoose from "mongoose";
import User from "./user.js";
import { Course } from "./course.js";
const likeSchema = new mongoose.Schema({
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
    createdAt:
    {
        type:Date,
        default:Date.now
    }
})
const Like = mongoose.model('Likes',likeSchema)
export default Like;