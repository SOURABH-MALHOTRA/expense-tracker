const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");
const { validateExpense } = require("../middleware/validate");

// POST /expenses - Create new expense (idempotent)
router.post("/", validateExpense, async (req, res) => {
  try {
    const { amount, category, description, date } = req.cleanBody;
    const { idempotencyKey } = req.body;

    // If client sends idempotency key, check for duplicate
    if (idempotencyKey) {
      const existing = await Expense.findOne({ idempotencyKey });
      if (existing) {
        // Return existing expense instead of creating duplicate
        return res.status(200).json(existing);
      }
    }

    const expense = await Expense.create({
      amount,
      category,
      description,
      date,
      ...(idempotencyKey && { idempotencyKey }),
    });

    return res.status(201).json(expense);
  } catch (err) {
    // Duplicate key error (race condition)
    if (err.code === 11000) {
      const existing = await Expense.findOne({
        idempotencyKey: req.body.idempotencyKey,
      });
      return res.status(200).json(existing);
    }
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /expenses - List expenses with optional filters
router.get("/", async (req, res) => {
  try {
    const { category, sort } = req.query;

    // Build filter
    const filter = {};
    if (category && category.trim() !== "") {
      filter.category = { $regex: new RegExp(`^${category.trim()}$`, "i") };
    }

    // Build sort
    const sortOrder =
      sort === "date_desc" || sort === undefined
        ? { date: -1, createdAt: -1 }
        : { date: 1, createdAt: 1 };

    const expenses = await Expense.find(filter).sort(sortOrder);

    // Calculate total of visible expenses
    const total = expenses.reduce((sum, e) => {
      return sum + parseFloat(e.amount.toString());
    }, 0);

    res.json({
      expenses,
      total: parseFloat(total.toFixed(2)),
      count: expenses.length,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;