import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import todoRoutes from "./routes/todoRoutes.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors()); // 👈 very important so React can talk to backend
app.use(express.json());

// Routes
app.use("/todos", todoRoutes);

// Connect MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected!");
    app.listen(process.env.PORT || 3001, () => {
      console.log(
        `🚀 Server running on http://localhost:${process.env.PORT || 3001}`
      );
    });
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
