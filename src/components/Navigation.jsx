import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Search, Globe, Activity, Clock, SlidersHorizontal, Map as MapIcon, Database, Link as LinkIcon, Download, Mic, Command } from 'lucide-react';
import { ThreatBadge } from './Badges';
import { activeTheatres, mockTickerData } from '../data/mockData';

export const Navbar = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => date.toTimeString().split(' ')[0];
  const formatDate = (date) => {
    const options = { day: 'numeric', month: 'short' };
    return date.toLocaleDateString('en-GB', options).toUpperCase() + ' · IST';
  };

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-2 bg-gradient-to-b from-canvas to-transparent border-b border-subtle backdrop-blur-md">
      {/* Left - Logo */}
      <div className="flex items-center gap-4">
        <NavLink to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-8 bg-brand rounded flex items-center justify-center font-display font-bold text-canvas text-base tracking-tighter" style={{boxShadow: '0 0 15px rgba(255, 107, 0, 0.4)'}}>
            BIE
          </div>
          <div className="text-[17px] font-display font-bold tracking-widest text-white uppercase drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
            Bharat Intelligence Engine
          </div>
        </NavLink>
      </div>

      {/* Center - Status Array */}
      <div className="hidden lg:flex items-center gap-8 px-8 border-l border-r border-subtle h-12">
        <div className="flex flex-col items-center justify-center">
          <span className="font-display font-bold text-accent text-xl leading-none drop-shadow-[0_0_5px_rgba(0,240,255,0.5)] tracking-widest">
            {formatTime(time)}
          </span>
          <span className="font-mono text-[9px] text-muted tracking-widest uppercase mt-1">
            {formatDate(time)}
          </span>
        </div>
        
        <div className="h-6 w-px bg-subtle" />
        
        <div className="flex items-center gap-2 border border-[#3f3f46]/50 bg-black/40 px-4 py-1.5 rounded-full">
          <span className="w-2 h-2 rounded-full bg-warning map-pulse" />
          <span className="text-[10px] font-mono text-muted tracking-widest uppercase">THREAT</span>
          <span className="text-[11px] font-display font-bold text-warning tracking-widest pl-2">MODERATE</span>
        </div>

        <div className="h-6 w-px bg-subtle" />

        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-success opacity-80" />
            <span className="text-[10px] font-mono text-success font-bold tracking-widest drop-shadow-[0_0_3px_rgba(0,255,65,0.5)]">ALL FEEDS LIVE</span>
          </div>
          <span className="text-[9px] font-mono text-muted tracking-widest mt-0.5">6 SOURCES ACTIVE</span>
        </div>
      </div>

      {/* Right - Controls */}
      <div className="flex flex-1 lg:flex-none justify-end items-center gap-4">
        <div className="relative hidden md:block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input 
            type="text" 
            placeholder="Search..."
            className="bg-black/50 border border-subtle rounded text-[13px] font-mono pl-9 pr-10 py-1.5 w-64 text-primary focus:outline-none focus:border-accent transition-colors"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center text-muted gap-0.5 border border-subtle/50 px-1 rounded bg-surface/50">
             <Command size={10} />
             <span className="text-[9px] font-mono">K</span>
          </div>
        </div>
        
        <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-mono font-bold text-brand border border-brand/40 bg-brand/10 hover:bg-brand/20 rounded transition-colors" style={{boxShadow: 'inset 0 0 10px rgba(255,107,0,0.1)'}}>
           <Download size={14} /> Export 
        </button>
      </div>
    </nav>
  );
};

export const LeftSidebar = () => {
  const navItems = [
    { to: "/", icon: Globe, label: "Dashboard" },
    { to: "/impact", icon: LinkIcon, label: "Intelligence Graph" },
    { to: "/knowledge", icon: Database, label: "Knowledge Graph" },
    { to: "/feed", icon: Activity, label: "Geopolitics" },
    { to: "/map", icon: MapIcon, label: "Orbital Map" }
  ];

  return (
    <aside className="w-[280px] flex-shrink-0 bg-sidebar border-r border-subtle h-[calc(100vh-56px)] flex flex-col justify-between hidden md:flex relative z-20">
      
      <div className="flex flex-col py-6">
        <div className="px-6 mb-8 flex justify-center">
          <div className="w-12 h-12 w-full border border-subtle/30 bg-surface flex items-center justify-center relative hover:bg-subtle cursor-pointer transition-colors">
            <span className="text-muted font-mono font-light text-2xl absolute">+</span>
          </div>
        </div>

        <nav className="flex flex-col w-full">
          {navItems.map((item, idx) => (
             <NavLink 
               key={idx}
               to={item.to}
               className={({ isActive }) => `
                 flex items-center gap-4 px-8 py-4 w-full text-[15px] font-heading font-medium tracking-wide transition-all border-l-2
                 ${isActive 
                    ? 'border-brand text-primary bg-gradient-to-r from-brand/10 to-transparent' 
                    : 'border-transparent text-secondary hover:text-primary hover:bg-surface'}
               `}
             >
               {({ isActive }) => (
                 <>
                   <item.icon size={18} className={isActive ? 'text-accent drop-shadow-[0_0_5px_rgba(0,240,255,0.6)]' : 'text-muted'} />
                   {item.label}
                 </>
               )}
             </NavLink>
          ))}
        </nav>
      </div>

      <div className="px-4 py-4 border-t border-subtle bg-black flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-muted">
         <div className="flex items-center gap-1">
           <Activity size={10} className="text-brand" /> Lvl 1
         </div>
         <div>10 XP</div>
      </div>
    </aside>
  );
};
