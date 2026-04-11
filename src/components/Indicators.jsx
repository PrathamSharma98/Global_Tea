import React from 'react';
import clsx from 'clsx';
import { CategoryBadge } from './Badges';
import './components.css';

export const TickerChip = ({ time, headline, category, flag, className }) => (
  <div className={clsx('ticker-chip', className)}>
    <span>{flag}</span>
    <span className="text-primary font-medium">{headline}</span>
    <CategoryBadge category={category} />
    <span className="ticker-chip-time">{time}</span>
  </div>
);

export const CiiGauge = ({ score }) => {
  // A simple pure CSS circular gauge simulation
  // 0-100 score
  const dashArray = `${score}, 100`;
  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 36 36" className="w-12 h-12">
        <path
          className="text-surface"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="text-brand"
          strokeDasharray={dashArray}
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
        />
        <text x="18" y="20.35" className="font-mono text-xs fill-white text-center" textAnchor="middle">
          {score}
        </text>
      </svg>
      <div>
        <div className="text-secondary text-xs uppercase tracking-wider font-semibold">India Exposure Today</div>
        <div className="text-brand font-mono text-sm">ELEVATED EXPOSURE</div>
      </div>
    </div>
  );
};

export const IntelBullet = ({ category, text }) => {
  const dotColors = {
    conflict: 'bg-danger',
    diplomacy: 'bg-success',
    economy: 'bg-info',
    policy: 'bg-warning',
    cyber: 'bg-purple',
  };
  return (
    <div className="flex items-start gap-2 text-sm leading-tight mb-3">
      <div className={clsx('w-2 h-2 rounded-full mt-1.5 flex-shrink-0', dotColors[category] || 'bg-secondary')} />
      <span className="text-primary">{text}</span>
    </div>
  );
};

export const MapMarker = ({ type, x, y }) => {
  const colors = {
    conflict: 'bg-danger',
    protest: 'bg-warning',
    disaster: 'bg-purple',
    cyber: 'bg-info'
  };
  return (
    <div 
      className="absolute" 
      style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
    >
      <div className={clsx('w-3 h-3 rounded-full relative z-10', colors[type] || 'bg-white')} />
      <div className={clsx('absolute top-0 left-0 w-3 h-3 rounded-full map-pulse z-0', colors[type] || 'bg-white')} />
    </div>
  );
};
