import React from 'react';
import { NavLink } from 'react-router-dom';
import { Search, Moon, Coffee, Globe, Info, Activity, Clock, SlidersHorizontal, Map as MapIcon, Database } from 'lucide-react';
import { ThreatBadge } from './Badges';
import { activeTheatres } from '../data/mockData';

export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-3 bg-surface border-b border-subtle">
      {/* Logo Area */}
      <div className="flex items-center gap-6">
        <NavLink to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <Coffee size={24} className="text-brand group-hover:scale-110 transition-transform" />
            {/* Simple steam suggestion */}
            <div className="absolute -top-3 left-2 text-brand opacity-60 text-xs">~</div>
            <div className="absolute -top-2 left-4 text-brand opacity-40 text-xs">~</div>
          </div>
          <div className="text-xl font-heading font-bold tracking-tight text-white">
            Global<span className="text-brand border-b-2 border-brand pb-0.5">_</span>Tea
          </div>
        </NavLink>
        
        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-1 ml-4 border-l border-subtle pl-6">
          <NavButton to="/" icon={Activity} label="Dashboard" />
          <NavButton to="/map" icon={MapIcon} label="World Map" />
          <NavButton to="/impact" icon={Globe} label="India Impact" />
          <NavButton to="/feed" icon={Clock} label="Events Feed" />
          <NavButton to="/about" icon={Info} label="About" />
        </div>
      </div>

      {/* Center Live Indicator (optional on wider screens) */}
      <div className="hidden lg:flex items-center gap-2 px-4 py-1.5 bg-canvas rounded-full border border-subtle absolute left-1/2 -translate-x-1/2">
        <div className="w-2 h-2 rounded-full bg-danger map-pulse"></div>
        <span className="text-[10px] font-mono text-danger font-bold tracking-widest">LIVE</span>
        <span className="text-[10px] text-accent font-mono ml-2 border-l border-subtle pl-2">Last updated: 2 mins ago</span>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input 
            type="text" 
            placeholder="Search any country, event, or conflict..."
            className="bg-canvas border border-subtle rounded-full text-sm pl-9 pr-4 py-1.5 w-64 text-primary focus:outline-none focus:border-brand transition-colors"
          />
        </div>
        
        <ThreatBadge level="ELEVATED" className="hidden sm:inline-flex" />
        
        <button className="p-2 text-secondary hover:text-white transition-colors">
          <Moon size={18} />
        </button>
      </div>
    </nav>
  );
};

const NavButton = ({ to, icon: Icon, label }) => (
  <NavLink 
    to={to}
    className={({ isActive }) => `
      flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors
      ${isActive ? 'bg-white/10 text-brand' : 'text-secondary hover:text-white hover:bg-white/5'}
    `}
  >
    <Icon size={16} />
    {label}
  </NavLink>
);

export const LeftSidebar = () => {
  return (
    <aside className="w-64 flex-shrink-0 bg-sidebar border-r border-subtle h-[calc(100vh-60px)] overflow-y-auto p-4 flex flex-col hidden md:flex">
      
      <div className="mb-8">
        <div className="flex items-center gap-2 text-primary font-heading font-bold mb-4">
          <Coffee size={16} className="text-secondary" />
          Today's Brew
        </div>
        
        <div className="text-xs uppercase tracking-wider text-muted font-bold mb-3">Active Theatres</div>
        <div className="flex flex-col gap-3">
          {activeTheatres.map((t, i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span>{t.flag}</span>
                  <span className="text-secondary">{t.region}</span>
                </div>
                <div className={`w-2 h-2 rounded-full ${t.threat === 'red' ? 'bg-danger' : t.threat === 'amber' ? 'bg-warning' : 'bg-success'}`} />
              </div>
              <div className="w-full bg-surface h-1 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${t.threat === 'red' ? 'bg-danger' : t.threat === 'amber' ? 'bg-warning' : 'bg-success'}`} 
                  style={{ width: `${t.intensity}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <div className="text-xs uppercase tracking-wider text-muted font-bold mb-3 border-b border-subtle pb-2">India Watch</div>
        <ul className="flex flex-col gap-3 mt-3 text-sm text-secondary">
          <li className="pl-3 border-l-2 border-brand relative">
            <span className="absolute -left-[14px] top-0 text-[10px] bg-brand text-canvas font-bold px-0.5 rounded-sm">IN</span>
            Border patrols intensified along northern sector after minor skirmish.
          </li>
          <li className="pl-3 border-l-2 border-brand">
            New tech export restrictions from US to affect domestic manufacturing.
          </li>
          <li className="pl-3 border-l-2 border-brand">
            Trade delegation arrives in UAE to finalize expanding CEPA agreement.
          </li>
        </ul>
      </div>

      <div className="mb-auto">
        <div className="text-xs uppercase tracking-wider text-muted font-bold mb-3 flex items-center gap-1">
          <SlidersHorizontal size={12} /> Filters
        </div>
        <div className="flex flex-wrap gap-2">
          {['All', 'Conflicts', 'Diplomacy', 'Economy', 'Cyber', 'Disasters', 'India-Only'].map(f => (
            <button key={f} className={`px-2.5 py-1 rounded-full text-xs border border-subtle transition-colors
              ${f === 'All' ? 'bg-white text-canvas font-medium' : 'text-secondary hover:text-white hover:bg-white/5'}
            `}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-subtle flex items-center gap-2 text-[10px] text-muted font-mono uppercase">
        <Database size={10} />
        Data: GDELT · NewsAPI · ACLED
      </div>
      
    </aside>
  );
};
