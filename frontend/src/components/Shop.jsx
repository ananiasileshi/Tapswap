import React from 'react';
import { useGame } from '../contexts/GameContext';
import { upgradeConfigs, calculateUpgradeCost } from '../utils/calculations';
import { X, ShoppingBag } from 'lucide-react';
import './Shop.css';

const Shop = ({ onClose }) => {
  const { coins, upgrades, purchaseUpgrade } = useGame();

  const handlePurchase = async (upgradeId) => {
    const result = await purchaseUpgrade(upgradeId);
    if (!result.success) {
      alert(result.error);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2><ShoppingBag size={24} style={{ display: 'inline-block', marginRight: '10px', verticalAlign: 'middle' }} />Upgrade Shop</h2>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="shop-items">
          {upgradeConfigs.map(upgrade => {
            const currentLevel = upgrades[upgrade.id];
            const cost = calculateUpgradeCost(
              upgrade.baseCost,
              currentLevel,
              upgrade.costMultiplier
            );
            const canAfford = coins >= cost;
            const isMaxLevel = currentLevel >= upgrade.maxLevel;

            return (
              <div className="shop-item" key={upgrade.id}>
                <div className="shop-item-icon">{upgrade.icon}</div>
                <div className="shop-item-info">
                  <h3>{upgrade.name}</h3>
                  <p>{upgrade.description}</p>
                  <div className="shop-item-stats">
                    <span>Level: {currentLevel}/{upgrade.maxLevel}</span>
                    <span>Effect: +{upgrade.effect}</span>
                  </div>
                </div>
                <button
                  className={`shop-item-btn ${!canAfford || isMaxLevel ? 'disabled' : ''}`}
                  onClick={() => handlePurchase(upgrade.id)}
                  disabled={!canAfford || isMaxLevel}
                >
                  {isMaxLevel ? 'MAX' : `${cost} Coins`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Shop;
