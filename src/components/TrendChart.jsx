import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';
import { fetchChartData } from '../services/api';

const TrendChart = () => {
  const [data, setData] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState('DOGE');
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [isUpward, setIsUpward] = useState(true);

  useEffect(() => {
    fetchChartData(selectedCoin.toLowerCase()).then(chartData => {
      setData(chartData);
      if (chartData.length > 1) {
        setIsUpward(chartData[chartData.length - 1].sentiment >= chartData[0].sentiment);
      }
    });
  }, [selectedCoin]);

  const handleChartClick = (state) => {
    if (state && state.activePayload && state.activePayload.length > 0) {
      setSelectedPoint(state.activePayload[0].payload);
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip" style={{ background: '#1e293b', color: '#fff', border: 'none', borderRadius: '8px', padding: '12px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)' }}>
          <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#94a3b8', fontWeight: 600 }}>{label}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
              <span style={{ color: '#94a3b8', fontSize: '14px' }}>Mentions</span>
              <span style={{ fontWeight: 700, fontSize: '14px' }}>{payload[0].value}K</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
              <span style={{ color: '#94a3b8', fontSize: '14px' }}>Sentiment</span>
              <span style={{ fontWeight: 700, fontSize: '14px', color: isUpward ? '#10b981' : '#ef4444' }}>{payload[1].value}</span>
            </div>
          </div>
          <p style={{ fontSize: '11px', color: '#64748b', marginTop: '8px', borderTop: '1px solid #334155', paddingTop: '6px' }}>Click chart for insights</p>
        </div>
      );
    }
    return null;
  };

  // Determine line color based on overall trend
  const lineColor = isUpward ? '#10b981' : '#ef4444';

  return (
    <div className="card" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="chart-header">
        <div>
           <h2 className="chart-title">Trend Analysis</h2>
           <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>Mentions & Sentiment Performance</p>
        </div>
        <select 
          className="chart-select" 
          value={selectedCoin} 
          onChange={(e) => {
            setSelectedCoin(e.target.value);
            setSelectedPoint(null);
          }}
          style={{ background: 'var(--bg-hover)', border: 'none', fontWeight: 700 }}
        >
          <option value="DOGE">DOGE</option>
          <option value="SHIB">SHIB</option>
          <option value="PEPE">PEPE</option>
          <option value="WIF">WIF</option>
          <option value="FLOKI">FLOKI</option>
          <option value="BONK">BONK</option>
        </select>
      </div>
      <div className="chart-container-inner" style={{ position: 'relative', height: '350px', marginTop: '1rem' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} onClick={handleChartClick} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(226, 232, 240, 0.4)" vertical={true} horizontal={true} />
            <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} axisLine={false} tickLine={false} dy={15} />
            <YAxis yAxisId="left" stroke="#94a3b8" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} axisLine={false} tickLine={false} dx={-10} domain={['auto', 'auto']} />
            <YAxis yAxisId="right" orientation="right" hide={true} domain={['auto', 'auto']} />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#64748b', strokeWidth: 1, strokeDasharray: '4 4' }} />
            
            {/* Primary Stock Line (Sentiment) */}
            <Line 
              yAxisId="right" 
              type="linear" 
              dataKey="sentiment" 
              name="Sentiment" 
              stroke={lineColor} 
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff', fill: lineColor, style: { filter: `drop-shadow(0px 4px 6px ${lineColor}66)` }, cursor: 'crosshair' }} 
            />
            {/* Secondary Line (Mentions Volume) */}
            <Line 
              yAxisId="left" 
              type="monotone" 
              dataKey="mentions" 
              name="Mentions" 
              stroke="#94a3b8" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              activeDot={{ r: 4, fill: '#94a3b8', stroke: 'none', cursor: 'crosshair' }} 
            />
          </LineChart>
        </ResponsiveContainer>
        
        {selectedPoint && (
          <div className="animate-slide-up" style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(255, 255, 255, 0.95)', padding: '1rem', borderRadius: '12px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', zIndex: 10, minWidth: '200px' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
               <h4 style={{ fontWeight: 800, fontSize: '14px' }}>{selectedCoin} on {selectedPoint.name}</h4>
               <button onClick={() => setSelectedPoint(null)} style={{ background: 'none', border: 'none', fontSize: '16px', cursor: 'pointer', color: 'var(--text-muted)' }}>&times;</button>
             </div>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                   <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Total Mentions:</span>
                   <strong style={{ color: '#0f172a' }}>{selectedPoint.mentions}K</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                   <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Avg Sentiment:</span>
                   <strong style={{ color: lineColor }}>{selectedPoint.sentiment}/100</strong>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrendChart;
