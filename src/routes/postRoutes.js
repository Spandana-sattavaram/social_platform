const express=require("express");
const auth=require("../middleware/authMiddleware");
const{
    createPost, getAllPosts,getUserPosts,deletePost, toggleLike, getFeed
}=require("../controllers/postController");


const router=express.Router();

router.post("/", auth, createPost);
router.get("/", getAllPosts);
router.get("/feed", auth, getFeed);
router.get("/user/:id", getUserPosts);
router.delete("/:id", auth, deletePost);
router.post("/:id/like", auth, toggleLike);

module.exports=router;