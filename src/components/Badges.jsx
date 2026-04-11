import React from 'react';
import clsx from 'clsx';
import { ShieldAlert, ShieldCheck, HelpCircle } from 'lucide-react';
import './components.css'; // Let's keep shared component styles here

export const ThreatBadge = ({ level = 'MODERATE', className }) => {
  const levelStyles = {
    CRITICAL: 'bg-danger text-white',
    HIGH: 'bg-warning text-canvas',
    ELEVATED: 'bg-brand text-canvas',
    MODERATE: 'bg-accent text-canvas',
    LOW: 'bg-success text-canvas'
  };

  return (
    <span className={clsx('badge threat-badge', `threat-${level.toLowerCase()}`, className)}>
      {level}
    </span>
  );
};

export const CredibilityBadge = ({ verified = false, className }) => {
  return (
    <span className={clsx('badge cred-badge', verified ? 'cred-verified' : 'cred-unverified', className)}>
      {verified ? <ShieldCheck size={12} className="mr-1" /> : <ShieldAlert size={12} className="mr-1" />}
      {verified ? 'VERIFIED' : 'UNVERIFIED'}
    </span>
  );
};

export const CategoryBadge = ({ category, className }) => {
  const catStyles = {
    conflict: 'cat-conflict',
    policy: 'cat-policy',
    diplomacy: 'cat-diplomacy',
    economy: 'cat-economy',
    cyber: 'cat-cyber'
  };
  return (
    <span className={clsx('badge cat-badge', catStyles[category.toLowerCase()] || 'cat-default', className)}>
      {category.toUpperCase()}
    </span>
  );
};
