const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    idempotencyKey: {
      type: String,
      unique: true,
      sparse: true, // allows null but enforces uniqueness when present
    },
    amount: {
      type: mongoose.Decimal128, // precise money handling
      required: [true, "Amount is required"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
    },
  },
  {
    timestamps: true, // auto adds createdAt, updatedAt
  }
);

// Virtual to return amount as plain number in JSON
expenseSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.amount = parseFloat(ret.amount.toString());
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model("Expense", expenseSchema);