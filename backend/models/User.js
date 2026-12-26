const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// User schema
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    password: {
        type: String,
        required: true,
        minlength: 8
    }

});

// Hash password before saving
userSchema.pre("save", async function () {

    if (!this.isModified("password")) {
        return;
    }

    this.password = await bcrypt.hash(this.password, 12);

});

// Check password during login
userSchema.methods.comparePassword = async function (enteredPassword) {

    return bcrypt.compare(enteredPassword, this.password);

};

// Create User model
const User = mongoose.model("User", userSchema);

module.exports = User;