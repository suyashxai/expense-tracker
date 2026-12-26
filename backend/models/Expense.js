const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    title: {
        type: String,
        required: [true, "Expense title is required"],
        trim: true,
        minlength: [2, "Title must contain at least 2 characters"]
    },

    amount: {
        type: Number,
        required: [true, "Amount is required"],
        min: [0.01, "Amount must be greater than zero"]
    },

    category: {
        type: String,
        required: [true, "Category is required"],
        enum: ["Food", "Travel", "Shopping", "Bills", "Other"]
    },

    date: {
        type: Date,
        default: Date.now
    }
});

const Expense = mongoose.model("Expense", expenseSchema);

module.exports = Expense;