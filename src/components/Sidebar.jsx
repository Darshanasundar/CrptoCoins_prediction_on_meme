import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Coins, TrendingUp, Bell } from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="sidebar-nav">
      <div className="sidebar-brand">
        <h2>Trend Predictor</h2>
      </div>
      <nav className="sidebar-links">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')} end>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/coins" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
          <Coins size={20} />
          <span>Coins</span>
        </NavLink>
        <NavLink to="/trends" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
          <TrendingUp size={20} />
          <span>Trends</span>
        </NavLink>
        <NavLink to="/alerts" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
          <Bell size={20} />
          <span>Alerts</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
