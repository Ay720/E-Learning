import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/user.js"
import adminRoutes from "./routes/admin.js";
import courseRoutes from "./routes/course.js"
import CommentRoutes from "./routes/function.js"
import  {connectDB}  from "./database/db.js"
const app = express();
dotenv.config()
app.use(express.json()) //req.body json format nhi smjhta isliye ye use kiye h

connectDB();
app.use('/api', adminRoutes)
app.use('/api',userRoutes)
app.use("/api", courseRoutes);
app.use('/api',CommentRoutes)

app.get('/', (req, res) => {
  res.send("server is working");
});

app.listen(process.env.PORT, () => {
  console.log("server run successfully");
});
