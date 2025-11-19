import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";

import authRoutes from "./routes/auth.routes.js";
import employeeRoutes from "./routes/employee.routes.js";
// import attendanceRoutes from "./routes/attendance.routes.js";

dotenv.config();

const app = express();

// CORS (Required for GitHub Pages + Render)
app.use(cors({
  origin: "*", 
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());

// Helmet config (Render friendly)
app.use(
  helmet({
    crossOriginResourcePolicy: false,  // IMPORTANT
  })
);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/employee", employeeRoutes);
// app.use("/api/attendance", attendanceRoutes);

app.get("/", (req, res) => {
  res.send("✅ Backend running successfully on Render!");
});

// PORT for Render
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
