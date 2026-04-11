import React from 'react';
import clsx from 'clsx';
import './components.css';

export const StatTile = ({ label, value, trendIcon: TrendIcon, trendColor }) => (
  <div className="stat-tile">
    <div className="stat-label flex justify-between">
      {label}
      {TrendIcon && <TrendIcon size={14} className={clsx('text-opacity-80', trendColor)} />}
    </div>
    <div className="stat-value">{value}</div>
  </div>
);

export const FilterChip = ({ label, active = false, onClick, className }) => (
  <button 
    onClick={onClick}
    className={clsx('filter-chip', { 'active': active }, className)}
  >
    {label}
  </button>
);
