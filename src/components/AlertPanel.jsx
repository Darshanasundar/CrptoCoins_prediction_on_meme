import React from 'react';
import { Bell } from 'lucide-react';

const AlertPanel = ({ alertHistory }) => {
  return (
    <div className="card">
      <div className="trending-header" style={{ marginBottom: '0.5rem' }}>
        <Bell size={20} style={{ color: '#3b82f6' }} />
        <h2>Real-Time Alert System</h2>
      </div>
      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: '1.4' }}>
        Early warning system showing sudden spikes and sentiment shifts for faster decision-making.
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '300px', overflowY: 'auto' }}>
        {alertHistory.length === 0 ? (
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textAlign: 'center', padding: '1rem 0' }}>No recent alerts.</p>
        ) : (
          alertHistory.map((alert, idx) => (
            <div key={idx} style={{ padding: '0.75rem 1rem', borderLeft: '3px solid var(--color-risk)', backgroundColor: 'var(--bg-hover)', borderRadius: '6px' }}>
              <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.25rem' }}>{alert.title}</h4>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{alert.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AlertPanel;
