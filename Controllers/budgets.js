const { Budgets } = require("../Models/budgets")
const logger = require('../config/logger');

async function HandleGetBudgets(req, res) {
    try {
        const filter = { userId: req.userId };
        if (req.query.month) filter.month = Number(req.query.month);
        if (req.query.year) filter.year = Number(req.query.year);

        const allBudgets = await Budgets.find(filter);
        return res.json(allBudgets);
    } catch (error) {
        logger.error({ err: error }, 'Failed to get budgets');

        if (error.name === 'CastError') {
            return res.status(400).json({ error: 'Invalid query parameter format' });
        }
        return res.status(500).json({ error: 'Something went wrong' });
    }
}

async function HandleAddNewBudget(req, res) {
    try {
        const body = req.body;
        const newBudget = await Budgets.create({
            userId: req.userId,
            categoryId: body.categoryId,
            limit: body.limit,
            month: body.month,
            year: body.year,
        })
        return res.status(201).json(newBudget)
    } catch (error) {
        logger.error({ err: error, budgetId: req.params.id }, 'Failed to add budget');

        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: error.message });
        }
        if (error.name === 'CastError') {
            return res.status(400).json({ error: 'Invalid ID or field value' });
        }
        if (error.code === 11000) {
            return res.status(409).json({ error: 'This budget already exists' });
        }
        return res.status(500).json({ error: 'Something went wrong' });
    }
}
async function HandleUpdateBudget(req, res) {
    try {
        const id = req.params.id;
        const { categoryId, limit, month, year } = req.body || {};

        const updates = {};
        if (categoryId !== undefined) updates.categoryId = categoryId;
        if (limit !== undefined) updates.limit = limit;
        if (month !== undefined) updates.month = month;
        if (year !== undefined) updates.year = year;

        const updatedBudget = await Budgets.findOneAndUpdate(
            { _id: id, userId: req.userId }, // only the owner can update
            { $set: updates },
            { returnDocument: 'after', runValidators: true }
        ).populate('categoryId', 'name iconName colorHex');

        if (!updatedBudget) {
            return res.status(404).json({ error: 'Budget not found' });
        }

        return res.status(200).json(updatedBudget);
    } catch (error) {
        logger.error({ err: error, budgetId: req.params.id }, 'Failed to update budget');

        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: error.message });
        }
        if (error.name === 'CastError') {
            return res.status(400).json({ error: 'Invalid ID or field value' });
        }
        if (error.code === 11000) {
            return res.status(409).json({ error: 'This budget already exists' });
        }
        return res.status(500).json({ error: 'Something went wrong' });
    }
}

async function HandleDeleteBudget(req, res) {
    try {
        const id = req.params.id
        const deleteBudget = await Budgets.findOneAndDelete({ _id: id, userId: req.userId });
        if (!deleteBudget) {
            return res.status(404).json({ error: 'Budget not found' });
        };
        return res.status(200).json({
            message: 'Budget deleted successfully'
        });
    } catch (error) {
        logger.error({ err: error, budgetId: req.params.id }, 'Failed to delete budget');

        if (error.name === 'CastError') {
            return res.status(400).json({ error: 'Invalid budget ID' });
        }
        return res.status(500).json({ error: 'Something went wrong' });
    }

}

module.exports = { HandleGetBudgets, HandleAddNewBudget, HandleUpdateBudget, HandleDeleteBudget }