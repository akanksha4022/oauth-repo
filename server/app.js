import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import passport from "./config/passport.js";
import session from "express-session";
import MongoStore from "connect-mongo";

import authRoutes from "./routes/authRoutes.js";

import searchRoutes from "./routes/searchRoutes.js";
import topSearchesRoutes from "./routes/topSearchesRoutes.js";

dotenv.config();
const app = express();

// ✅ Parse JSON
app.use(express.json());

// ✅ CORS — must match your frontend
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true, // required for cookies/session
  })
);

// ✅ Trust proxy (needed for secure cookies in some setups)
app.set("trust proxy", 1);

// ✅ Session setup (persistent session store in MongoDB)
app.use(
  session({
    secret: process.env.SESSION_SECRET || "keyboard cat",
    resave: false,
    saveUninitialized: false,
  })
);

// ✅ Initialize passport (after session)
app.use(passport.initialize());
app.use(passport.session());

// ✅ TEST ROUTE (optional)
app.get("/", (req, res) => {
  res.send("✅ OAuth backend is running!");
});

// ✅ All app routes
app.use("/auth", authRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/top-searches", topSearchesRoutes);

// ✅ Global 404 fallback (useful for debugging missing routes)
app.use((req, res) => {
  console.log("❌ Unknown route:", req.originalUrl);
  res.status(404).json({ message: "Route not found", path: req.originalUrl });
});

// ✅ MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
