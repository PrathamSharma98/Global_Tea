import React, { Suspense, useState } from 'react';
import { Navbar, LeftSidebar, ThreatBadge, IntelBullet } from '../components';
import Footer from '../components/Footer';
import Globe3D from '../components/Globe3D';
import { mockEvents, mockBilateralRelations, activeTheatres } from '../data/mockData';
import { TrendingUp, TrendingDown, Globe, Link as LinkIcon, Activity, BarChart3, Radar, ShieldAlert } from 'lucide-react';

const KpiCard = ({ label, value, sub, trend, color = '#00f0ff' }) => (
  <div className="bg-surface border border-subtle p-5 flex flex-col justify-between relative overflow-hidden group hover:border-[#1a1a2e] transition-colors" style={{boxShadow: `inset 0 0 40px rgba(0,0,0,0.5)`}}>
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{background:`radial-gradient(circle at 50% -10%, ${color}08, transparent 70%)`}} />
    <div className="text-[10px] font-mono tracking-widest text-muted uppercase mb-3">{label}</div>
    <div className="font-display font-bold leading-none mb-2" style={{ fontSize: '3rem', color, textShadow: `0 0 20px ${color}60` }}>
      {value}
    </div>
    <div className="flex items-center gap-2">
      {trend > 0
        ? <TrendingUp size={12} className="text-danger" />
        : <TrendingDown size={12} className="text-success" />
      }
      <span className="text-[11px] font-mono" style={{ color: trend > 0 ? '#ff0040' : '#00ff41' }}>{Math.abs(trend)}%</span>
      <span className="text-[11px] text-muted">{sub}</span>
    </div>
  </div>
);

const IntelStreamItem = ({ event }) => {
  const catColors = { conflict: '#ff0040', economy: '#ffb800', cyber: '#b026ff', diplomacy: '#00ff41', policy: '#00f0ff', disaster: '#ff6b00' };
  const color = catColors[event.category] || '#8ca5b5';
  return (
    <div className="border-l-2 pl-3 py-2 mb-3 hover:bg-surface/50 cursor-pointer transition-colors rounded-r pr-2" style={{ borderColor: color }}>
      <div className="text-[13px] text-primary font-heading font-semibold leading-snug mb-1">{event.headline}</div>
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-mono font-bold tracking-widest uppercase" style={{ color }}>{event.category}</span>
        <span className="text-[10px] text-muted">{event.source}</span>
        <span className="text-[10px] text-muted ml-auto">{event.time}</span>
      </div>
    </div>
  );
};

const VIEWS = ['Globe View', 'Knowledge Graph', 'Intelligence Graph'];

const COUNTRY_COMPARISON = [
  { country: 'India', flag: '🇮🇳', defense: 82, economy: 74, cyber: 69, geopolitical: 76 },
  { country: 'China', flag: '🇨🇳', defense: 89, economy: 81, cyber: 85, geopolitical: 68 },
  { country: 'USA', flag: '🇺🇸', defense: 93, economy: 88, cyber: 87, geopolitical: 79 },
  { country: 'Pakistan', flag: '🇵🇰', defense: 71, economy: 52, cyber: 58, geopolitical: 49 },
];

