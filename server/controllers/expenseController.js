import Expense from "../models/Expense.js";

// Create Expense
// Create Expense
export const createExpense = async (
  req,
  res
) => {
  try {

    const {
      title,
      amount,
      category,
      recurring,
      expenseDate,
    } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Title is required",
      });
    }

    if (!amount) {
      return res.status(400).json({
        success: false,
        message: "Amount is required",
      });
    }

    let nextDate = null;

    if (
      recurring?.enabled &&
      recurring?.frequency
    ) {

      nextDate = new Date(
        expenseDate || Date.now()
      );

      switch (
        recurring.frequency
      ) {

        case "Daily":
          nextDate.setDate(
            nextDate.getDate() + 1
          );
          break;

        case "Weekly":
          nextDate.setDate(
            nextDate.getDate() + 7
          );
          break;

        case "Monthly":
          nextDate.setMonth(
            nextDate.getMonth() + 1
          );
          break;

        case "Yearly":
          nextDate.setFullYear(
            nextDate.getFullYear() + 1
          );
          break;

        default:
          break;
      }

      req.body.recurring.nextDate =
        nextDate;
    }

    const expense =
      await Expense.create({
        ...req.body,
        user: req.user._id,
      });

    res.status(201).json({
      success: true,
      data: expense,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Get All Expenses
export const getExpenses = async (req, res) => {
  try {
    const { category, search } = req.query;

    let query = {
      user: req.user._id,
    };

    if (category) {
      query.category = category;
    }

    if (search) {
      query.title = {
        $regex: search,
        $options: "i",
      };
    }

    const expenses = await Expense.find(query).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Expense
export const getExpense = async (
  req,
  res
) => {
  try {

    const expense =
      await Expense.findOne({
        _id: req.params.id,
        user: req.user._id,
      });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    res.json({
      success: true,
      data: expense,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Update Expense
export const updateExpense = async (
  req,
  res
) => {
  try {

    const expense =
      await Expense.findOneAndUpdate(
        {
          _id: req.params.id,
          user: req.user._id,
        },
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    res.json({
      success: true,
      data: expense,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Delete Expense
export const deleteExpense = async (
  req,
  res
) => {
  try {

    const expense =
      await Expense.findOneAndDelete({
        _id: req.params.id,
        user: req.user._id,
      });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    res.json({
      success: true,
      message: "Transaction deleted",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Monthly Summary
export const getMonthlySummary = async (req, res) => {
  try {
    const summary = await Expense.aggregate([
      {
        $match: {
          user: req.user._id,
        },
      },
      {
        $group: {
          _id: {
            year: {
              $year: "$createdAt",
            },
            month: {
              $month: "$createdAt",
            },
          },
          totalExpense: {
            $sum: "$amount",
          },
        },
      },
      {
        $sort: {
          "_id.year": -1,
          "_id.month": -1,
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: summary,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};