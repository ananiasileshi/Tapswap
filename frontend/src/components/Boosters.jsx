import React from 'react';
import { useGame } from '../contexts/GameContext';
import { boosters } from '../utils/calculations';
import './Boosters.css';

const Boosters = ({ onClose }) => {
  const { coins, activateBooster } = useGame();

  const handleActivate = async (boosterId) => {
    const result = await activateBooster(boosterId);
    if (result.success) {
      onClose();
    } else {
      alert(result.error);
    }
  };

  const formatDuration = (seconds) => {
    if (seconds >= 60) {
      return `${Math.floor(seconds / 60)} min`;
    }
    return `${seconds} sec`;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🚀 Boosters</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="boosters-list">
          {boosters.map(booster => {
            const canAfford = coins >= booster.cost;

            return (
              <div className="booster-item" key={booster.id}>
                <div className="booster-icon">{booster.icon}</div>
                <div className="booster-info">
                  <h3>{booster.name}</h3>
                  <p>Duration: {formatDuration(booster.duration)}</p>
                  {booster.multiplier && (
                    <p className="booster-effect">{booster.multiplier}x Coins!</p>
                  )}
                </div>
                <button
                  className={`booster-btn ${!canAfford ? 'disabled' : ''}`}
                  onClick={() => handleActivate(booster.id)}
                  disabled={!canAfford}
                >
                  {booster.cost} 💰
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Boosters;
