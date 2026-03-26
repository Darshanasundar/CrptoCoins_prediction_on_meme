import React from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, MessageSquare, BarChart2 } from 'lucide-react';

const CoinCard = ({ coin }) => {
  const getPredictionIcon = (prediction) => {
    switch (prediction) {
      case 'UP': return <TrendingUp size={16} />;
      case 'DOWN': return <TrendingDown size={16} />;
      case 'RISK': return <AlertTriangle size={16} />;
      default: return null;
    }
  };

  const getSentimentColorClass = (label) => {
    if (label === 'Positive') return 'val-up';
    if (label === 'Negative') return 'val-down';
    return 'val-neutral';
  };

  return (
    <div className="card coin-card animate-slide-down">
      <div className="coin-card-header">
        <div>
          <span className="coin-name">{coin.name}</span>
          <span className="coin-symbol">{coin.symbol}</span>
        </div>
        <div className={`badge ${coin.prediction}`}>
          {getPredictionIcon(coin.prediction)}
          <span style={{ marginLeft: '4px' }}>{coin.prediction}</span>
        </div>
      </div>
      
      <div className="coin-stats">
        <div className="stat-row">
          <div className="flex" style={{ gap: '0.5rem', alignItems: 'center' }}>
            <MessageSquare size={14} className="stat-label" />
            <span className="stat-label">Mentions (24h)</span>
          </div>
          <span className="stat-val">{coin.mentions}</span>
        </div>
        
        <div className="stat-row">
          <div className="flex" style={{ gap: '0.5rem', alignItems: 'center' }}>
            <BarChart2 size={14} className="stat-label" />
            <span className="stat-label">Sentiment</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className={`stat-val ${getSentimentColorClass(coin.sentimentLabel)}`}>
              {coin.sentimentLabel}
            </span>
            <span className="stat-label">({coin.sentiment}/100)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoinCard;
