import React from 'react';
import { Navbar, BilateralRelationCard } from '../components';
import { mockBilateralRelations } from '../data/mockData';
import { Package, Shield, Globe, Zap, Users, Monitor, ArrowRight } from 'lucide-react';

export default function ImpactHub() {
  const categories = [
    { title: 'Trade & Economy', icon: Package, bullets: ['Shipping disruptions in Red Sea delay freight by 14 days', 'New tariffs on semiconductors to increase domestic manufacturing costs'], active: false },
    { title: 'Security & Defence', icon: Shield, bullets: ['Increased patrols along LAC reported', 'Joint naval exercises in Indo-Pacific concluded successfully'], active: true },
    { title: 'Diplomacy & Relations', icon: Globe, bullets: ['Comprehensive peace agreement opens new energy corridors', 'Trade delegation signs CEPA expansion'], active: false },
    { title: 'Energy & Oil', icon: Zap, bullets: ['Oil prices surge past $95/barrel, impacting domestic inflation', 'New LNG sourcing contracts signed with Middle East'], active: false },
    { title: 'Indian Diaspora', icon: Users, bullets: ['Evacuation advisory issued for citizens in conflict zone', 'New visa regulations implemented for tech workers'], active: false },
    { title: 'Cyber & Tech', icon: Monitor, bullets: ['State-sponsored attacks on financial sector thwarted', 'Data localization laws challenge foreign tech giants'], active: false },
  ];

  return (
    <div className="page-container h-screen overflow-hidden flex flex-col bg-canvas">
      <Navbar />
      
      <main className="flex-1 overflow-y-auto">
        {/* Hero Banner */}
        <div className="relative h-64 bg-surface border-b border-subtle overflow-hidden flex flex-col justify-center items-center text-center px-6">
          <div className="absolute inset-0 opacity-5 pointer-events-none flex justify-center items-center">
            {/* Extremely simple placeholder for India Map Outline Art */}
            <Globe size={400} />
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white relative z-10 max-w-3xl leading-tight">
            How the world brews trouble for <span className="text-brand">Bharat</span>
          </h1>
          <p className="text-secondary mt-4 max-w-xl relative z-10">
            Real-time tracking of global events and their direct impact on India's economy, security, and diplomatic standing.
          </p>
        </div>

        {/* 6-Category Grid */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <div key={i} className={`bg-surface border ${cat.active ? 'border-brand/50 border-t-2 border-t-brand' : 'border-subtle'} rounded-lg p-6 flex flex-col hover:border-brand/30 transition-colors`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-canvas rounded-md">
                      <Icon size={20} className={cat.active ? 'text-brand' : 'text-accent'} />
                    </div>
                    <h3 className="text-lg font-heading font-bold text-white">{cat.title}</h3>
                  </div>
                  <ul className="flex flex-col gap-3 flex-1 mb-6">
                    {cat.bullets.map((b, j) => (
                      <li key={j} className="text-sm text-secondary leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-muted before:rounded-full">
                        {b}
                      </li>
                    ))}
                  </ul>
                  <button className="text-accent text-sm font-medium flex items-center justify-start gap-1 hover:text-white transition-colors w-fit">
                    View all <ArrowRight size={14} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* India's Bilateral Radar */}
          <div className="mb-6 border-b border-subtle pb-4">
            <h2 className="text-2xl font-heading font-bold text-white">India's Bilateral Radar</h2>
            <p className="text-secondary text-sm mt-1">Live relationship status with key global players based on recent events.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {mockBilateralRelations.map((rel, i) => (
              <BilateralRelationCard key={i} {...rel} />
            ))}
          </div>

          {/* Bottom India in News */}
          <div className="mt-16 mb-8 border-b border-subtle pb-4">
            <h2 className="text-2xl font-heading font-bold text-white">India in the News</h2>
          </div>
          <div className="flex flex-col gap-3 mb-16">
            <div className="bg-surface border border-subtle border-l-4 border-l-brand rounded-r-lg p-4 cursor-pointer hover:bg-white/5 transition-colors">
              <div className="text-white font-medium mb-1">India's ambitious new space mission timeline confirmed</div>
              <div className="text-xs text-secondary font-mono">Reuters · 2 hours ago</div>
            </div>
            <div className="bg-surface border border-subtle border-l-4 border-l-brand rounded-r-lg p-4 cursor-pointer hover:bg-white/5 transition-colors">
              <div className="text-white font-medium mb-1">Prime Minister holds bilateral talks on clean energy cooperation</div>
              <div className="text-xs text-secondary font-mono">AP News · 5 hours ago</div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
