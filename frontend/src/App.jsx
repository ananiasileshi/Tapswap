import React, { useState } from 'react';
import { GameProvider, useGame } from './contexts/GameContext';
import Auth from './components/Auth';
import TapArea from './components/TapArea';
import EnergyBar from './components/EnergyBar';
import Shop from './components/Shop';
import Leaderboard from './components/Leaderboard';
import DailyTasks from './components/DailyTasks';
import MiniGames from './components/MiniGames';
import Referral from './components/Referral';
import { formatNumber, getRequiredXP, getRank, boosters } from './utils/calculations';
import { LogOut, ShoppingBag, ListTodo, Gamepad2, Trophy, Users, Coins } from 'lucide-react';
import './App.css';

const GameScreen = () => {
  const {
    user,
    token,
    coins,
    passiveIncome,
    level,
    experience,
    rank,
    activeBooster,
    logout
  } = useGame();

  const [view, setView] = useState(null);

  const rankInfo = getRank(level);
  const requiredXP = getRequiredXP(level);
  const xpProgress = (experience / requiredXP) * 100;

  const remainingTime = activeBooster?.expiresAt 
    ? Math.max(0, Math.floor((new Date(activeBooster.expiresAt) - Date.now()) / 1000))
    : 0;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="game-container">
      <header className="game-header">
        <div className="user-info">
          <span className="username">{user?.username || 'Player'}</span>
          <div className="level-info">
            <span className="level">Lvl {level}</span>
            <span className="rank" style={{ color: rankInfo.color }}>{rank}</span>
          </div>
        </div>
        <button className="logout-btn" onClick={logout}>
          <LogOut size={20} />
        </button>
      </header>

      <div className="currency-display">
        <div className="coin-count">
          <Coins size={32} className="coin-icon" />
          {formatNumber(coins)}
        </div>
        {passiveIncome > 0 && (
          <div className="passive-income">+{passiveIncome}/s</div>
        )}
      </div>

      <div className="xp-bar-container">
        <div className="xp-bar">
          <div className="xp-fill" style={{ width: `${xpProgress}%` }} />
        </div>
        <span className="xp-text">{experience}/{requiredXP} XP</span>
      </div>

      <EnergyBar />

      {activeBooster && remainingTime > 0 && (
        <div className="booster-active">
          <span>
            {boosters.find(b => b.id === activeBooster.type)?.name} Active!
          </span>
          <span className="booster-timer">{formatTime(remainingTime)}</span>
        </div>
      )}

      <TapArea />

      <nav className="bottom-nav">
        <button onClick={() => setView('shop')} className={view === 'shop' ? 'active' : ''}>
          <ShoppingBag size={24} />
          <span>Shop</span>
        </button>
        <button onClick={() => setView('tasks')} className={view === 'tasks' ? 'active' : ''}>
          <ListTodo size={24} />
          <span>Tasks</span>
        </button>
        <button onClick={() => setView('minigames')} className={view === 'minigames' ? 'active' : ''}>
          <Gamepad2 size={24} />
          <span>Games</span>
        </button>
        <button onClick={() => setView('leaderboard')} className={view === 'leaderboard' ? 'active' : ''}>
          <Trophy size={24} />
          <span>Rank</span>
        </button>
        <button onClick={() => setView('referral')} className={view === 'referral' ? 'active' : ''}>
          <Users size={24} />
          <span>Invite</span>
        </button>
      </nav>

      {view === 'shop' && <Shop onClose={() => setView(null)} />}
      {view === 'tasks' && <DailyTasks onClose={() => setView(null)} />}
      {view === 'minigames' && <MiniGames onClose={() => setView(null)} />}
      {view === 'leaderboard' && <Leaderboard onClose={() => setView(null)} token={token} />}
      {view === 'referral' && <Referral onClose={() => setView(null)} />}
    </div>
  );
};

const App = () => {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
};

const AppContent = () => {
  const { token } = useGame();
  return token ? <GameScreen /> : <Auth />;
};

export default App;
