const express = require("express");
const router = express.Router();

const {
    getExpenses,
    addExpense,
    updateExpense,
    deleteExpense
} = require("../controllers/expenseController");

// GET all expenses
router.get("/", getExpenses);

// ADD expense
router.post("/", addExpense);

// UPDATE expense
router.put("/:id", updateExpense);

// DELETE expense
router.delete("/:id", deleteExpense);

module.exports = router;