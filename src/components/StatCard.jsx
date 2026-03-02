import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import './StatCard.css';

const StatCard = ({ title, value, growth, icon, color }) => {
  const isPositive = growth >= 0;

  return (
    <div className="stat-card">
      <div className="stat-header">
        <span className="stat-title">{title}</span>
        <div className="stat-icon-wrapper" style={{ backgroundColor: `${color}15`, color: color }}>
          {icon}
        </div>
      </div>
      <div className="stat-body">
        <h3 className="stat-value">{value}</h3>
        <div className={`stat-growth ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          <span>{Math.abs(growth)}%</span>
          <span className="growth-text">vs last month</span>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
