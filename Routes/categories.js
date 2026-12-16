const express = require('express')
const { HandleGetAllCategories, HandleAddNewCategory, HandleUpdateCategory, HandleDeleteCategory } = require('../Controllers/categories')

const categoryRouter = express.Router()

//Categories route

categoryRouter.get("/:userId", HandleGetAllCategories)
categoryRouter.post("/", HandleAddNewCategory)
categoryRouter.patch("/:id", HandleUpdateCategory)
categoryRouter.delete("/:id", HandleDeleteCategory)

module.exports = { categoryRouter }