require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIO = require('socket.io');
const schedule = require('node-schedule');

const authRoutes = require('./routes/auth');
const gameRoutes = require('./routes/game');
const leaderboardRoutes = require('./routes/leaderboard');
const referralRoutes = require('./routes/referral');
const User = require('./models/User');

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/tap-game', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

app.use('/api/auth', authRoutes);
app.use('/api/game', gameRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/referral', referralRoutes);

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-room', (userId) => {
    socket.join(userId);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const energyRegeneration = async () => {
  try {
    const users = await User.find({ energy: { $lt: mongoose.connection.model('User').schema.path('maxEnergy').options.default } });
    
    for (const user of users) {
      const regenRate = 1 + (user.upgrades.energyRegen * 0.5);
      const newEnergy = Math.min(user.energy + regenRate, user.maxEnergy);
      
      if (newEnergy !== user.energy) {
        user.energy = newEnergy;
        await user.save();
        
        io.to(user._id.toString()).emit('energy-update', { energy: user.energy });
      }
    }
  } catch (error) {
    console.error('Energy regeneration error:', error);
  }
};

setInterval(energyRegeneration, 1000);

const passiveIncome = async () => {
  try {
    const users = await User.find({ passiveIncome: { $gt: 0 } });
    
    for (const user of users) {
      user.coins += user.passiveIncome;
      user.totalCoins += user.passiveIncome;
      await user.save();
      
      io.to(user._id.toString()).emit('passive-income', { 
        coins: user.coins,
        earned: user.passiveIncome
      });
    }
  } catch (error) {
    console.error('Passive income error:', error);
  }
};

setInterval(passiveIncome, 1000);

schedule.scheduleJob('0 0 * * *', async () => {
  try {
    await User.updateMany({}, {
      $set: { 
        dailyTasksCompleted: [],
        lastTaskReset: new Date()
      }
    });
    console.log('Daily tasks reset');
  } catch (error) {
    console.error('Task reset error:', error);
  }
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = { app, io };
