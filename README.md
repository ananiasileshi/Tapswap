# 🎮 TapSwap - Telegram Tap-to-Earn Game

A modern, full-stack tap-to-earn game with real-time features, leaderboards, daily tasks, and mini-games.

## ✨ Features

- 💰 **Tap to Earn** - Click the coin to earn rewards
- ⚡ **Energy System** - Auto-regenerating energy mechanics
- 🛒 **Upgrade Shop** - Boost tap power, energy capacity, and passive income
- 🏆 **Leaderboard** - Compete with other players
- 🎯 **Daily Tasks** - Complete challenges for bonus rewards
- 🎡 **Spin Wheel** - Try your luck for big prizes
- 👥 **Referral System** - Invite friends and earn bonuses
- 🚀 **Boosters** - Temporary power-ups (2x coins, unlimited energy, 5x coins)
- 📊 **Level System** - Progress through ranks from Bronze to Diamond

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Lucide React (icons)
- Socket.io Client
- Axios

**Backend:**
- Node.js + Express
- MongoDB (Atlas)
- Socket.io (real-time updates)
- JWT Authentication

## 📦 Installation

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account

### Setup

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd Tapswap
```

2. **Backend Setup**
```bash
cd backend
npm install
```

Create `.env` file in `backend/` folder:
```env
MONGODB_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key
PORT=3001
CLIENT_URL=http://localhost:3000
```

3. **Frontend Setup**
```bash
cd frontend
npm install
```

4. **Seed Database (Optional)**
```bash
cd backend
node scripts/seed.js
```

## 🚀 Running the App

**Start Backend:**
```bash
cd backend
npm run dev
```

**Start Frontend:**
```bash
cd frontend
npm start
```

Visit: **http://localhost:3000**

## 🎮 How to Play

1. **Register/Login** - Create an account
2. **Tap the Coin** - Earn coins with each tap
3. **Upgrade** - Visit the shop to boost your stats
4. **Complete Tasks** - Finish daily challenges
5. **Spin the Wheel** - Test your luck (costs 100 coins)
6. **Climb the Ranks** - Level up and reach Diamond rank
7. **Invite Friends** - Share your referral code for bonuses

## 📱 Game Mechanics

- **Energy**: Each tap costs 1 energy (regenerates over time)
- **Coins per Tap**: Upgradeable (starts at 1, max 51)
- **Levels**: Earn XP to level up (1-50+)
- **Ranks**: Bronze → Silver → Gold → Platinum → Diamond
- **Passive Income**: Auto-clicker upgrade earns coins while idle

## 🎨 Design

- Clean, professional UI with Lucide icons
- Solid color palette (no gradients)
- Smooth animations and transitions
- Responsive design
- Dark theme optimized

## 📁 Project Structure

```
Tapswap/
├── backend/
│   ├── models/        # MongoDB schemas
│   ├── routes/        # API endpoints
│   ├── scripts/       # Database seeding
│   └── server.js      # Express + Socket.io server
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── contexts/      # Context API
│   │   └── utils/         # Helper functions
│   └── public/
└── README.md
```

## 🔐 API Endpoints

- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/game/profile` - Get user profile
- `POST /api/game/tap` - Process tap action
- `POST /api/game/purchase-upgrade` - Buy upgrade
- `POST /api/game/activate-booster` - Activate booster
- `GET /api/leaderboard` - Get top players
- `POST /api/referral/apply` - Apply referral code

## 🌟 Key Features Details

### Upgrades
- **Tap Power** (1-50): +1 coin per tap
- **Energy Capacity** (1-30): +50 max energy
- **Energy Regen** (1-25): +0.5 regen/sec
- **Auto Tapper** (1-20): +5 passive income/sec

### Boosters
- **2x Coins** - 5 minutes, costs 1000 coins
- **Unlimited Energy** - 2 minutes, costs 2000 coins
- **5x Coins** - 1 minute, costs 5000 coins

### Spin Wheel Prizes
- 40% - 100 coins
- 30% - 500 coins
- 20% - 1000 coins
- 8% - 5000 coins
- 2% - 10,000 coins

## 📄 License

MIT License - feel free to use for learning or commercial projects.

## 🤝 Contributing

Contributions welcome! Feel free to open issues or submit pull requests.

---

**Made with ❤️ using React & Node.js**
