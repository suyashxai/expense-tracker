const express = require("express");
const router = express.Router();

const {
    getExpenses,
    addExpense,
    updateExpense,
    deleteExpense
} = require("../controllers/expenseController");

const protect = require("../middleware/authMiddleware");

// GET all expenses (login required)
router.get("/", protect, getExpenses);

// ADD expense (login required)
router.post("/", protect, addExpense);

// UPDATE expense (login required)
router.put("/:id", protect, updateExpense);

// DELETE expense (login required)
router.delete("/:id", protect, deleteExpense);

module.exports = router;