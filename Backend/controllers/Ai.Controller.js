import OpenAI from "openai";
import sql from "../configs/db.js";
import axios from "axios";
import FormData from "form-data";
import cloudinary from "../configs/cloudinary.js";


const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

/* =========================
   ARTICLE GENERATION
========================= */
export const generateArticle = async (req, res) => {
  try {
    const user_id = "anonymous";
    const { prompt, length } = req.body;

    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: length,
    });

    const content = response?.choices?.[0]?.message?.content;

    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${user_id}, ${prompt}, ${content}, 'article')
    `;

    res.status(200).json({ success: true, content });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   BLOG TITLE GENERATION
========================= */
export const generateBlogTitle = async (req, res) => {
  try {
    const user_id = "anonymous";
    const { prompt } = req.body;

    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: `Generate catchy blog titles for: ${prompt}`,
        },
      ],
      temperature: 0.7,
      max_tokens: 200,
    });

    const content = response?.choices?.[0]?.message?.content;

    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${user_id}, ${prompt}, ${content}, 'blog-title')
    `;

    res.status(200).json({ success: true, content });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   IMAGE GENERATION
========================= */
export const generateImage = async (req, res) => {
  try {
    const user_id = "anonymous";
    const { prompt, publish } = req.body;

    const formData = new FormData();
    formData.append("prompt", prompt);

    const response = await axios.post(
      "https://clipdrop-api.co/text-to-image/v1",
      formData,
      {
        headers: {
          "x-api-key": process.env.CLIPDROP_API_KEY,
        },
        responseType: "arraybuffer",
      }
    );

    const base64Image = `data:image/png;base64,${Buffer.from(
      response.data
    ).toString("base64")}`;

    const uploadResult = await cloudinary.v2.uploader.upload(base64Image);

    await sql`
      INSERT INTO creations (user_id, prompt, content, type, publish)
      VALUES (${user_id}, ${prompt}, ${uploadResult.secure_url}, 'image', ${publish ?? false})
    `;

    res.status(200).json({
      success: true,
      image: uploadResult.secure_url,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   REMOVE BACKGROUND
========================= */
export const removeImagebackground = async (req, res) => {
  try {
    const user_id = "anonymous";

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image file is required",
      });
    }

    const imageBuffer = req.file.buffer;

    const formData = new FormData();
    formData.append("image_file", imageBuffer, {
      filename: "image.png",
    });

    const response = await axios.post(
      "https://clipdrop-api.co/remove-background/v1",
      formData,
      {
        headers: {
          "x-api-key": process.env.CLIPDROP_API_KEY,
          ...formData.getHeaders(),
        },
        responseType: "arraybuffer",
      }
    );

    const base64Image = `data:image/png;base64,${Buffer.from(
      response.data
    ).toString("base64")}`;

    const uploadResult = await cloudinary.v2.uploader.upload(base64Image);

    await sql`
      INSERT INTO creations (user_id, prompt, content, type, publish)
      VALUES (${user_id}, 'remove-background', ${uploadResult.secure_url}, 'image', false)
    `;

    res.status(200).json({
      success: true,
      image: uploadResult.secure_url,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   REMOVE OBJECT (FIXED)
========================= */
export const removeImageObject = async (req, res) => {
  try {
    const user_id = "anonymous";

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image file is required",
      });
    }

    const imageBuffer = req.file.buffer;

    const formData = new FormData();
    formData.append("image_file", imageBuffer, {
      filename: "image.png",
    });

    const response = await axios.post(
      "https://clipdrop-api.co/remove-background/v1",
      formData,
      {
        headers: {
          "x-api-key": process.env.CLIPDROP_API_KEY,
          ...formData.getHeaders(),
        },
        responseType: "arraybuffer",
      }
    );

    const base64Image = `data:image/png;base64,${Buffer.from(
      response.data
    ).toString("base64")}`;

    const uploadResult = await cloudinary.v2.uploader.upload(base64Image);

    await sql`
      INSERT INTO creations (user_id, prompt, content, type, publish)
      VALUES (${user_id}, 'remove-object', ${uploadResult.secure_url}, 'image', false)
    `;

    res.status(200).json({
      success: true,
      image: uploadResult.secure_url,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* =========================
   RESUME REVIEW (FINAL FIXED)
========================= */
export const resumeReview = async (req, res) => {
  try {
    const resume = req.file;

    if (!resume) {
      return res.status(400).json({
        success: false,
        message: "Resume file required",
      });
    }

    // SIMPLE BUFFER TO TEXT
    const resumeText = resume.buffer.toString("utf-8");

    if (!resumeText) {
      return res.status(400).json({
        success: false,
        message: "Could not read resume",
      });
    }

    const prompt = `
You are an expert ATS Resume Reviewer.

Analyze this resume and provide:

1. Strengths
2. Weaknesses
3. Improvements
4. ATS Tips

Resume:
${resumeText}
`;

    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 1200,
    });

    const content =
      response?.choices?.[0]?.message?.content || "No review generated";

    return res.status(200).json({
      success: true,
      review: content,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};