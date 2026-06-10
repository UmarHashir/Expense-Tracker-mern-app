const Expense = require("../models/Expense");

// Create Expense
const createExpense = async (req, res) => {
  try {
    const {
      title,
      amount,
      category,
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

    const expense = await Expense.create(req.body);

    res.status(201).json({
      success: true,
      expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Get All Expenses
const getExpenses = async (req, res) => {
    try {
        const { category, search } = req.query;

        let query = {};

        // Category Filter
        if (category) {
            query.category = category;
        }

        // Search by Title
        if (search) {
            query.title = {
                $regex: search,
                $options: "i",
            };
        }

        const expenses = await Expense.find(query)
            .sort({ expenseDate: -1 });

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
const getExpense = async (req, res) => {
    try {
        const expense = await Expense.findById(
            req.params.id
        );

        if (!expense) {
            return res.status(404).json({
                success: false,
                message: "Expense not found",
            });
        }

        res.status(200).json({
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
const updateExpense = async (req, res) => {
    try {
        const expense =
            await Expense.findByIdAndUpdate(
                req.params.id,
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

        res.status(200).json({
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
const deleteExpense = async (req, res) => {
    try {
        const expense =
            await Expense.findByIdAndDelete(
                req.params.id
            );

        if (!expense) {
            return res.status(404).json({
                success: false,
                message: "Expense not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Expense deleted",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getMonthlySummary = async (
    req,
    res
) => {
    try {
        const summary =
            await Expense.aggregate([
                {
                    $group: {
                        _id: {
                            year: {
                                $year:
                                    "$expenseDate",
                            },
                            month: {
                                $month:
                                    "$expenseDate",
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
module.exports = {
    createExpense,
    getExpenses,
    getExpense,
    updateExpense,
    deleteExpense,
    getMonthlySummary,
};