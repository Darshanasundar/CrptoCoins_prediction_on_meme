import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import CoinCard from '../components/CoinCard';
import CoinDetail from './CoinDetail';
import { fetchCoinData } from '../services/api';

export const ALL_COINS = [
  { id: 'doge', name: 'Dogecoin', symbol: 'DOGE' },
  { id: 'shib', name: 'Shiba Inu', symbol: 'SHIB' },
  { id: 'pepe', name: 'Pepe', symbol: 'PEPE' },
  { id: 'floki', name: 'Floki', symbol: 'FLOKI' },
  { id: 'bonk', name: 'Bonk', symbol: 'BONK' },
  { id: 'wif', name: 'Dogwifhat', symbol: 'WIF' }
];

const CoinsList = () => {
  const [coinDataMap, setCoinDataMap] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    const fetchAll = async () => {
      const dataMap = {};
      for (const coin of ALL_COINS) {
        const stats = await fetchCoinData(coin.id);
        dataMap[coin.id] = { ...coin, ...stats };
      }
      if (active) setCoinDataMap(dataMap);
    };
    fetchAll();
    return () => { active = false; };
  }, []);

  return (
    <div className="container animate-fade-in">
      <div className="chart-header" style={{ marginBottom: '2rem' }}>
        <div>
          <h2 className="chart-title" style={{ fontSize: '2.5rem', fontWeight: 800 }}>Coins Explorer</h2>
          <p style={{ color: 'var(--text-muted)' }}>Real-time social sentiment and market predictions across all supported network assets.</p>
        </div>
      </div>
      <div className="coins-grid">
        {ALL_COINS.map((coin, i) => (
          coinDataMap[coin.id] ? (
            <div key={coin.id} style={{ cursor: 'pointer', animationDelay: `${i * 50}ms` }} className="animate-slide-up" onClick={() => navigate(`/coins/${coin.id}`)}>
              <CoinCard coin={coinDataMap[coin.id]} />
            </div>
          ) : (
            <div key={coin.id} className="card coin-card" style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="animate-pulse" style={{ color: 'var(--text-muted)' }}>Loading {coin.name}...</span>
            </div>
          )
        ))}
      </div>
    </div>
  );
};

const CoinsPage = () => {
  return (
    <Routes>
      <Route path="/" element={<CoinsList />} />
      <Route path=":id" element={<CoinDetail />} />
    </Routes>
  );
};

export default CoinsPage;
