const express = require('express')
const { HandleGetAllBudgets, HandleAddNewBudget, HandleDeleteBudget } = require('../Controllers/budgets')
const { HandleGetAllCategories, HandleAddNewCategory } = require('../Controllers/categories')
const { HandleGetAllTransactions, HandleAddNewTransaction, HandleUpdateTransaction } = require('../Controllers/transaction')
const { registerUser, loginUser } = require('../Controllers/users')

const router = express.Router()

//Budgets Route

router.post("/add_budget", HandleAddNewBudget)
router.get("/budgets/:userId", HandleGetAllBudgets)
router.patch("/update_budget/:id")
router.delete('/:id', HandleDeleteBudget);

//Categories route

router.get("/categories/:userId", HandleGetAllCategories)
router.post("/add_category/", HandleAddNewCategory)

//Transaction route

router.get("/transactions/:userId", HandleGetAllTransactions)
router.post("/add_transaction", HandleAddNewTransaction)
router.patch("/update_transaction/:id", HandleUpdateTransaction)

//User route
router.post("/register", registerUser)
router.post("/login", loginUser)

module.exports = { router }