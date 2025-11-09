const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const Upgrade = require('../models/Upgrade');
const router = express.Router();

const calculateUpgradeCost = (baseCost, level, multiplier) => {
  return Math.floor(baseCost * Math.pow(multiplier, level));
};

const getRequiredXP = (level) => {
  return Math.floor(100 * Math.pow(1.5, level - 1));
};

const ranks = [
  { name: 'Bronze', minLevel: 1 },
  { name: 'Silver', minLevel: 10 },
  { name: 'Gold', minLevel: 25 },
  { name: 'Platinum', minLevel: 50 },
  { name: 'Diamond', minLevel: 75 },
  { name: 'Master', minLevel: 100 }
];

const getRank = (level) => {
  for (let i = ranks.length - 1; i >= 0; i--) {
    if (level >= ranks[i].minLevel) {
      return ranks[i].name;
    }
  }
  return 'Bronze';
};

router.post('/tap', auth, async (req, res) => {
  try {
    const { taps } = req.body;
    const user = req.user;

    if (user.energy < taps) {
      return res.status(400).json({ error: 'Not enough energy' });
    }

    const multiplier = user.activeBooster?.multiplier || 1;
    const coinsEarned = user.coinsPerTap * taps * multiplier;

    user.coins += coinsEarned;
    user.totalCoins += coinsEarned;
    user.energy -= taps;
    user.experience += taps;

    const requiredXP = getRequiredXP(user.level);
    if (user.experience >= requiredXP) {
      user.level += 1;
      user.experience -= requiredXP;
      user.rank = getRank(user.level);
      user.coins += 1000 * user.level;
    }

    await user.save();

    res.json({
      coins: user.coins,
      energy: user.energy,
      experience: user.experience,
      level: user.level,
      rank: user.rank
    });
  } catch (error) {
    res.status(500).json({ error: 'Tap failed' });
  }
});

router.post('/upgrade', auth, async (req, res) => {
  try {
    const { upgradeId } = req.body;
    const user = req.user;

    const upgradeConfigs = {
      tapPower: { baseCost: 100, multiplier: 1.5, maxLevel: 50, effect: 1 },
      energyCapacity: { baseCost: 200, multiplier: 1.8, maxLevel: 30, effect: 50 },
      energyRegen: { baseCost: 300, multiplier: 2.0, maxLevel: 25, effect: 0.5 },
      autoClicker: { baseCost: 1000, multiplier: 2.5, maxLevel: 20, effect: 5 }
    };

    const config = upgradeConfigs[upgradeId];
    if (!config) {
      return res.status(400).json({ error: 'Invalid upgrade' });
    }

    const currentLevel = user.upgrades[upgradeId];
    if (currentLevel >= config.maxLevel) {
      return res.status(400).json({ error: 'Max level reached' });
    }

    const cost = calculateUpgradeCost(config.baseCost, currentLevel, config.multiplier);
    if (user.coins < cost) {
      return res.status(400).json({ error: 'Not enough coins' });
    }

    user.coins -= cost;
    user.upgrades[upgradeId] = currentLevel + 1;

    if (upgradeId === 'tapPower') {
      user.coinsPerTap = 1 + user.upgrades.tapPower;
    } else if (upgradeId === 'energyCapacity') {
      user.maxEnergy = 100 + (user.upgrades.energyCapacity * 50);
    } else if (upgradeId === 'autoClicker') {
      user.passiveIncome = user.upgrades.autoClicker * 5;
    }

    await user.save();

    res.json({
      success: true,
      newLevel: user.upgrades[upgradeId],
      cost,
      coins: user.coins,
      coinsPerTap: user.coinsPerTap,
      maxEnergy: user.maxEnergy,
      passiveIncome: user.passiveIncome
    });
  } catch (error) {
    res.status(500).json({ error: 'Upgrade failed' });
  }
});

router.post('/activate-booster', auth, async (req, res) => {
  try {
    const { boosterId } = req.body;
    const user = req.user;

    const boosters = {
      double_coins: { cost: 1000, multiplier: 2, duration: 300 },
      unlimited_energy: { cost: 2000, effect: 'no_energy_cost', duration: 120 },
      mega_boost: { cost: 5000, multiplier: 5, duration: 60 }
    };

    const booster = boosters[boosterId];
    if (!booster) {
      return res.status(400).json({ error: 'Invalid booster' });
    }

    if (user.coins < booster.cost) {
      return res.status(400).json({ error: 'Not enough coins' });
    }

    user.coins -= booster.cost;
    user.activeBooster = {
      type: boosterId,
      multiplier: booster.multiplier || 1,
      expiresAt: new Date(Date.now() + booster.duration * 1000)
    };

    await user.save();

    res.json({
      success: true,
      expiresAt: user.activeBooster.expiresAt
    });
  } catch (error) {
    res.status(500).json({ error: 'Booster activation failed' });
  }
});

router.post('/claim-offline', auth, async (req, res) => {
  try {
    const user = req.user;
    const now = Date.now();
    const lastActive = new Date(user.lastLogin).getTime();
    const offlineSeconds = Math.floor((now - lastActive) / 1000);
    const maxOfflineHours = 24;
    const cappedSeconds = Math.min(offlineSeconds, maxOfflineHours * 3600);
    
    const offlineEarnings = user.passiveIncome * cappedSeconds;

    user.coins += offlineEarnings;
    user.totalCoins += offlineEarnings;
    user.lastLogin = new Date();
    await user.save();

    res.json({
      offlineEarnings,
      duration: cappedSeconds,
      coins: user.coins
    });
  } catch (error) {
    res.status(500).json({ error: 'Claim failed' });
  }
});

router.get('/profile', auth, async (req, res) => {
  try {
    const user = req.user;
    res.json({
      username: user.username,
      coins: user.coins,
      totalCoins: user.totalCoins,
      energy: user.energy,
      maxEnergy: user.maxEnergy,
      coinsPerTap: user.coinsPerTap,
      passiveIncome: user.passiveIncome,
      level: user.level,
      experience: user.experience,
      rank: user.rank,
      upgrades: user.upgrades,
      loginStreak: user.loginStreak,
      referralCode: user.referralCode,
      referralCount: user.referrals.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to load profile' });
  }
});

module.exports = router;
