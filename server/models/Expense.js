import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    type: {
      type: String,
      enum: [
        "expense",
        "income",
      ],
      default: "expense",
    },

    title: {
      type: String,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    expenseDate: {
      type: Date,
      default: Date.now,
    },

    receipt: {
      public_id: String,
      url: String,
    },

    paymentMethod: {
      type: String,
      enum: [
        "Cash",
        "Card",
        "Bank",
        "JazzCash",
        "EasyPaisa",
      ],
      default: "Cash",
    },

    tags: [
      String,
    ],

    notes: {
      type: String,
      default: "",
    },

    recurring: {
      enabled: {
        type: Boolean,
        default: false,
      },

      frequency: {
        type: String,
        enum: [
          "Daily",
          "Weekly",
          "Monthly",
          "Yearly",
        ],
      },

      nextDate: Date,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Expense",
  expenseSchema
);