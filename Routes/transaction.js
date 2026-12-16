const express = require('express')

const { HandleGetAllTransactions, HandleAddNewTransaction, HandleUpdateTransaction, HandleDeleteTransaction } = require('../Controllers/transaction')

const transactionRouter = express.Router()

//Transaction route

transactionRouter.get("/:userId", HandleGetAllTransactions)
transactionRouter.post("/", HandleAddNewTransaction)
transactionRouter.patch("/:id", HandleUpdateTransaction)
transactionRouter.delete("/:id", HandleDeleteTransaction)

module.exports = { transactionRouter }