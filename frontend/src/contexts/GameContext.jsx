import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import io from 'socket.io-client';

const GameContext = createContext();

const API_URL = 'http://localhost:3001/api';
const SOCKET_URL = 'http://localhost:3001';

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};

export const GameProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [socket, setSocket] = useState(null);
  const [coins, setCoins] = useState(0);
  const [energy, setEnergy] = useState(100);
  const [maxEnergy, setMaxEnergy] = useState(100);
  const [coinsPerTap, setCoinsPerTap] = useState(1);
  const [passiveIncome, setPassiveIncome] = useState(0);
  const [level, setLevel] = useState(1);
  const [experience, setExperience] = useState(0);
  const [rank, setRank] = useState('Bronze');
  const [upgrades, setUpgrades] = useState({
    tapPower: 0,
    energyCapacity: 0,
    energyRegen: 0,
    autoClicker: 0
  });
  const [floatingNumbers, setFloatingNumbers] = useState([]);
  const [tapping, setTapping] = useState(false);
  const [activeBooster, setActiveBooster] = useState(null);
  const [taskProgress, setTaskProgress] = useState({});

  useEffect(() => {
    if (token) {
      loadProfile();
      initSocket();
    }
  }, [token]);

  useEffect(() => {
    if (activeBooster && activeBooster.expiresAt) {
      const timer = setTimeout(() => {
        setActiveBooster(null);
      }, new Date(activeBooster.expiresAt) - Date.now());
      return () => clearTimeout(timer);
    }
  }, [activeBooster]);

  const initSocket = () => {
    const newSocket = io(SOCKET_URL);
    newSocket.on('connect', () => {
      if (user) {
        newSocket.emit('join-room', user.id);
      }
    });

    newSocket.on('energy-update', (data) => {
      setEnergy(data.energy);
    });

    newSocket.on('passive-income', (data) => {
      setCoins(data.coins);
    });

    setSocket(newSocket);

    return () => newSocket.close();
  };

  const loadProfile = async () => {
    try {
      const response = await axios.get(`${API_URL}/game/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = response.data;
      setUser(data);
      setCoins(data.coins);
      setEnergy(data.energy);
      setMaxEnergy(data.maxEnergy);
      setCoinsPerTap(data.coinsPerTap);
      setPassiveIncome(data.passiveIncome);
      setLevel(data.level);
      setExperience(data.experience);
      setRank(data.rank);
      setUpgrades(data.upgrades);
    } catch (error) {
      console.error('Failed to load profile:', error);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await axios.post(`${API_URL}/auth/login`, {
        email,
        password
      });
      setToken(response.data.token);
      localStorage.setItem('token', response.data.token);
      setUser(response.data.user);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Login failed' };
    }
  };

  const register = async (username, email, password) => {
    try {
      const response = await axios.post(`${API_URL}/auth/register`, {
        username,
        email,
        password
      });
      setToken(response.data.token);
      localStorage.setItem('token', response.data.token);
      setUser(response.data.user);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Registration failed' };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    if (socket) socket.close();
  };

  const handleTap = async () => {
    if (energy >= 1) {
      const multiplier = activeBooster?.multiplier || 1;
      const earned = coinsPerTap * multiplier;

      setCoins(prev => prev + earned);
      setEnergy(prev => prev - 1);
      setTapping(true);
      
      const id = Date.now();
      setFloatingNumbers(prev => [...prev, { id, value: earned }]);
      setTimeout(() => {
        setFloatingNumbers(prev => prev.filter(n => n.id !== id));
      }, 1000);

      setTimeout(() => setTapping(false), 300);

      updateTaskProgress('tap', 1);
      updateTaskProgress('earn', earned);

      try {
        const response = await axios.post(`${API_URL}/game/tap`, 
          { taps: 1 },
          { headers: { Authorization: `Bearer ${token}` }}
        );
        
        setCoins(response.data.coins);
        setEnergy(response.data.energy);
        setExperience(response.data.experience);
        setLevel(response.data.level);
        setRank(response.data.rank);
      } catch (error) {
        console.error('Tap sync error:', error);
      }
    }
  };

  const purchaseUpgrade = async (upgradeId) => {
    try {
      const response = await axios.post(`${API_URL}/game/upgrade`,
        { upgradeId },
        { headers: { Authorization: `Bearer ${token}` }}
      );

      if (response.data.success) {
        setCoins(response.data.coins);
        setUpgrades(prev => ({
          ...prev,
          [upgradeId]: response.data.newLevel
        }));
        setCoinsPerTap(response.data.coinsPerTap);
        setMaxEnergy(response.data.maxEnergy);
        setPassiveIncome(response.data.passiveIncome);
        updateTaskProgress('upgrade', 1);
        return { success: true };
      }
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Upgrade failed' };
    }
  };

  const activateBooster = async (boosterId) => {
    try {
      const response = await axios.post(`${API_URL}/game/activate-booster`,
        { boosterId },
        { headers: { Authorization: `Bearer ${token}` }}
      );

      if (response.data.success) {
        setActiveBooster({
          type: boosterId,
          expiresAt: response.data.expiresAt
        });
        await loadProfile();
        return { success: true };
      }
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Booster activation failed' };
    }
  };

  const updateTaskProgress = (type, value) => {
    setTaskProgress(prev => ({
      ...prev,
      [type]: (prev[type] || 0) + value
    }));
  };

  const value = {
    user,
    token,
    coins,
    setCoins,
    energy,
    maxEnergy,
    coinsPerTap,
    passiveIncome,
    level,
    experience,
    rank,
    upgrades,
    floatingNumbers,
    tapping,
    activeBooster,
    taskProgress,
    login,
    register,
    logout,
    handleTap,
    purchaseUpgrade,
    activateBooster,
    loadProfile
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