const WAR_SIGNAL_WEIGHTS = {
  conflict: 22,
  cyber: 16,
  diplomacy: -10,
  policy: 8,
  economy: 6,
  disaster: 3,
};

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export default function Dashboard() {
  const [activeView, setActiveView] = useState(0);

  const conflictEvents = mockEvents.filter((event) => event.category === 'conflict').length;
  const cyberEvents = mockEvents.filter((event) => event.category === 'cyber').length;
  const diplomacyEvents = mockEvents.filter((event) => event.category === 'diplomacy').length;

  const relationSignal = mockBilateralRelations.reduce((score, relation) => {
    if (relation.status === 'PARTNER') return score + 3;
    if (relation.status === 'TENSE') return score - 2;
    if (relation.status === 'HOSTILE') return score - 4;
    return score + 1;
  }, 50);

  const conflictScore = clamp(
    mockEvents.reduce((sum, event) => sum + (WAR_SIGNAL_WEIGHTS[event.category] || 0), 30),
    0,
    100,
  );

  const intelligenceConfidence = clamp(
    Math.round((relationSignal + (diplomacyEvents * 3) - (conflictEvents * 4) + (cyberEvents * 2)) / 1.1),
    20,
    98,
  );

  const warPredictions = activeTheatres.map((theatre) => {
    const probability = clamp(Math.round(theatre.intensity * 0.82 + conflictScore * 0.18), 5, 97);
    return {
      ...theatre,
      probability,
      timeframe: probability > 80 ? '0-30 days' : probability > 65 ? '1-3 months' : '3-6 months',
      severityLabel: probability > 80 ? 'Critical' : probability > 65 ? 'Elevated' : 'Watch',
    };
  }).sort((a, b) => b.probability - a.probability);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-canvas">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        <LeftSidebar />

        {/* Main scrollable content */}
        <main className="flex-1 flex flex-col overflow-y-auto pb-24">

          {/* View Tabs */}
          <div className="px-8 pt-6 flex items-center gap-3">
            {VIEWS.map((v, i) => (
              <button
                key={v}
                onClick={() => setActiveView(i)}
                className={`flex items-center gap-2 px-5 py-2.5 text-sm font-display font-bold tracking-widest uppercase transition-all border ${
                  activeView === i
                    ? 'bg-brand text-canvas border-brand'
                    : 'border-subtle text-secondary hover:border-accent/40 hover:text-white'
                }`}
                style={activeView === i ? { boxShadow: '0 0 20px rgba(255,107,0,0.3)' } : {}}
              >
                {i === 0 && <Globe size={14} />}
                {i === 1 && <Activity size={14} />}
                {i === 2 && <LinkIcon size={14} />}
                {v}
              </button>
            ))}
          </div>

          {/* Hero Grid */}
          <div className="flex flex-col xl:flex-row gap-6 px-8 pt-6 pb-6">

            {/* The Globe Card */}
            <div className="flex-1 bg-surface border border-subtle relative overflow-hidden" style={{ minHeight: 480 }}>
              {/* Scan line effect */}
              <div className="absolute inset-0 pointer-events-none" style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,240,255,0.012) 2px, rgba(0,240,255,0.012) 4px)',
              }} />

              {/* Data Layer tabs */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                <span className="text-[9px] font-mono text-muted tracking-widest uppercase">DATA LAYER</span>
                {['Risk','GDP','Military','Trade','Cyber','Orbital'].map((l, i) => (
                  <button key={l} className={`px-2.5 py-1 text-[10px] font-mono border transition-colors rounded ${i === 0 ? 'border-warning/50 text-warning bg-warning/10' : 'border-subtle text-muted hover:text-white'}`}>
                    {l}
                  </button>
                ))}
              </div>

              {/* Globe */}
              <div className="flex items-center justify-center h-full py-12">
                <Suspense fallback={<div className="text-accent font-mono text-sm animate-pulse">Initializing orbital view...</div>}>
                  <Globe3D width={460} height={460} />
                </Suspense>
              </div>

              {/* Legend */}
              <div className="absolute bottom-4 left-4 z-10 bg-black/60 border border-subtle px-3 py-2 text-[10px] font-mono">
                <div className="text-muted uppercase tracking-widest mb-2">THREAT LEVEL</div>
                {[['CRITICAL','#ff0040'],['HIGH','#ff6b00'],['MEDIUM','#ffb800'],['LOW','#00ff41']].map(([l,c]) => (
                  <div key={l} className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full inline-block" style={{backgroundColor: c}} />
                    <span style={{color: c}}>{l}</span>
                  </div>
                ))}
                <div className="text-muted mt-2">Drag · Scroll · Dbl-tap reset</div>
              </div>

              {/* India Focus button */}
              <div className="absolute bottom-4 right-4 z-10 flex flex-col gap-2">
                <button className="px-3 py-1.5 bg-black/60 border border-accent/40 text-accent text-[11px] font-mono tracking-wider hover:bg-accent/10 transition-colors">
                  🇮🇳 India Focus
                </button>
                <button className="px-3 py-1.5 bg-black/60 border border-subtle text-secondary text-[11px] font-mono tracking-wider hover:bg-surface transition-colors">
                  ↺ Reset
                </button>
              </div>

              {/* Globe stats corner */}
              <div className="absolute top-4 right-4 z-10 bg-black/60 border border-subtle px-3 py-2 text-[10px] font-mono min-w-32">
                <div className="text-accent font-bold tracking-widest mb-2">⊕ BIE GLOBE</div>
                <div className="flex justify-between text-muted mb-1"><span>Nations</span><span className="text-white">15</span></div>
                <div className="flex justify-between text-muted mb-1"><span>Active Alerts</span><span className="text-warning">3</span></div>
                <div className="flex justify-between text-muted mb-1"><span>Threats</span><span className="text-danger font-bold">HIGH</span></div>
                <div className="flex justify-between text-muted"><span>Uptime</span><span className="text-success">24s</span></div>
              </div>
            </div>

            {/* Right KPI + Intel Stream */}
            <div className="flex flex-col gap-4 xl:w-80 2xl:w-96">
              {/* 2x2 KPI Grid */}
              <div className="grid grid-cols-2 gap-4">
                <KpiCard label="Threat Level" value="4.2" sub="Moderate Risk" trend={12} color="#ffb800" />
                <KpiCard label="Defense Status" value="92" sub="High Readiness" trend={-5} color="#00ff41" />
                <KpiCard label="Economic Index" value="7.8" sub="Strong Growth" trend={-8} color="#00f0ff" />
                <KpiCard label="Stability Score" value="76" sub="Stable" trend={-3} color="#b026ff" />
              </div>

              {/* Intelligence Stream */}
              <div className="flex-1 bg-surface border border-subtle p-4 overflow-y-auto" style={{ maxHeight: 320 }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[12px] font-display font-bold tracking-widest uppercase text-white">Intelligence Stream</h3>
                  <span className="text-[10px] font-mono text-muted">{mockEvents.length} events · all domains</span>
                </div>
                {/* Filter chips */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {['All','Geop','Econ','Defe','Tech','Clim','Soci'].map((f, i) => (
                    <button key={f} className={`px-2 py-0.5 text-[10px] font-mono border transition-colors ${i === 0 ? 'bg-white text-canvas border-white' : 'border-subtle text-secondary hover:text-white'}`}>
                      {f}
                    </button>
                  ))}
                </div>
                {mockEvents.map(ev => <IntelStreamItem key={ev.id} event={ev} />)}
              </div>
            </div>
          </div>

          {/* Bottom Hot Takes */}
          <div className="px-8 pb-6">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
              <div className="border border-subtle bg-surface p-5">
                <div className="flex items-center gap-2 mb-4">
                  <BarChart3 size={14} className="text-accent" />
                  <h3 className="text-[12px] font-display font-bold tracking-widest uppercase text-white">Country Comparison</h3>
                </div>
                <div className="space-y-3">
                  {COUNTRY_COMPARISON.map((entry) => {
                    const composite = Math.round((entry.defense + entry.economy + entry.cyber + entry.geopolitical) / 4);
                    return (
                      <div key={entry.country} className="border border-subtle px-3 py-2">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-heading text-white">{entry.flag} {entry.country}</span>
                          <span className="text-[11px] font-mono text-accent">Composite {composite}</span>
                        </div>
                        <div className="grid grid-cols-4 gap-2 text-[10px] font-mono">
                          <span className="text-secondary">DEF {entry.defense}</span>
                          <span className="text-secondary">ECO {entry.economy}</span>
                          <span className="text-secondary">CYB {entry.cyber}</span>
                          <span className="text-secondary">GEO {entry.geopolitical}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="border border-subtle bg-surface p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Radar size={14} className="text-warning" />
                  <h3 className="text-[12px] font-display font-bold tracking-widest uppercase text-white">Intelligence Engine</h3>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="border border-subtle p-3">
                    <div className="text-[10px] text-muted uppercase tracking-widest">Engine Confidence</div>
                    <div className="text-2xl font-display text-accent">{intelligenceConfidence}%</div>
                  </div>
                  <div className="border border-subtle p-3">
                    <div className="text-[10px] text-muted uppercase tracking-widest">Conflict Score</div>
                    <div className="text-2xl font-display text-danger">{conflictScore}</div>
                  </div>
                </div>
                <div className="space-y-2 text-[11px] font-mono">
                  <div className="flex items-center justify-between text-secondary"><span>Conflict Events</span><span className="text-danger">{conflictEvents}</span></div>
                  <div className="flex items-center justify-between text-secondary"><span>Cyber Escalations</span><span className="text-warning">{cyberEvents}</span></div>
                  <div className="flex items-center justify-between text-secondary"><span>Diplomatic Dampeners</span><span className="text-success">{diplomacyEvents}</span></div>
                  <div className="flex items-center justify-between text-secondary"><span>Relation Signal</span><span className="text-accent">{relationSignal}</span></div>
                </div>
              </div>

              <div className="border border-subtle bg-surface p-5">
                <div className="flex items-center gap-2 mb-4">
                  <ShieldAlert size={14} className="text-danger" />
                  <h3 className="text-[12px] font-display font-bold tracking-widest uppercase text-white">War Prediction</h3>
                </div>
                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {warPredictions.map((theatre) => (
                    <div key={theatre.region} className="border border-subtle px-3 py-2">
                      <div className="flex items-center justify-between text-[12px] mb-1">
                        <span className="text-white font-heading">{theatre.flag} {theatre.region}</span>
                        <span className="font-mono text-danger">{theatre.probability}%</span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-muted">{theatre.timeframe}</span>
                        <span className={`${theatre.severityLabel === 'Critical' ? 'text-danger' : theatre.severityLabel === 'Elevated' ? 'text-warning' : 'text-accent'}`}>
                          {theatre.severityLabel}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="px-8 pb-4">
            <div className="border border-subtle bg-surface p-5">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={14} className="text-brand" />
                <h3 className="text-[12px] font-display font-bold tracking-widest uppercase text-white">Hot Takes</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                <IntelBullet category="conflict" text="Escalation likely in Eastern Europe within 48h. LAC remains tense." />
                <IntelBullet category="policy" text="New tech tariffs to slow regional electronics manufacturing by 15%." />
                <IntelBullet category="cyber" text="Banking trojan signature points to coordinated state action." />
                <IntelBullet category="diplomacy" text="Peace treaty creates new opening for Indian energy investments." />
              </div>
            </div>
          </div>

        </main>
      </div>

      <Footer />
    </div>
  );
}
