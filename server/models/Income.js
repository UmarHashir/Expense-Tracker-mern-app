import mongoose from "mongoose";

const incomeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    source: {
      type: String,
      required: true,
      trim: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    incomeDate: {
      type: Date,
      default: Date.now,
    },

    receipt: {
      public_id: {
        type: String,
        default: "",
      },

      url: {
        type: String,
        default: "",
      },
    },

    isRecurring: {
      type: Boolean,
      default: false,
    },

    recurringType: {
      type: String,
      enum: [
        "daily",
        "weekly",
        "monthly",
        "yearly",
      ],
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Income",
  incomeSchema
);