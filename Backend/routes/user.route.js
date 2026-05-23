import express from "express";
import { getPublishCreations, getUserCreation, toggleLikeCreations } from "../controllers/user.controller.js";

const userRouter = express.Router();


//  User creations
userRouter.get("/user-creations", getUserCreation);


// Public creations
userRouter.get("/published-creations", getPublishCreations);


//  Like / Unlike creation
userRouter.post("/toggle-like", toggleLikeCreations);


export default userRouter ;