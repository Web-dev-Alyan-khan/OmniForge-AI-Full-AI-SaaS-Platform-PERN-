import express from "express";
import { generateArticle, generateBlogTitle, generateImage, removeImagebackground, removeImageObject, resumeReview } from "../controllers/Ai.Controller.js";
import { upload } from "../configs/multer.js";



const aiRouter = express.Router();

// Generate AI Article
aiRouter.post("/generate-article",generateArticle);
// Generate AI Blog
aiRouter.post("/generate-blog-title",generateBlogTitle);
// Generate AI image
aiRouter.post("/generate-image",generateImage);
///remove image background
aiRouter.post("/remove-background",upload.single("image"),removeImagebackground);
//remove image object
aiRouter.post("/remove-object",upload.single("image"),removeImageObject);
//resume review
aiRouter.post("/resume-review",upload.single("resume"),resumeReview);
export default aiRouter;