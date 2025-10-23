import express from "express"
import { isAdmin, isAuth } from "../middleware/isAuth.js"
import { addLecture, createCourse, deleteLecture, deleteCourse, getAllStats } from "../controller/admin.js"
import{ uploadFiles }from "../middleware/multer.js"
const router = express.Router()

router.post('/course/new',isAuth,isAdmin,createCourse)
router.post('/course/:id',isAuth,isAdmin,uploadFiles,addLecture)
router.delete('/lecture/:id',isAuth,isAdmin,deleteLecture)
router.delete('/deleteCourse/:id',isAuth,isAdmin,deleteCourse)
router.get('/getAllStats',isAuth,isAdmin,getAllStats)
export default router