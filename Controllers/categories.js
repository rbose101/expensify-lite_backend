const { Categories } = require("../Models/categories");
const logger = require('../config/logger');

async function HandleGetAllCategories(req, res) {
    try {
        const userId = req.userId;
        const allCategories = await Categories.find({ userId: userId });
        return res.json(allCategories);
    } catch (error) {
        if (error.name === "CastError")
            return res.status(400).json({ error: 'Invalid query parameter format' });
        return res.status(500).json({ error: "Internal Server Error" })
    }

}

async function HandleAddNewCategory(req, res) {
    try {
        const body = req.body
        const newCategotirs = await Categories.create({
            userId: req.userId,
            name: body.name,
            type: body.type,
            iconName: body.iconName,
            colorHex: body.colorHex
        })
        return res.status(201).json(newCategotirs)
    } catch (error) {
        logger.error({ err: error, categoryId: req.params.id }, 'Failed to update budget');

        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: error.message });
        }
        if (error.name === 'CastError') {
            return res.status(400).json({ error: 'Invalid ID or field value' });
        }
        if (error.code === 11000) {
            return res.status(409).json({ error: 'This category already exists' });
        }
        return res.status(500).json({ error: 'Something went wrong' });
    }
}

async function HandleUpdateCategory(req, res) {
    try {
        const id = req.params.id;
        const { name, type, iconName, colorHex, userId } = req.body || {}
        const updates = {}
        if (name !== undefined) updates.name = name;
        if (type !== undefined) updates.type = type;
        if (iconName !== undefined) updates.iconName = iconName;
        if (colorHex !== undefined) updates.colorHex = colorHex;

        const updatedCategory = await Categories.findOneAndUpdate(
            { _id: id, userId: req.userId },
            { $set: updates },
            { returnDocument: 'after', runValidators: true }
        );

        if (!updatedCategory) {
            return res.status(404).json({ error: 'Category not found or cannot be edited' });
        }
        return res.status(200).json(updatedCategory)
    } catch (error) {
        logger.error({ err: error, categoryId: req.params.id }, 'Failed to update budget');

        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: error.message });
        }
        if (error.name === 'CastError') {
            return res.status(400).json({ error: 'Invalid ID or field value' });
        }
        if (error.code === 11000) {
            return res.status(409).json({ error: 'This category already exists' });
        }
        return res.status(500).json({ error: 'Something went wrong' });
    }
}

async function HandleDeleteCategory(req, res) {
    try {
        const id = req.params.id
        const deleteCategory = await Categories.findOneAndDelete({ _id: id, userId: req.userId });
        if (!deleteCategory) {
            return res.status(404).json({ error: 'Category not found' });
        };
        return res.status(200).json({
            message: 'Transactions deleted successfully'
        });
    } catch (error) {
        logger.error({ err: error, categoryId: req.params.id }, 'Failed to delete category');

        if (error.name === 'CastError') {
            return res.status(400).json({ error: 'Invalid category ID' });
        }
        return res.status(500).json({ error: 'Something went wrong' });
    }

}
module.exports = { HandleGetAllCategories, HandleAddNewCategory, HandleUpdateCategory, HandleDeleteCategory }