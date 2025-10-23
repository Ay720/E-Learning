import express from "express";
import { register, verifyUser,loginUser, myProfile } from "../controller/user.js";
import { isAuth } from "../middleware/isAuth.js";
const router = express.Router();

router.get('/user/register',register);
router.post("/user/verify",verifyUser);
router.post("/user/login",loginUser);


router.post("/user/me",isAuth,myProfile);


export default router;