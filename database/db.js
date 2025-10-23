import mongoose from "mongoose";
export const connectDB = async ()=>{ 
try {
    await mongoose.connect(process.env.mongo_uri)
    console.log("database connected successfully")
} catch (error) {
    console.log(error);
}
}
