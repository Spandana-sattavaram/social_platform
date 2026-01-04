const cors =require("cors");
const express = require("express");
const morgan = require("morgan");
require("dotenv").config();


const testRoute = require("./routes/testRoute");
const authRoutes= require("./routes/authRoutes");
const auth=require("./middleware/authMiddleware");
const userRoutes=require("./routes/userRoutes");
const postRoutes=require("./routes/postRoutes")


const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/test", testRoute);
app.use("/api/auth", authRoutes);
console.log("Mounted /api/auth"); 

app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

app.get("/api/protected", auth, (req, res)=>{
    res.json({messge: "You are authenticated", userId:req.userId});
});

module.exports = app;
