const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const { type = 'global', limit = 50 } = req.query;

    let query = {};
    if (type === 'friends') {
      query = { _id: { $in: req.user.referrals } };
    }

    const players = await User.find(query)
      .select('username totalCoins level rank')
      .sort({ totalCoins: -1 })
      .limit(parseInt(limit));

    const leaderboard = players.map((player, index) => ({
      position: index + 1,
      username: player.username,
      totalCoins: player.totalCoins,
      level: player.level,
      rank: player.rank
    }));

    res.json({ players: leaderboard });
  } catch (error) {
    res.status(500).json({ error: 'Failed to load leaderboard' });
  }
});

module.exports = router;
