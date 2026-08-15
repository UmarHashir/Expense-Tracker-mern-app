import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  createIncome,
  getIncome,
  updateIncome,
  deleteIncome,
} from "../controllers/incomeController.js";

const router =
  express.Router();

router.use(protect);

router
  .route("/")
  .post(createIncome)
  .get(getIncome);

router
  .route("/:id")
  .put(updateIncome)
  .delete(deleteIncome);

export default router;