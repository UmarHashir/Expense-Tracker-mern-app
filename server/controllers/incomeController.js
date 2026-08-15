import Income from "../models/Income.js";

// Create Income
export const createIncome = async (
  req,
  res
) => {
  try {
    const income =
      await Income.create({
        ...req.body,
        user: req.user._id,
      });

    res.status(201).json({
      success: true,
      income,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Get All Income
export const getIncome = async (
  req,
  res
) => {
  try {

    const income =
      await Income.find({
        user: req.user._id,
      }).sort({
        incomeDate: -1,
      });

    res.json({
      success: true,
      data: income,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Update Income
export const updateIncome = async (
  req,
  res
) => {
  try {

    const income =
      await Income.findOneAndUpdate(
        {
          _id: req.params.id,
          user: req.user._id,
        },
        req.body,
        {
          new: true,
        }
      );

    res.json({
      success: true,
      income,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Delete Income
export const deleteIncome = async (
  req,
  res
) => {
  try {

    await Income.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    res.json({
      success: true,
      message:
        "Income deleted",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};