// backend/models/Transaction.js
const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    title: { type: String, required: true, trim: true },
    amount: { type: Number, required: true, min: 0 },
    type: { type: String, enum: ["income", "expense"], required: true },
    date: { type: Date, default: Date.now },
    note: { type: String, default: "" }
}, { timestamps: true });

// Index for fast monthly filtering on the Transactions & Analytics screens
transactionSchema.index({ userId: 1, date: -1 });

const Transactions = mongoose.model('Transaction', transactionSchema);
module.exports = { Transactions }