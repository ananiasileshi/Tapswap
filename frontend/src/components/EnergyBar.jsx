import React from 'react';
import { useGame } from '../contexts/GameContext';
import { Zap } from 'lucide-react';
import './EnergyBar.css';

const EnergyBar = () => {
  const { energy, maxEnergy } = useGame();
  const percentage = (energy / maxEnergy) * 100;

  return (
    <div className="energy-container">
      <div className="energy-bar">
        <div 
          className="energy-fill" 
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="energy-text">
        <Zap size={16} style={{ display: 'inline-block', marginRight: '6px', verticalAlign: 'middle' }} />
        {Math.floor(energy)}/{maxEnergy}
      </span>
    </div>
  );
};

export default EnergyBar;
