import express from "express";
import cors from "cors";
import "dotenv/config";
import aiRouter from "./routes/ai.routes.js";
import userRouter from "./routes/user.route.js";

const app = express();


app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is working");
});

app.use("/api/ai", aiRouter);
app.use("/api/user",userRouter)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("server is running", PORT);
});