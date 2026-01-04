const express= require("express");
const auth= require("../middleware/authMiddleware");

const {
    followUser,
    unfollowUser,
    getUserProfile,
    getMyProfile
}=require("../controllers/userController");

const router=express.Router();
router.post("/:id/follow", auth, followUser);
router.post("/:id/unfollow", auth, unfollowUser);

router.get("/me", auth, getMyProfile);
router.get("/:id", getUserProfile);

module.exports=router;