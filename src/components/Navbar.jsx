import React from 'react';
import { Activity, RefreshCw } from 'lucide-react';

const Navbar = ({ lastUpdated }) => {
  return (
    <nav className="navbar">
      <div className="brand">
        <Activity className="text-blue-500" size={24} color="#60a5fa" />
        <h1>Meme Coin Trend Predictor</h1>
      </div>
      <div className="status-indicator animate-pulse">
        <div className="dot"></div>
        <span>Live Updates</span>
        {lastUpdated && (
          <span style={{ marginLeft: '1rem', fontSize: '0.75rem', opacity: 0.7 }}>
            <RefreshCw size={12} style={{ display: 'inline', marginRight: '4px' }} />
            {lastUpdated.toLocaleTimeString()}
          </span>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
