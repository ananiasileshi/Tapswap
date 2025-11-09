export const calculateUpgradeCost = (baseCost, level, multiplier) => {
  return Math.floor(baseCost * Math.pow(multiplier, level));
};

export const getRequiredXP = (level) => {
  return Math.floor(100 * Math.pow(1.5, level - 1));
};

export const formatNumber = (num) => {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(2) + 'B';
  }
  if (num >= 1000000) {
    return (num / 1000000).toFixed(2) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(2) + 'K';
  }
  return num.toFixed(0);
};

export const getRank = (level) => {
  const ranks = [
    { name: 'Bronze', minLevel: 1, color: '#CD7F32' },
    { name: 'Silver', minLevel: 10, color: '#C0C0C0' },
    { name: 'Gold', minLevel: 25, color: '#FFD700' },
    { name: 'Platinum', minLevel: 50, color: '#E5E4E2' },
    { name: 'Diamond', minLevel: 75, color: '#B9F2FF' },
    { name: 'Master', minLevel: 100, color: '#FF4500' }
  ];

  for (let i = ranks.length - 1; i >= 0; i--) {
    if (level >= ranks[i].minLevel) {
      return ranks[i];
    }
  }
  return ranks[0];
};

export const upgradeConfigs = [
  {
    id: 'tapPower',
    name: 'Tap Power',
    baseCost: 100,
    costMultiplier: 1.5,
    effect: 1,
    maxLevel: 50,
    description: 'Increases coins earned per tap',
    icon: 'timer'
  },
  {
    id: 'energyCapacity',
    name: 'Energy Tank',
    baseCost: 200,
    costMultiplier: 1.8,
    effect: 50,
    maxLevel: 30,
    description: 'Increases maximum energy',
    icon: '⚡'
  },
  {
    id: 'energyRegen',
    name: 'Energy Regeneration',
    baseCost: 300,
    costMultiplier: 2.0,
    effect: 0.5,
    maxLevel: 25,
    description: 'Faster energy recovery',
    icon: '🔄'
  },
  {
    id: 'autoClicker',
    name: 'Auto Tapper',
    baseCost: 1000,
    costMultiplier: 2.5,
    effect: 5,
    maxLevel: 20,
    description: 'Earns coins automatically',
    icon: '⚙'
  }
];

export const boosters = [
  {
    id: 'double_coins',
    name: '2x Coins',
    multiplier: 2,
    duration: 300,
    cost: 1000,
    icon: '💰'
  },
  {
    id: 'unlimited_energy',
    name: 'Unlimited Energy',
    effect: 'no_energy_cost',
    duration: 120,
    cost: 2000,
    icon: '⚡'
  },
  {
    id: 'mega_boost',
    name: '5x Coins',
    multiplier: 5,
    duration: 60,
    cost: 5000,
    icon: '🚀'
  }
];

export const dailyTasks = [
  {
    id: 'tap_1000',
    title: 'Tap Master',
    description: 'Tap 1000 times',
    type: 'tap',
    target: 1000,
    reward: 500,
    icon: '👆'
  },
  {
    id: 'play_10min',
    title: 'Dedicated Player',
    description: 'Play for 10 minutes',
    type: 'time',
    target: 600,
    reward: 300,
    icon: '⏰'
  },
  {
    id: 'upgrade_any',
    title: 'Investor',
    description: 'Purchase any upgrade',
    type: 'upgrade',
    target: 1,
    reward: 200,
    icon: '📈'
  },
  {
    id: 'earn_10k',
    title: 'Money Maker',
    description: 'Earn 10,000 coins',
    type: 'earn',
    target: 10000,
    reward: 1000,
    icon: '💵'
  }
];
