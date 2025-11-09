import React, { useState } from 'react';
import { useGame } from '../contexts/GameContext';
import axios from 'axios';
import { Users, X, Copy, Gift } from 'lucide-react';
import './Referral.css';

const API_URL = 'http://localhost:3001/api';

const Referral = ({ onClose }) => {
  const { user, token, loadProfile } = useGame();
  const [inputCode, setInputCode] = useState('');
  const [message, setMessage] = useState('');

  const copyToClipboard = () => {
    navigator.clipboard.writeText(user?.referralCode || '');
    setMessage('Referral code copied!');
    setTimeout(() => setMessage(''), 3000);
  };

  const applyReferralCode = async () => {
    try {
      const response = await axios.post(`${API_URL}/referral/apply`,
        { referralCode: inputCode },
        { headers: { Authorization: `Bearer ${token}` }}
      );

      if (response.data.success) {
        setMessage(`Success! You earned ${response.data.reward} coins!`);
        loadProfile();
        setInputCode('');
      }
    } catch (error) {
      setMessage(error.response?.data?.error || 'Failed to apply code');
    }
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2><Users size={24} style={{ display: 'inline-block', marginRight: '10px', verticalAlign: 'middle' }} />Invite Friends</h2>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>

        <div className="referral-section">
          <h3>Your Referral Code</h3>
          <div className="referral-code-display">
            <span className="code">{user?.referralCode}</span>
            <button className="copy-btn" onClick={copyToClipboard}>
              <Copy size={16} style={{ marginRight: '6px' }} />
              Copy
            </button>
          </div>
          
          <div className="referral-benefits">
            <p><Gift size={20} style={{ display: 'inline-block', marginRight: '8px', verticalAlign: 'middle' }} />Invite friends and earn rewards!</p>
            <ul>
              <li>You get: 1000 coins per referral</li>
              <li>Your friend gets: 500 coins</li>
            </ul>
          </div>

          <div className="referral-stats">
            <h4>Your Stats</h4>
            <p>Total Referrals: <strong>{user?.referralCount || 0}</strong></p>
            <p>Total Earned: <strong>{(user?.referralCount || 0) * 1000} Coins</strong></p>
          </div>

          <div className="apply-code-section">
            <h3>Have a Referral Code?</h3>
            <div className="input-group">
              <input
                type="text"
                placeholder="Enter code..."
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                maxLength={10}
              />
              <button onClick={applyReferralCode}>Apply</button>
            </div>
          </div>

          {message && <div className="message">{message}</div>}
        </div>
      </div>
    </div>
  );
};

export default Referral;
