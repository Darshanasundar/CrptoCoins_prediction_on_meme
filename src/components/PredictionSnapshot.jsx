import React from 'react';
import { Target, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';

const PredictionSnapshot = ({ coinDataMap }) => {
  const coins = Object.values(coinDataMap);

  const getPredictionIcon = (prediction) => {
    switch (prediction) {
      case 'UP': return <TrendingUp size={18} />;
      case 'DOWN': return <TrendingDown size={18} />;
      case 'RISK': return <AlertTriangle size={18} />;
      default: return null;
    }
  };

  return (
    <div className="card">
      <div className="trending-header" style={{ marginBottom: '0.5rem' }}>
        <Target size={20} style={{ color: '#8b5cf6' }} />
        <h2>Prediction Snapshot</h2>
      </div>
      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: '1.4' }}>
        Quick summary of predicted market direction combining sentiment and hype.
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {coins.length === 0 ? (
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textAlign: 'center', padding: '1rem 0' }}>Analyzing data...</p>
        ) : (
          coins.map((coin) => (
            <div key={coin.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
              <span style={{ fontWeight: 600 }}>{coin.name}</span>
              <div className={`badge ${coin.prediction}`} style={{ fontSize: '0.875rem', padding: '0.25rem 0.75rem' }}>
                {getPredictionIcon(coin.prediction)}
                <span style={{ marginLeft: '6px' }}>{coin.prediction}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PredictionSnapshot;
