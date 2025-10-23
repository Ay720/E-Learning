import mongoose from "mongoose";
import validator from "validator"
const schema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:
    {
        type:String,
        required:true,
        unique:true,
        validate:[validator.isEmail,"please enter a valid email address"]

    },
    password:{
        type:String,
        required:true
    },
    role:
    {
        type:String,
        default:"user"
    },
  subscription: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course"
}

    
})

const User = mongoose.model("User",schema);
export default User;