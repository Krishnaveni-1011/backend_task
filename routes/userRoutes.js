// routes/userRoutes.js
const express = require('express');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const router = express.Router();

router.get('/', (req, res) => {
  res.send('User routes are working!');
});

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).send({ error: 'Name, email and password are required' });

    // Check existing user
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).send({ error: 'Email already registered' });

    const user = new User({ name, email, password });
    await user.save();

    // Generate token
    const token = jwt.sign({ _id: user._id.toString() }, process.env.JWT_SECRET_KEY, { expiresIn: '7d' });

    res.status(201).send({ user: user.toJSON(), token, message: 'User created successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: 'Server error during registration' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).send({ error: 'Email and password are required' });

    const user = await User.findOne({ email });
    if (!user) return res.status(400).send({ error: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).send({ error: 'Invalid credentials' });

    const token = jwt.sign({ _id: user._id.toString() }, process.env.JWT_SECRET_KEY, { expiresIn: '7d' });

    res.send({ user: user.toJSON(), token, message: 'Logged in successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: 'Server error during login' });
  }
});

module.exports = router;
