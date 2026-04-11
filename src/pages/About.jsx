import React from 'react';
import { Navbar } from '../components';
import { Shield, BookOpen, Globe, Zap, Database, CloudLightning, ArrowRight, Github, Code2, DatabaseZap } from 'lucide-react';

export default function About() {
  const sources = [
    { name: 'NewsAPI', desc: 'Real-time global news aggregation', freq: '15m' },
    { name: 'GDELT Project', desc: 'Global database of events and language', freq: 'Live' },
    { name: 'ACLED', desc: 'Armed conflict location & event data', freq: 'Daily' },
    { name: 'ReliefWeb', desc: 'Humanitarian and disaster updates', freq: 'Live' },
    { name: 'SIPRI', desc: 'Arms transfers and military expenditure', freq: 'Monthly' },
    { name: 'MEA RSS', desc: 'Ministry of External Affairs press briefs', freq: 'Live' },
  ];

  return (
    <div className="page-container min-h-screen bg-canvas flex flex-col">
      <Navbar />
      
      <main className="flex-1 overflow-y-auto w-full">
        <div className="max-w-5xl mx-auto px-6 py-16">
          
          {/* Hero */}
          <div className="mb-24 text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight mb-6">
              We're just students trying to make sense of a <span className="text-brand inline-block border-b-4 border-brand/40 pb-1">messy world.</span>
            </h1>
            <p className="text-xl text-secondary">
              Global_Tea tracks geopolitics so you don't have to scroll 40 tabs. Built with open data. Served with a hint of chai.
            </p>
          </div>

          {/* What we track */}
          <div className="mb-24">
            <h2 className="text-2xl font-heading font-bold text-white mb-8 border-b border-subtle pb-4">What we track</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { i: Shield, t: 'Conflicts', d: 'Border skirmishes, active combat, and troop movements' },
                { i: BookOpen, t: 'Policy Changes', d: 'Tariffs, sanctions, and major domestic legislature changes' },
                { i: Globe, t: 'Diplomatic Shifts', d: 'Treaties, summits, and bilateral relations' },
                { i: Zap, t: 'Economic Events', d: 'Market crashes, resource shortages, and trade deals' },
                { i: Database, t: 'Cyber Incidents', d: 'State-sponsored hacks and digital infrastructure attacks' },
                { i: CloudLightning, t: 'Natural Disasters', d: 'Major events affecting supply chains and human security' }
              ].map((item, idx) => {
                const Icon = item.i;
                return (
                  <div key={idx} className="bg-surface border border-subtle p-6 rounded-lg flex gap-4 hover:border-brand/30 transition-colors">
                     <div className="bg-canvas border border-subtle p-3 rounded-md h-fit">
                       <Icon size={20} className="text-accent" />
                     </div>
                     <div>
                       <h3 className="text-white font-bold mb-1">{item.t}</h3>
                       <p className="text-sm text-secondary leading-relaxed">{item.d}</p>
                     </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* How it works */}
          <div className="mb-24">
            <h2 className="text-2xl font-heading font-bold text-white mb-8 border-b border-subtle pb-4">How it works</h2>
            <div className="bg-surface rounded-xl border border-subtle p-8 overflow-x-auto">
               <div className="flex items-center min-w-max gap-4">
                 <Step num="01" title="Collect" desc="APIs + RSS feeds pull data every 15 mins" icon={DatabaseZap} />
                 <ArrowRight className="text-muted" />
                 <Step num="02" title="Process" desc="Events tagged by category, region, impact" icon={Code2} />
                 <ArrowRight className="text-muted" />
                 <Step num="03" title="India Filter" desc="Events scored for India relevance" active icon={Shield} />
                 <ArrowRight className="text-muted" />
                 <Step num="04" title="Display" desc="Maps, cards, timelines, dashboards" icon={Globe} />
               </div>
            </div>
          </div>

          {/* The Tea Comes From */}
          <div className="mb-24">
            <h2 className="text-2xl font-heading font-bold text-white mb-8 border-b border-subtle pb-4">The Tea Comes From</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {sources.map(s => (
                <div key={s.name} className="bg-canvas border border-subtle p-5 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-white font-bold">{s.name}</h4>
                    <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-secondary font-mono">{s.freq}</span>
                  </div>
                  <p className="text-xs text-secondary">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div className="mb-16 border-b border-subtle pb-16">
            <h2 className="text-2xl font-heading font-bold text-white mb-8">Who made this</h2>
            <div className="flex gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-surface border border-brand p-1">
                   <div className="w-full h-full rounded-full bg-canvas flex justify-center items-center text-xl">👨‍💻</div>
                </div>
                <div>
                  <div className="text-white font-bold">Frontend Student</div>
                  <div className="text-sm text-brand font-mono">Maps & UI Nerd</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-subtle py-6 px-6 text-center md:flex justify-between items-center text-sm">
         <div className="text-secondary flex items-center justify-center md:justify-start gap-2 mb-4 md:mb-0">
           <Github size={16} /> Open Source Project
         </div>
         <div className="text-muted text-xs mx-auto md:mx-0">
           Student project — not affiliated with any government or intelligence agency.
         </div>
      </footer>
    </div>
  );
}

const Step = ({num, title, desc, active, icon: Icon}) => (
  <div className={`flex flex-col w-48 p-4 rounded-lg border ${active ? 'bg-brand/10 border-brand/30' : 'bg-canvas border-subtle'}`}>
    <div className={`flex items-center justify-between mb-4 ${active ? 'text-brand' : 'text-muted'}`}>
      <span className="font-mono text-xl font-bold">{num}</span>
      <Icon size={20} />
    </div>
    <div className="text-white font-bold mb-1">{title}</div>
    <div className="text-xs text-secondary leading-relaxed">{desc}</div>
  </div>
);
