import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AlertComponent from './components/AlertComponent';

import CoinsPage from './pages/CoinsPage';
import TrendsPage from './pages/TrendsPage';
import AlertsPage from './pages/AlertsPage';

function App() {
  const [alerts, setAlerts] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Auto clean up alerts after 5 seconds
  useEffect(() => {
    if (alerts.length > 0) {
      const timer = setTimeout(() => {
        setAlerts(prev => prev.slice(1));
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [alerts]);

  const handleNewAlert = (alertMsg) => {
    // Prevent duplicate spam
    setAlerts(prev => {
      if (prev.find(a => a.title === alertMsg.title)) return prev;
      return [...prev, alertMsg];
    });
  };

  return (
    <Router>
      <div className="app-layout">
        <Sidebar />
        <div className="main-content-wrapper">
          <Navbar lastUpdated={lastUpdated} />
          <Routes>
            <Route path="/" element={<Dashboard onNewAlert={handleNewAlert} setLastUpdated={setLastUpdated} alertHistory={alerts} />} />
            <Route path="/coins/*" element={<CoinsPage />} />
            <Route path="/trends" element={<TrendsPage />} />
            <Route path="/alerts" element={<AlertsPage />} />
          </Routes>
        </div>
      </div>
      <AlertComponent alerts={alerts} />
    </Router>
  );
}

export default App;
