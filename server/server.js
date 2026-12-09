import dotenv from "dotenv";
dotenv.config();
import budgetRoutes from "./routes/budgetRoutes.js";
import express from "express";
import incomeRoutes from "./routes/incomeRoutes.js";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js"
import connectDB from "./config/db.js";
import expenseRoutes from "./routes/expenseRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import goalRoutes from "./routes/goalRoutes.js";

connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Expense Tracker API is running",
  });
});

// Routes
app.use("/api/expenses", expenseRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/upload", uploadRoutes);
app.use(
  "/api/income",
  incomeRoutes
);
app.use(
  "/api/budgets",
  budgetRoutes
);
app.use(
"/api/goals",
goalRoutes
);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});