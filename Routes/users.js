const express = require('express')
const { registerUser, loginUser, updateUser, isMe } = require('../Controllers/users')
const authMiddleware = require('../middleware/authMiddleware');
const { authLimiter, registerLimiter } = require('../middleware/rateLimiter');

const userRouter = express.Router()

userRouter.post("/register", registerLimiter, registerUser)
userRouter.post("/login", authLimiter, loginUser)
userRouter.patch("/", authMiddleware, updateUser)
userRouter.get('/me', authMiddleware, isMe);

module.exports = { userRouter }