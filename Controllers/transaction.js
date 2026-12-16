const { Transactions } = require("../Models/transaction");
const logger = require('../config/logger');

async function HandleAddNewTransaction(req, res) {
    const body = req.body;
    try {
        const newTransaction = await Transactions.create({
            userId: req.userId,
            categoryId: body.categoryId,
            title: body.title,
            amount: body.amount,
            date: body.date,
            type: body.type,
            note: body.note
        });

        const populatedTransaction = await newTransaction.populate(
            'categoryId',
            'name iconName colorHex'
        );

        return res.status(201).json(populatedTransaction);
    } catch (error) {
        logger.error({ err: error, transactionId: req.params.id }, 'Failed to add transaction');

        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: error.message });
        }
        if (error.name === 'CastError') {
            return res.status(400).json({ error: 'Invalid ID or field value' });
        }
        return res.status(500).json({ error: 'Something went wrong' });
    }
}

async function HandleGetAllTransactions(req, res) {
    try {
        const userId = req.userId;
        const Alltransactions = await Transactions.find({ userId: userId }).populate('categoryId', 'name iconName colorHex')
            .sort({ date: -1 });
        return res.json(Alltransactions);
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ error: 'Invalid query parameter format' });
        }
        return res.status(500).json({ error: 'Internal server error' });
    }
}

async function HandleUpdateTransaction(req, res) {
    try {
        const { id } = req.params; // Pass transaction _id in URL: PATCH /transactions/:id
        const { amount, categoryId, date, type, title, note } = req.body || {};

        // Build an object with ONLY the fields that were actually sent
        const updates = {};
        if (amount !== undefined) updates.amount = amount;
        if (categoryId !== undefined) updates.categoryId = categoryId;
        if (date !== undefined) updates.date = date;
        if (type !== undefined) updates.type = type;
        if (title !== undefined) updates.title = title;
        if (note !== undefined) updates.note = note;


        const updatedTransaction = await Transactions.findOneAndUpdate(
            { _id: id, userId: req.userId }, // Ensures users can only edit their own transactions
            { $set: updates },   // Only modifies keys present in 'updates'
            { returnDocument: 'after', runValidators: true } // Returns the updated document instead of the old one
        ).populate('categoryId', 'name iconName colorHex');

        if (!updatedTransaction) {
            return res.status(404).json({ error: 'Transaction not found' });
        }

        return res.status(200).json(updatedTransaction);
    } catch (error) {
        logger.error({ err: error, transactionId: req.params.id }, 'Failed to update transaction');

        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: error.message });
        }
        if (error.name === 'CastError') {
            return res.status(400).json({ error: 'Invalid ID or field value' });
        }
        return res.status(500).json({ error: 'Something went wrong' });
    }
}
async function HandleDeleteTransaction(req, res) {
    try {
        const id = req.params.id
        const deleteTransaction = await Transactions.findOneAndDelete({ _id: id, userId: req.userId });
        if (!deleteTransaction) {
            return res.status(404).json({ error: 'Transaction not found' });
        };
        return res.status(200).json({
            message: 'Transactions deleted successfully'
        });
    } catch (error) {
        logger.error({ err: error, transactionId: req.params.id }, 'Failed to delete budget');

        if (error.name === 'CastError') {
            return res.status(400).json({ error: 'Invalid transaction ID' });
        }
        return res.status(500).json({ error: 'Something went wrong' });
    }

}

module.exports = { HandleAddNewTransaction, HandleGetAllTransactions, HandleUpdateTransaction, HandleDeleteTransaction }