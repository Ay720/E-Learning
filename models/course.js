import mongoose from "mongoose"
import Comment from "./comment.js"
import Like from "./like.js"
import {Lecture} from "./lecture.js"
import  Review from "./review.js";

const schema = new mongoose.Schema({

    "title":
    {
        type:String,

    },
    "description":
    {
        type:String,

    },
    "image":
    {
        type:String,

    },
    "price":
    {
        type:Number,
 
    },
    "duration":
    {
        type:Number,
 
    },
    "category":
    {
        type:String,
        
    },
    "createdBy":
    {
        type:String,
    },
    "createdAt":
    {
        type:Number,
        default:Date.now()
    },
    "role":
    {
        type:String
    },
    comments: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comment"
    }],
    likes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Like"
    }
  ],
  lectures: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lecture"
    }
  ],
  reviews:[
    {
      type: mongoose.Schema.Types.ObjectId,
      ref:"Review"
    }
  ]
    
})
export const Course = mongoose.model("Course",schema)