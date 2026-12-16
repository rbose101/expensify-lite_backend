// backend/models/Budget.js
const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    limit: { type: Number, required: true, min: 1 },
    month: { type: Number, required: true, min: 1, max: 12 },
    year: { type: Number, required: true }
});

// Prevent duplicate budgets for the same category in the same month
budgetSchema.index({ userId: 1, categoryId: 1, month: 1, year: 1 }, { unique: true });
const Budgets = mongoose.model('Budget', budgetSchema);
module.exports = { Budgets }