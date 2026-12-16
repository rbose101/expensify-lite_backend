const express = require('express')
const { HandleGetAllBudgets, HandleAddNewBudget, HandleDeleteBudget, HandleUpdateBudget } = require('../Controllers/budgets')

const budgetRouter = express.Router()

//Budgets Route

budgetRouter.post("/", HandleAddNewBudget)
budgetRouter.get("/:userId", HandleGetAllBudgets)
budgetRouter.patch("/:id", HandleUpdateBudget)
budgetRouter.delete('/:id', HandleDeleteBudget);




module.exports = { budgetRouter }