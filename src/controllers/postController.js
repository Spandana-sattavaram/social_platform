const Post=require("../models/Post");
const User=require("../models/Users");

//create post

exports.createPost=async(req , res) => {
    try{
        const {content}=req.body;
        if(!content){
            return res.status(400).json({message:"Content is required"});
        }
        const newPost= await Post.create({
            author:req.userId,
            content,
        });
        res.status(201).json({message:"Pot created", psot:newPost});

    }
    catch(error){
        console.error("Create post error:", error);
        res.status(500).json({message:"Server error"});
    }
};

//get all posts by a user

exports.getUserPosts =async (req, res)=>{
    try{
        const posts=await Post.find({author:req.params.id}).populate("author", "username").sort({createdAt: -1});

    }
    catch(error){
        console. error("Failed to fetch the posts:", error);
        res.status(500).json({message:"Server error"})
    }
};

//get all posts

exports.getAllPosts =async (req, res)=>{
    try{
        const posts=await Post.find().populate("author", "username").sort({createdAt:-1});
    }
    catch(error){
        console.error("Get posts error:", error);
        res.status(500).json({ message: "Server error" });
    }
};


//delete post

exports.deletePost=async (req, res)=>{
    try{
        const post=await Post.findById(req.params.id);

        if(!post)
            return res.status(404).json({message:"Post not found"});

        if(post.author.toString()!=req.userId)
            return res.status(403).json({message:"Not authorised"});

        await post.deleteOne();
        res.json({message:"Post deleted"});
    }
    catch(error){
        console.error("Delete post error:", error);
        res.status(500).json({ message: "Server error" });
    }
};

//like/unlike post

exports.toggleLike=async (req, res)=>{
    try{
        const post=await Post.findById(req.params.id);

        if(!post){
            return res.status(404).json({message:"Post not found"});
        }

        const userId=req.userId;
        if(post.likes.includes(userId)){
            post.likes=post.likes.filter(id=>id.toString()!==userId);
            await post.save();
            return res.json({message:"Post Unliked"});

        }
        else{
            post.likes.push(userId);
            await post.save();
            return res.json({message:"Post liked"});

        }
    }
    catch(error){
        console.error("Like error:", error);
        res.status(500).json({ message: "Server error" });
    }
};

exports.getFeed=async(req, res)=>{
    try{
        const userId=req.userId;

        const page=parseInt(req.query.page)||1;
        const limit=parseInt(req.query.limit)||10;
        const skip=(page-1)*limit;

        const user=await User.findById(userId);

        if(!user)
            return res.status(404).json({message:"User not found"});

        const userIds=[...user.following, userId];

        const posts=await Post.find({author:{$in:userIds}}).populate("author", "username").sort({createdAt:-1}).skip(skip).limit(limit);

        res.json({page, limit, postCount: posts.length, posts});

    }
    catch(error){
        console.error("Feed error: ", error);
        res.status(500).json({message:"Server error"});
    }
};