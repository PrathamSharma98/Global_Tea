import React, { useRef, useEffect, useState } from 'react';
import { Mic, Send, Zap } from 'lucide-react';
import { mockTickerData, mockEvents } from '../data/mockData';

const TICKER_ITEMS = [
  ...mockTickerData,
  ...mockEvents.slice(0,6).map(e => ({ time: e.time, headline: e.headline, category: e.category, flag: e.flag }))
];

const catColor = (c) => {
  const map = { conflict: '#ff0040', economy: '#ffb800', cyber: '#b026ff', diplomacy: '#00ff41', policy: '#00f0ff', disaster: '#ff6b00' };
  return map[c] || '#8ca5b5';
};

export default function Footer() {
  const [query, setQuery] = useState('');
  const tickerRef = useRef(null);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex flex-col">
      {/* AI Chat Bar */}
      <div className="border-t border-subtle bg-black/90 backdrop-blur-xl px-4 py-2 flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-brand/10 border border-brand/30 rounded text-xs font-display font-bold text-brand tracking-widest flex-shrink-0">
          <Zap size={12} /> Gemini 2.0 Flash
        </div>
        <div className="text-xs font-mono text-muted flex-shrink-0 border-l border-subtle pl-3">BIE AI</div>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Ask BIE via ✦ Gemini 2.0 Flash..."
          className="flex-1 bg-transparent text-sm font-mono text-primary placeholder:text-muted outline-none"
        />
        <button className="p-2 rounded bg-surface border border-subtle text-muted hover:text-accent hover:border-accent transition-colors">
          <Mic size={16} />
        </button>
        <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-xs font-display font-bold text-accent">HI</div>
        <button className="px-4 py-2 bg-brand text-canvas text-sm font-display font-bold tracking-widest rounded hover:bg-brand-hover transition-colors flex items-center gap-2" style={{boxShadow: '0 0 15px rgba(255, 107, 0, 0.3)'}}>
          Analyze <Send size={12} />
        </button>
      </div>

      {/* Live Intel Marquee */}
      <div className="bg-canvas/95 border-t border-subtle/30 flex items-center overflow-hidden h-8">
        <div className="flex-shrink-0 px-4 bg-danger text-white text-[10px] font-display font-bold tracking-widest uppercase h-full flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white map-pulse inline-block" />
          LIVE INTEL
        </div>
        <div className="flex-1 overflow-hidden relative">
          <div className="flex gap-10 whitespace-nowrap animate-marquee">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="inline-flex items-center gap-2 text-[11px] font-mono">
                <span>{item.flag}</span>
                <span className="font-bold" style={{ color: catColor(item.category) }}>{item.category?.toUpperCase()}</span>
                <span className="text-secondary">{item.headline}</span>
                <span className="text-muted/40">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
