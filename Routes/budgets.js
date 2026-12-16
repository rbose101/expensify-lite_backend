const express = require('express')
const { HandleGetBudgets, HandleAddNewBudget, HandleDeleteBudget, HandleUpdateBudget } = require('../Controllers/budgets')

const budgetRouter = express.Router()

//Budgets Route

budgetRouter.post("/", HandleAddNewBudget)
budgetRouter.get("/", HandleGetBudgets)
budgetRouter.patch("/:id", HandleUpdateBudget)
budgetRouter.delete('/:id', HandleDeleteBudget);




module.exports = { budgetRouter }