const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ 
      $or: [{ email }, { username }] 
    });

    if (existingUser) {
      return res.status(400).json({ 
        error: 'Username or email already exists' 
      });
    }

    const user = new User({ username, email, password });
    user.referralCode = user.generateReferralCode();
    await user.save();

    const token = jwt.sign(
      { userId: user._id }, 
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.status(201).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        coins: user.coins,
        level: user.level,
        referralCode: user.referralCode
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const now = new Date();
    const lastLogin = new Date(user.lastLogin);
    const daysDiff = Math.floor((now - lastLogin) / (1000 * 60 * 60 * 24));

    if (daysDiff === 1) {
      user.loginStreak += 1;
    } else if (daysDiff > 1) {
      user.loginStreak = 1;
    }

    user.lastLogin = now;
    await user.save();

    const token = jwt.sign(
      { userId: user._id }, 
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        coins: user.coins,
        energy: user.energy,
        maxEnergy: user.maxEnergy,
        coinsPerTap: user.coinsPerTap,
        passiveIncome: user.passiveIncome,
        level: user.level,
        experience: user.experience,
        rank: user.rank,
        upgrades: user.upgrades,
        loginStreak: user.loginStreak,
        referralCode: user.referralCode
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

module.exports = router;
