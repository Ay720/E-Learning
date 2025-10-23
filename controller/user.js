import express from "express";
import bcrypt from "bcrypt";
import User from "../models/user.js";
import jwt from "jsonwebtoken";
import sendMail from "../middleware/sendmail.js";

const genToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};



//register
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // 1. Check if email exists
    const existemail = await User.findOne({ email });
    if (existemail) {
      return res.status(400).json({
        message: "Email already exists!",
      });
    }

    // 2. Validate password
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters long",
      });
    }

    // 3. Hash password
    const hashedpass = await bcrypt.hash(password, 10);

    // 4. Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000); // 6-digit OTP

    // 5. Generate activation token (NOT saving user yet)
    const activationToken = jwt.sign(
      {
        user: { name, email, password: hashedpass },
        otp,
      },
      process.env.ACTIVATION_SEC,
      { expiresIn: "5m" }
    );

    // 6. Send email with OTP
    const data = { name, otp };
    await sendMail(email, "E-Learning Account Verification", data);

    // 7. Respond
    return res.status(201).json({
      message: "OTP sent to your email for verification.",
      activationToken, // ⚠️ include only for testing, remove in production
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};





//verify
export const verifyUser = async (req, res) => {
  try {
    const { otp, activationToken } = req.body;

    const verify = jwt.verify(activationToken, process.env.ACTIVATION_SEC);

    if (!verify) {
      return res.status(400).json({ message: "OTP expired or invalid!" });
    }

    if (verify.otp != otp) {
      return res.status(400).json({ message: "Wrong OTP!" });
    }

    const { name, email, password } = verify.user;

    // Check again if user already exists
    const existemail = await User.findOne({ email });
    if (existemail) {
      return res.status(400).json({ message: "User already verified!" });
    }

    await User.create({ name, email, password, role });

    res.status(201).json({ message: "User verified and registered successfully!" });

  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(400).json({ message: "OTP expired!" });
    }
    res.status(500).json({ message: error.message });
  }
};





//login
export const loginUser = async(req,res)=>
{
    try 
    {
        const {email,password,role} = req.body;
        const user = await User.findOne({email});
        if(!user)
        {
            return res.status(401).json({
                message:"incorrect mail"
            })
        }
        const matchpassword = await bcrypt.compare(password,user.password)
        if(!matchpassword)
        {
            return res.status(401).json({
                message:"wrong password"
            })
        }
        const token = jwt.sign({_id: user._id},process.env.JWT_SECRET_KEY,{
            expiresIn:"1d"
        });

        res.json({
            message:`welcome back ${user.name}`,user,token
        })
        
        
    } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
}




//fetch profile
export const myProfile = async(req,res)=>
{
    try {
        const user = await User.findById(req.user._id)
        res.json({user});
    }
    
    catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
}
