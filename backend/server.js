import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";   // ✅ ADD THIS
import bookRoutes from "./routes/bookRoutes.js";

dotenv.config();   // ✅ FIRST

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// ✅ ROUTES (VERY IMPORTANT POSITION)
app.use("/api/auth", authRoutes);   // 🔥 THIS WAS ISSUE
app.use("/api/books", bookRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected ✅"))
  .catch(err => console.log(err));

// server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});