import React, { useState, useEffect } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { fetchCorrelationData } from '../services/api';

const CorrelationChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchCorrelationData().then(setData);
  }, []);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p className="tooltip-title">{data.coin}</p>
          <p className="tooltip-item">Sentiment: {data.sentiment}</p>
          <p className="tooltip-item" style={{ color: data.priceChange >= 0 ? '#10b981' : '#ef4444' }}>
            Price: {data.priceChange >= 0 ? '+' : ''}{data.priceChange.toFixed(2)}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card">
      <div className="chart-header">
        <h2 className="chart-title">Price vs Sentiment Correlation</h2>
      </div>
      <div className="chart-container-inner">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(226, 232, 240, 0.5)" vertical={false} />
            <XAxis 
              type="number" 
              dataKey="sentiment" 
              name="Sentiment" 
              stroke="#94a3b8" 
              label={{ value: 'Sentiment Score', position: 'bottom', fill: '#64748b', fontSize: 13, fontWeight: 600, dy: 10 }} 
              domain={[0, 100]}
              tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
              axisLine={false} tickLine={false}
            />
            <YAxis 
              type="number" 
              dataKey="priceChange" 
              name="Price Change" 
              stroke="#94a3b8"
              label={{ value: 'Price % (24h)', angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 13, fontWeight: 600, dx: -10 }} 
              tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
              axisLine={false} tickLine={false}
            />
            <Tooltip cursor={{ stroke: 'rgba(226, 232, 240, 0.8)', strokeWidth: 2, strokeDasharray: '5 5' }} content={<CustomTooltip />} />
            <Scatter name="Coins" data={data} fill="#8884d8">
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.priceChange >= 0 ? '#10b981' : '#ef4444'} 
                  style={{ filter: `drop-shadow(0px 4px 6px ${entry.priceChange >= 0 ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)'})` }}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CorrelationChart;
