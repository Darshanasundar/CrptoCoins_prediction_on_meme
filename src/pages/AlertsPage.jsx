import React, { useState } from 'react';
import { Bell, AlertTriangle, ShieldAlert, Info } from 'lucide-react';

const MOCK_ALERTS = [
  { id: 1, type: 'high', title: 'Massive Sentiment Spike!', message: 'Pepe mentions surged by +15.2% in the last hour.', time: '2 mins ago' },
  { id: 2, type: 'medium', title: 'Unusual Volume Detected', message: 'Dogwifhat trading volume increased 400% on DEXs.', time: '15 mins ago' },
  { id: 3, type: 'low', title: 'Trend Shift Warning', message: 'Shiba Inu sentiment dropping below neutral threshold.', time: '1 hour ago' },
  { id: 4, type: 'high', title: 'Whale Movement', message: 'Large transfers detected in Dogecoin network.', time: '3 hours ago' }
];

const AlertsPage = () => {
  const [filter, setFilter] = useState('all');

  const filteredAlerts = MOCK_ALERTS.filter(alert => filter === 'all' || alert.type === filter);

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Bell color="#3b82f6" size={32} /> Alerts History</h1>
          <p style={{ color: 'var(--text-muted)' }}>Categorized real-time notifications for crucial market events.</p>
        </div>
        <select 
          className="chart-select" 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Priorities</option>
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredAlerts.map(alert => (
          <div key={alert.id} className="card" style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem', padding: '1.25rem', borderLeft: alert.type === 'high' ? '4px solid #ef4444' : alert.type === 'medium' ? '4px solid #f59e0b' : '4px solid #3b82f6' }}>
            <div style={{ padding: '0.75rem', borderRadius: '50%', background: alert.type === 'high' ? 'rgba(239, 68, 68, 0.1)' : alert.type === 'medium' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.1)' }}>
               {alert.type === 'high' ? <ShieldAlert color="#ef4444" /> : alert.type === 'medium' ? <AlertTriangle color="#f59e0b" /> : <Info color="#3b82f6" />}
            </div>
            <div style={{ flexGrow: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 700 }}>{alert.title}</h3>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{alert.time}</span>
              </div>
              <p style={{ color: 'var(--text-muted)' }}>{alert.message}</p>
            </div>
          </div>
        ))}
        {filteredAlerts.length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No alerts found for this filter.</p>
        )}
      </div>
    </div>
  );
};

export default AlertsPage;
