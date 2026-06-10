const express = require("express");

const {
  createExpense,
  getExpenses,
  getExpense,
  updateExpense,
  deleteExpense,
  getMonthlySummary
} = require("../controllers/expenseController");

const router = express.Router();

  router.get(
    "/summary/monthly",
    getMonthlySummary
);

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

module.exports = router;