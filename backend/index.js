import express from "express";
import mongoose from "mongoose";
import authRoute from "./routes/auth.route.js";
import userRoute from "./routes/user.route.js";
import packageRoute from "./routes/package.route.js";
import ratingRoute from "./routes/rating.route.js";
import bookingRoute from "./routes/booking.route.js";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import path from "path";
import cors from "cors";

dotenv.config();

const app = express();
const __dirname = path.resolve();

// ----------------------------
// 📌 MongoDB Connection
// ----------------------------
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));

// ----------------------------
// 📌 Middlewares
// ----------------------------
app.use(
  cors({
    origin: process.env.SERVER_URL, // frontend URL
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// ----------------------------
// 📌 Serve /uploads (Multer Images)
// ----------------------------
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ----------------------------
// 📌 API Routes
// ----------------------------
app.use("/api/auth", authRoute);
app.use("/api/user", userRoute);
app.use("/api/package", packageRoute);
app.use("/api/rating", ratingRoute);
app.use("/api/booking", bookingRoute);

// ----------------------------
// 📌 Production Mode (Frontend Build)
// ----------------------------
if (process.env.NODE_ENV_CUSTOM === "production") {
  app.use(express.static(path.join(__dirname, "/client/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "client", "dist", "index.html"));
  });
} else {
  // ----------------------------
  // 📌 Development Home Route
  // ----------------------------
  app.get("/", (req, res) => {
    res.send("Welcome to Travel & Tourism API!");
  });
}

// ----------------------------
// 📌 Start Server
// ----------------------------
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
