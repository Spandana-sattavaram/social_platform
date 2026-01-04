const User=require("../models/Users");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

exports.registerUser=async(req, res)=>{
    try{
        const{username, email, password} =req.body;
        if(!username|| !email|| !password){
            return res.status(400).json({message:"All fields are required"});
        }
        const exists=await User.findOne({
            $or:[{email:email.toLowerCase() }, {username}]
        });
        if(exists){
            return res.status(400).json({message:"Username or email already in use"});
        }
        const saltRounds=10;
        const passwordHash=await bcrypt.hash(password, saltRounds);
        const newUser=await User.create({
            username,
            email:email.toLowerCase(),
            passwordHash,
        });
        return res.status(201).json({
            message:"User registered successfully",
            userId:newUser._id,
        });      
    }
    catch(err){
        console.error("register error:", err);
        return res.status(500).json({message:"Server error"});
    }
};

exports.loginUser=async (req, res)=>{
    try{
        const {email, password,}=req.body;

        if(!email || !password){
            return res.status(400).json({message:"Email and password required"});
        }

        const user=await User.findOne({email:email.toLowerCase()});

        if(!user){
            return res.status(400).json({message:" User not found"});
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);

        if(!isMatch){
            return res.status(400).json({message:"Inavlid password"});
        }

        const token = jwt.sign(
            {userId:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        );

        res.json({
            message: "Login successful",
            token,
            userId:user._id
        });
        

    }
    
    catch(error){
        console.error("Login error:", error);
        res.status(500).json({message:"Server error"});
    }
};
