const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const router = express.Router();

router.post('/apply', auth, async (req, res) => {
  try {
    const { referralCode } = req.body;
    const user = req.user;

    if (user.referredBy) {
      return res.status(400).json({ error: 'Already used a referral code' });
    }

    const referrer = await User.findOne({ referralCode });
    if (!referrer) {
      return res.status(404).json({ error: 'Invalid referral code' });
    }

    if (referrer._id.toString() === user._id.toString()) {
      return res.status(400).json({ error: 'Cannot use your own referral code' });
    }

    user.coins += 500;
    user.referredBy = referrer._id;
    await user.save();

    referrer.coins += 1000;
    referrer.referrals.push(user._id);
    await referrer.save();

    res.json({
      success: true,
      reward: 500,
      coins: user.coins
    });
  } catch (error) {
    res.status(500).json({ error: 'Referral application failed' });
  }
});

router.get('/stats', auth, async (req, res) => {
  try {
    const user = req.user;
    const referrals = await User.find({ 
      _id: { $in: user.referrals } 
    }).select('username level totalCoins');

    res.json({
      referralCode: user.referralCode,
      totalReferrals: user.referrals.length,
      referrals: referrals.map(r => ({
        username: r.username,
        level: r.level,
        totalCoins: r.totalCoins
      }))
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to load referral stats' });
  }
});

module.exports = router;
