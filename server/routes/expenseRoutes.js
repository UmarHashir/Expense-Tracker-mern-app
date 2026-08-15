import express from "express";

import {
  createExpense,
  getExpenses,
  getExpense,
  updateExpense,
  deleteExpense,
  getMonthlySummary,
} from "../controllers/expenseController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/summary/monthly", getMonthlySummary);

// Create + Get All
router
  .route("/")
  .post(createExpense)
  .get(getExpenses);

// Get One + Update + Delete
router
  .route("/:id")
  .get(getExpense)
  .put(updateExpense)
  .delete(deleteExpense);

export default router;