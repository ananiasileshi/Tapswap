import React, { useState } from 'react';
import { useGame } from '../contexts/GameContext';
import { Gamepad2, X, CircleDollarSign } from 'lucide-react';
import './MiniGames.css';

const MiniGames = ({ onClose }) => {
  const { coins, setCoins } = useGame();
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);

  const wheelSegments = [
    { prize: 100, probability: 0.4, color: '#3b82f6' },
    { prize: 500, probability: 0.3, color: '#10b981' },
    { prize: 1000, probability: 0.2, color: '#8b5cf6' },
    { prize: 5000, probability: 0.08, color: '#f59e0b' },
    { prize: 10000, probability: 0.02, color: '#ef4444' }
  ];

  const spinWheel = async () => {
    if (spinning || coins < 100) return;

    setCoins(coins - 100);
    setSpinning(true);
    setResult(null);

    const random = Math.random();
    let cumulative = 0;
    let prize = 100;

    for (const segment of wheelSegments) {
      cumulative += segment.probability;
      if (random <= cumulative) {
        prize = segment.prize;
        break;
      }
    }

    setTimeout(() => {
      setSpinning(false);
      setResult(prize);
      setCoins(prev => prev + prize);
    }, 3500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content minigames-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2><Gamepad2 size={24} style={{ display: 'inline-block', marginRight: '10px', verticalAlign: 'middle' }} />Mini Games</h2>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>
        
        <div className="minigame-section">
          <h3>Spin the Wheel</h3>
          <p>Cost: 100 coins</p>
          
          <div className="wheel-container">
            <div className="wheel-pointer"></div>
            <div className={`wheel ${spinning ? 'spinning' : ''}`}>
              {wheelSegments.map((segment, index) => (
                <div 
                  key={index}
                  className="wheel-segment"
                  style={{ 
                    background: segment.color,
                    transform: `rotate(${index * 72}deg)`
                  }}
                >
                  <span className="segment-text" style={{ transform: `rotate(${36}deg)` }}>
                    {segment.prize}
                  </span>
                </div>
              ))}
              <div className="wheel-center"></div>
            </div>
          </div>

          <button 
            className="spin-btn"
            onClick={spinWheel}
            disabled={spinning || coins < 100}
          >
            {spinning ? 'Spinning...' : 'Spin (100 Coins)'}
          </button>

          {result && (
            <div className="result-popup">
              <h2>You won!</h2>
              <p className="prize-amount">
                <CircleDollarSign size={32} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '8px' }} />
                {result}
              </p>
            </div>
          )}
        </div>

        <div className="minigame-section">
          <h3>Scratch Card</h3>
          <p>Coming Soon!</p>
          <div className="scratch-card disabled">
            <div className="scratch-grid">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="scratch-cell">?</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiniGames;
