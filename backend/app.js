import express from "express";
import cors from "cors";
import { connectDB } from "./DB/Database.js";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import helmet from "helmet";
import morgan from "morgan";
import transactionRoutes from "./Routers/Transactions.js";
import userRoutes from "./Routers/userRouter.js";
import path from "path";

dotenv.config({ path: "./config/config.env" });

const app = express();
const port = process.env.PORT || 5000;

// ✅ Connect to MongoDB
connectDB();

// ✅ Allowed frontend origins
const allowedOrigins = [
  "http://localhost:3000", // Local development
  "https://expense-tracker-app-three-beryl.vercel.app", // Vercel frontend
  "https://main.d1sj7cd70hlter.amplifyapp.com", // Amplify frontend
];

// ✅ CORS setup — Render fix
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// ✅ Security and parsers
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(morgan("dev"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// ✅ API Routes
app.use("/api/v1", transactionRoutes);
app.use("/api/auth", userRoutes);

// ✅ Root route
app.get("/", (req, res) => {
  res.send("🚀 Expense Tracker Backend is running successfully!");
});

// ✅ Start server
app.listen(port, () => {
  console.log(`✅ Server is listening on http://localhost:${port}`);
});
