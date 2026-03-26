import React from 'react';
import { ChevronUp, ChevronDown, Flame } from 'lucide-react';

const TrendingList = ({ trending }) => {
  return (
    <div className="card h-full" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="trending-header" style={{ marginBottom: '0.5rem' }}>
        <Flame size={20} className="text-risk" style={{ color: '#ef4444' }} />
        <h2>Smart Trending Coins</h2>
      </div>
      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem', lineHeight: '1.4' }}>
        Dynamically displays top meme coins based on real-time spike detection and growth rate. Identifying opportunities early.
      </p>
      
      <div className="trending-list">
        {trending.map((coin) => (
          <div key={coin.id} className="trending-item">
            <div className="t-item-left">
              <span className="t-item-name">{coin.name}</span>
              <span className="t-item-mentions">{coin.mentions.toLocaleString()} mentions</span>
            </div>
            <div className={`t-item-trend ${coin.isUp ? 'val-up' : 'val-down'}`}>
              {coin.isUp ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              {coin.trend}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingList;
