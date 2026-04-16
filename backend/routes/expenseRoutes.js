const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");
const auth = require("../middleware/authMiddleware");

// CREATE
router.post("/", auth, async (req, res) => {
  const expense = new Expense(req.body);
  await expense.save();
  res.json(expense);
});

// READ
router.get("/", auth, async (req, res) => {
  const expenses = await Expense.find();
  res.json(expenses);
});

// UPDATE
router.put("/:id", auth,async (req, res) => {
  const updated = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// DELETE
router.delete("/:id", auth,async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;