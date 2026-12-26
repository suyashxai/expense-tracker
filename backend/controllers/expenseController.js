const Expense = require("../models/Expense");

// Get expenses belonging to logged-in user
const getExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find({
            user: req.user.id
        });

        res.status(200).json(expenses);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Add expense for logged-in user
const addExpense = async (req, res) => {
    try {
        const expense = await Expense.create({
            ...req.body,
            user: req.user.id
        });

        res.status(201).json({
            message: "Expense added successfully",
            data: expense
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


// Update user's own expense
const updateExpense = async (req, res) => {
    try {
        const updateData = { ...req.body };

        delete updateData.user;

        const expense = await Expense.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            updateData,
            { new: true, runValidators: true }
        );

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense updated successfully",
            data: expense
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


// Delete user's own expense
const deleteExpense = async (req, res) => {
    try {
        const expense = await Expense.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully"
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


module.exports = {
    getExpenses,
    addExpense,
    updateExpense,
    deleteExpense
};