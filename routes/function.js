import express from "express";
import { isAuth } from "../middleware/isAuth.js";
import { addComments, deleteComment } from "../controller/comment.js";
import { toggleLike } from "../controller/like.js";
import { addReviews, deleteReview } from "../controller/review.js";
const router = express.Router()

router.post('/comment',isAuth,addComments)
router.delete('/deleteComment/:id',isAuth,deleteComment)
router.delete('/deleteReview/:id',isAuth,deleteReview)
router.post('/like/:id',isAuth,toggleLike)
router.post('/review/:id',isAuth,addReviews)

export default router