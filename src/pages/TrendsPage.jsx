import React, { useState, useEffect } from 'react';
import { Flame, Clock } from 'lucide-react';
import TrendingList from '../components/TrendingList';
import { fetchTrendingCoins } from '../services/api';

const TrendsPage = () => {
  const [trendingData, setTrendingData] = useState([]);
  const [filter, setFilter] = useState('24h');

  useEffect(() => {
    const getTrends = async () => {
      const data = await fetchTrendingCoins();
      setTrendingData(data);
    };
    getTrends();
  }, [filter]);

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Flame color="#ef4444" size={32} /> Live Trends</h1>
          <p style={{ color: 'var(--text-muted)' }}>Identify sudden spikes and hype before they become mainstream.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', background: '#fff', padding: '0.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          {['1h', '24h', '7d'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{ padding: '0.5rem 1rem', background: filter === f ? 'var(--bg-hover)' : 'transparent', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, color: filter === f ? '#3b82f6' : 'var(--text-muted)' }}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        {trendingData.length > 0 ? (
          <TrendingList trending={trendingData} />
        ) : (
          <p>Analyzing network activity...</p>
        )}
      </div>
    </div>
  );
};

export default TrendsPage;
