require('dotenv').config();
const express = require('express')
const { connectDB } = require('./config/mongoose');
const { budgetRouter } = require('./Routes/budgets');
const { transactionRouter } = require('./Routes/transaction');
const { categoryRouter } = require('./Routes/categories');
const { userRouter } = require('./Routes/users');
const cors = require("cors");
const corsOptions = require('./config/cors.js');
const { default: helmet } = require('helmet');
const logger = require('./config/logger.js');
const { pinoHttp } = require('pino-http');
const authMiddleware = require('./middleware/authMiddleware.js');

const app = express()

app.use(helmet())
app.use(cors(corsOptions))
app.use(express.json());
app.use(pinoHttp({ logger }));

connectDB();

app.get("/", (req, res) => {
    res.send("Expensify Lite server is running");
});

app.use("/api/budgets", authMiddleware, budgetRouter)
app.use("/api/transactions", authMiddleware, transactionRouter)
app.use("/api/categories", authMiddleware, categoryRouter)
app.use("/api/users", userRouter)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    logger.info(`Server listening on http://localhost:${PORT}`);
});