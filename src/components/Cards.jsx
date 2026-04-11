import React, { useState } from 'react';
import clsx from 'clsx';
import { CategoryBadge } from './Badges';
import { ChevronDown, ChevronUp, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import './components.css';

export const EventCard = ({ event, className }) => {
  const [expanded, setExpanded] = useState(false);
  
  return (
    <div className={clsx('event-card', { 'india-impact': event.indiaImpact, expanded }, className)}>
      <div className="event-card-header">
        <div className="event-country-info">
          <span>{event.flag}</span>
          <span>{event.country}</span>
        </div>
        <CategoryBadge category={event.category} />
      </div>
      
      <div className="event-headline">{event.headline}</div>
      <div className="event-summary">{event.summary}</div>
      
      {expanded && event.extendedDetail && (
        <div className="mt-2 text-secondary text-sm border-t border-subtle pt-2">
          {event.extendedDetail}
        </div>
      )}
      
      <div className="event-footer">
        <div className="event-source-time">
          <span className="event-source">{event.source}</span>
          <span className="event-time">{event.time}</span>
        </div>
        <div className="flex items-center gap-2">
          {event.indiaImpact && (
            <span className="badge bg-brand text-canvas">INDIA IMPACT</span>
          )}
          <button 
            onClick={() => setExpanded(!expanded)}
            className="text-secondary hover:text-white transition-colors p-1"
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export const BilateralRelationCard = ({ country, flag, status, latestEvent, trend, className }) => {
  const statusStyles = {
    PARTNER: 'bg-success text-canvas',
    TENSE: 'bg-warning text-canvas',
    HOSTILE: 'bg-danger text-white',
    NEUTRAL: 'bg-surface text-secondary border border-subtle'
  };

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  
  return (
    <div className={clsx('event-card', className)}>
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">{flag}</span>
          <span className="font-heading font-semibold text-primary">{country}</span>
        </div>
        <span className={clsx('badge', statusStyles[status] || statusStyles['NEUTRAL'])}>
          {status}
        </span>
      </div>
      <div className="text-sm text-secondary truncate flex-1 leading-relaxed">
        {latestEvent}
      </div>
      <div className="mt-2 text-right">
        <TrendIcon size={16} className={trend === 'down' ? 'text-danger' : trend === 'up' ? 'text-success' : 'text-muted'} />
      </div>
    </div>
  );
};
