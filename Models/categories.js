const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    name: { type: String, required: true, trim: true },
    type: { type: String, enum: ['income', 'expense'], required: true },
    iconName: { type: String, default: 'category' },
    colorHex: { type: String, default: '#20C9C9' }
});
const Categories = mongoose.model('Category', categorySchema);
module.exports = { Categories }