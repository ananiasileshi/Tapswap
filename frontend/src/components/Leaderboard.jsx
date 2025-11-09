import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { formatNumber } from '../utils/calculations';
import { Trophy, Medal, X } from 'lucide-react';
import './Leaderboard.css';

const API_URL = 'http://localhost:3001/api';

const Leaderboard = ({ onClose, token }) => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    try {
      const response = await axios.get(`${API_URL}/leaderboard`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPlayers(response.data.players);
      setLoading(false);
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
      setLoading(false);
    }
  };

  const getMedalIcon = (position) => {
    if (position === 1) return <Medal size={28} style={{ color: '#fbbf24' }} />;
    if (position === 2) return <Medal size={28} style={{ color: '#d1d5db' }} />;
    if (position === 3) return <Medal size={28} style={{ color: '#f97316' }} />;
    return <span style={{ fontSize: '18px', fontWeight: 'bold', color: 'rgba(255,255,255,0.5)' }}>#{position}</span>;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2><Trophy size={24} style={{ display: 'inline-block', marginRight: '10px', verticalAlign: 'middle' }} />Leaderboard</h2>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="leaderboard-list">
          {loading ? (
            <p>Loading...</p>
          ) : players.length === 0 ? (
            <p>No players yet</p>
          ) : (
            players.map(player => (
              <div className="leaderboard-item" key={player.position}>
                <span className="player-position">{getMedalIcon(player.position)}</span>
                <div className="player-info">
                  <span className="player-name">{player.username}</span>
                  <span className="player-rank">{player.rank} • Lvl {player.level}</span>
                </div>
                <span className="player-coins">{formatNumber(player.totalCoins)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
