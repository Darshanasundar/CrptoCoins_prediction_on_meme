import React from 'react';
import { AlertCircle } from 'lucide-react';

const AlertComponent = ({ alerts }) => {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div className="alert-container">
      {alerts.map((alert, idx) => (
        <div key={idx} className="alert-toast animate-slide-down">
          <AlertCircle className="alert-icon" size={20} />
          <div className="alert-content">
            <h4>{alert.title}</h4>
            <p>{alert.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AlertComponent;
