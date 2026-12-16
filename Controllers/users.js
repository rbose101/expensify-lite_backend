const { Categories } = require('../Models/categories');
const User = require('../Models/users');
const jwt = require('jsonwebtoken');

const DEFAULT_CATEGORIES = [
    { name: 'Food', type: 'expense' },
    { name: 'Transport', type: 'expense' },
    { name: 'Salary', type: 'income' },
];

// Register a new user
async function registerUser(req, res) {
    try {
        const { name, email, password, monthlyCap } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already registered' });
        }

        const user = await User.create({
            name,
            email,
            passwordHash: password,
            monthlyCap: monthlyCap ?? 2000,
        });

        const userCategories = DEFAULT_CATEGORIES.map((category) => ({
            ...category,
            userId: user._id,
        }));

        await Categories.insertMany(userCategories);

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
            expiresIn: '7d',
        });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            monthlyCap: user.monthlyCap,
            token,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Login an existing user
async function loginUser(req, res) {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email }).select('+passwordHash');
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
            expiresIn: '7d',
        });

        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            monthlyCap: user.monthlyCap,
            token,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function updateUser(req, res) {
    try {
        const { userId } = req.params; // or req.body.userId depending on your route
        const { name, email, currency, currentPassword, password } = req.body;

        const user = await User.findById(userId).select('+passwordHash');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        if (name !== undefined && name.trim()) user.name = name.trim();
        if (email !== undefined && email.trim()) user.email = email.trim();
        if (currency !== undefined) user.currency = currency;

        if (password) {
            if (!currentPassword) {
                return res.status(400).json({ error: 'Current password is required' });
            }
            const isMatch = await user.comparePassword(currentPassword);
            if (!isMatch) {
                return res.status(401).json({ error: 'Current password is incorrect' });
            }
            user.passwordHash = password; // Triggers pre('save') hashing
        }

        await user.save();
        return res.status(200).json({ user });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ error: 'Email is already in use' });
        }
        return res.status(400).json({ error: error.message });
    }
}

async function isMe(req, res) {
    try {
        const user = await User.findById(req.userId).select('-passwordHash');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ user });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
}

module.exports = { registerUser, loginUser, updateUser, isMe };