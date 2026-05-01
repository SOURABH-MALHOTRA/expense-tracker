const validateExpense = (req, res, next) => {
  const { amount, category, date } = req.body;

  if (amount === undefined || amount === null || amount === "") {
    return res.status(400).json({ error: "Amount is required" });
  }

  const parsedAmount = parseFloat(amount);
  if (isNaN(parsedAmount) || parsedAmount <= 0) {
    return res.status(400).json({ error: "Amount must be a positive number" });
  }

  if (!category || category.trim() === "") {
    return res.status(400).json({ error: "Category is required" });
  }

  if (!date) {
    return res.status(400).json({ error: "Date is required" });
  }

  const parsedDate = new Date(date);
  if (isNaN(parsedDate.getTime())) {
    return res.status(400).json({ error: "Invalid date format" });
  }

  // Attach cleaned values
  req.cleanBody = {
    amount: parsedAmount,
    category: category.trim(),
    description: req.body.description?.trim() || "",
    date: parsedDate,
  };

  next();
};

module.exports = { validateExpense };