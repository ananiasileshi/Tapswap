import React from 'react';
import { useGame } from '../contexts/GameContext';
import { CircleDollarSign } from 'lucide-react';
import './TapArea.css';

const TapArea = () => {
  const { handleTap, tapping, floatingNumbers, coinsPerTap } = useGame();

  const triggerHaptic = () => {
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }
  };

  const onTap = () => {
    handleTap();
    triggerHaptic();
  };

  return (
    <div className="tap-area" onClick={onTap}>
      <div className={`coin-image ${tapping ? 'bounce' : ''}`}>
        <div className="coin">
          <CircleDollarSign size={120} strokeWidth={2} />
        </div>
        {floatingNumbers.map(num => (
          <span className="floating-number" key={num.id}>
            +{num.value}
          </span>
        ))}
      </div>
      <div className="tap-power">
        {coinsPerTap} coins/tap
      </div>
    </div>
  );
};

export default TapArea;
