const User=require("../models/Users");

//follow user

exports.followUser=async(req, res)=>{
    try{
        const targetUserId=req.params.id;
        const currentUserId=req.userId;

        if(targetUserId===currentUserId)
            return res.status(400).json({message:"Cannot follow yourself"});

        const targetUser=await User.findById(targetUserId);
        const currentUser=await User.findById(currentUserId);

        if(!targetUser)
            return res.status(404).json({message:"User not found"});

        if(currentUser.following.includes(targetUserId)){
            return res.status(400).json({messsage:"Already followig the user"});
        }

        currentUser.following.push(targetUserId);
        targetUser.followers.push(currentUserId);

        await currentUser.save();
        await targetUser.save();

        res.json({message:"Followed succesfully"});

    }
    catch(error){
        console.error("Follow erroe:", error);
        res.status(500).json({message:"Server error"});
    }
};


//unfollow user

exports.unfollowUser=async(req, res)=>{
    try{
        const targetUserId=req.params.id;
        const currentUserId=req.userId;
        
        const targetUser=await User.findById(targetUserId);
        const currentUser=await User.findById(currentUserId);

        if(!targetUser)
            return res.status(404).json({message:"target user not found"});

        if(!currentUser.following.includes(targetUserId))
            return res.status(400). json({message:"You are not following this user"});

        currentUser.following=currentUser.following.filter(id=>id.toString()!==targetUserId);
        targetUser.followers=targetUser.followers.filter(id=>id.toString()!==currentUserId);

        await currentUser.save();
        await targetUser.save();

        res.json({message:"Unfollowed successfully"});


    }
    catch(error){
        console.error("Unfollow error:", error);
        return res.status(500).json({message:"Server error"});
    }
};

exports.getUserProfile=async(req, res)=>{
    try{
        const user=await User.findById(req.params.id).select("username followers following createdAt");

        if(!user)
            return res.status(404).json({message:"User not found"});

        res.json(user);
    }
    catch(error){
        console.error("Profile error:", error);
        res.status(500).json({message:"Server error"});
    }
};

exports.getMyProfile=async (req, res)=>{
    try{
        const user=await User.findById(req.userId).select("username email followers following createdAt");
        res.json(user);
    }
    catch(error){
        console.error("My profile error:", error);
        res.status(500).json({message:"server error"});
    }
};

