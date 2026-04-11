import React, { useState } from 'react';
import { Navbar, EventCard, StatTile, FilterChip } from '../components';
import { mockEvents } from '../data/mockData';
import { TrendingUp, Search, Calendar, ChevronDown, ListFilter, Activity, MapPin } from 'lucide-react';

export default function EventsFeed() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Conflicts', 'Diplomacy', 'Economy', 'Disasters', 'Cyber', 'India-Relevant'];

  return (
    <div className="page-container h-screen overflow-hidden flex flex-col bg-canvas">
      <Navbar />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Stats */}
        <aside className="w-[240px] flex-shrink-0 bg-sidebar border-r border-subtle overflow-y-auto p-4 hidden lg:block">
          <div className="mb-6">
            <h3 className="text-xs uppercase tracking-wider text-muted font-bold mb-4">Today at a glance</h3>
            <div className="flex flex-col gap-3">
              <StatTile label="Events Tracked" value="38" trendIcon={TrendingUp} trendColor="text-brand" />
              <StatTile label="Active Conflicts" value="14" />
              <StatTile label="India-Relevant" value="9" trendIcon={TrendingUp} trendColor="text-brand" />
              <StatTile label="Avg Threat Score" value="6.4" />
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wider text-muted font-bold mb-4">Top Regions</h3>
            <div className="flex flex-col gap-2">
              {[{r: 'Eastern Europe', f: '🇺🇦', n: 12}, {r: 'Middle East', f: '🇮🇱', n: 8}, {r: 'South Asia', f: '🇮🇳', n: 5}].map(reg => (
                <div key={reg.r} className="flex justify-between items-center text-sm p-2 rounded-md hover:bg-white/5 cursor-pointer">
                  <div className="flex items-center gap-2 text-secondary">
                    <span>{reg.f}</span>
                    <span>{reg.r}</span>
                  </div>
                  <span className="text-muted font-mono">{reg.n}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Feed */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          
          {/* Sticky Filter Bar */}
          <div className="sticky top-0 z-10 bg-surface/95 backdrop-blur-md border-b border-subtle p-4 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            
            <div className="relative w-full md:w-auto flex-1 max-w-md">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input 
                type="text" 
                placeholder="Search events, countries, keywords..."
                className="w-full bg-canvas border border-subtle rounded-md text-sm pl-9 pr-4 py-2 text-primary focus:outline-none focus:border-brand transition-colors"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full md:w-auto border-b md:border-none border-subtle pb-2 md:pb-0">
              <ListFilter size={14} className="text-muted mr-2 flex-shrink-0" />
              {filters.map(f => (
                <FilterChip 
                  key={f} 
                  label={f} 
                  active={activeFilter === f} 
                  onClick={() => setActiveFilter(f)} 
                />
              ))}
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
               <button className="flex items-center gap-2 bg-canvas border border-subtle px-3 py-1.5 rounded-md text-sm text-secondary hover:text-white transition-colors">
                 <Calendar size={14} /> Today <ChevronDown size={14} />
               </button>
               <button className="flex items-center gap-2 bg-canvas border border-subtle px-3 py-1.5 rounded-md text-sm text-secondary hover:text-white transition-colors">
                 <Activity size={14} /> Latest <ChevronDown size={14} />
               </button>
            </div>
          </div>

          {/* Event List */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-canvas">
            <div className="max-w-4xl mx-auto flex flex-col gap-4 pb-20">
              {/* To make it look like a long feed, duplicate the mock data a bit */}
              {[...mockEvents, ...mockEvents].map((ev, i) => {
                 // Make sure India events get their variant
                 const isIndia = ev.indiaImpact;
                 return (
                  <div key={i} className={`flex flex-col md:flex-row gap-4 bg-surface rounded-lg border ${isIndia ? 'border-brand/40 border-l-4 border-l-brand' : 'border-subtle'} p-4 hover:border-brand/60 transition-colors`}>
                    
                    {/* Event Type / Region Column (Desktop) */}
                    <div className="md:w-32 flex-shrink-0 flex md:flex-col items-center md:items-start gap-2 border-b md:border-b-0 md:border-r border-subtle pb-3 md:pb-0 md:pr-4">
                       <span className="text-2xl">{ev.flag}</span>
                       <div className="flex-1 md:flex-none">
                         <div className="text-xs uppercase tracking-wider text-muted font-bold md:mb-2">{ev.category}</div>
                         <div className="text-sm font-medium text-secondary">{ev.country}</div>
                       </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                      <h2 className="text-lg md:text-xl font-heading font-bold text-white mb-2 leading-tight">
                        {ev.headline}
                      </h2>
                      <p className="text-secondary text-sm md:text-base leading-relaxed mb-4">
                        {ev.summary}
                      </p>
                      
                      {/* Tags Row */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${ev.threatLevel === 'CRITICAL' || ev.threatLevel === 'HIGH' ? 'bg-danger/20 text-danger' : 'bg-warning/20 text-warning'}`}>
                          IMPACT: {ev.threatLevel}
                        </span>
                        
                        {isIndia && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-brand text-canvas">
                            INDIA IMPACT
                          </span>
                        )}

                        <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-accent tracking-wider ml-auto">
                           <div className="w-1.5 h-1.5 rounded-full bg-accent"></div> VERIFIED SOURCE
                        </div>
                      </div>
                    </div>

                    <div className="w-full md:w-auto mt-2 md:mt-0 pt-2 md:pt-0 border-t md:border-none border-subtle flex md:flex-col justify-between items-end">
                       <div className="text-xs font-mono text-muted">{ev.time}</div>
                       <button className="text-accent hover:text-white transition-colors p-1 bg-white/5 rounded">
                         <ChevronDown size={16} />
                       </button>
                    </div>

                  </div>
                 );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
