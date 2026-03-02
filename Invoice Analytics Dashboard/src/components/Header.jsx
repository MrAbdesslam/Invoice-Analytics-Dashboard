import React from 'react';
import { Bell, Calendar, Search } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <h1 className="header-title">Analytics Dashboard</h1>
        <p className="header-subtitle">Welcome back, here's what's happening today.</p>
      </div>

      <div className="header-right">
        <div className="header-search">
          <Search size={18} />
          <input type="text" placeholder="Global search..." />
        </div>
        
        <div className="date-picker">
          <Calendar size={18} />
          <span>Last 30 Days</span>
        </div>

        <button className="notification-btn">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="user-profile">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
        </div>
      </div>
    </header>
  );
};

export default Header;
