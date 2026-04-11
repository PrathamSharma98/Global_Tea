import React from 'react';
import { 
  Navbar, 
  LeftSidebar, 
  EventCard, 
  TickerChip, 
  CiiGauge, 
  IntelBullet, 
  ThreatBadge,
  MapMarker
} from '../components';
import { mockEvents, mockTickerData } from '../data/mockData';
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { Coffee, TrendingUp } from 'lucide-react';

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export default function Dashboard() {
  return (
    <div className="page-container h-screen overflow-hidden flex flex-col">
      <Navbar />
      
      <div className="flex flex-1 overflow-hidden">
        <LeftSidebar />
        
        {/* Main Content Area */}
        <main className="flex-1 flex flex-col overflow-y-auto bg-canvas relative">
          
          {/* Map Hero */}
          <div className="h-[45vh] min-h-[300px] bg-canvas relative border-b border-subtle overflow-hidden">
             {/* Map Legend Overlay */}
             <div className="absolute bottom-4 left-4 z-10 hidden sm:flex items-center gap-4 bg-surface/80 backdrop-blur-md px-4 py-2 border border-subtle rounded-md">
                <div className="text-[10px] font-bold text-muted uppercase tracking-wider">CII Score</div>
                <div className="w-32 h-1.5 rounded-full bg-gradient-to-r from-canvas via-warning to-danger"></div>
                <div className="flex items-center gap-3 border-l border-subtle pl-4">
                  <div className="flex items-center gap-1.5 scale-75 origin-left">
                    <MapMarker type="conflict" x={0} y={0} /> <span className="text-xs text-secondary ml-4">Conflict</span>
                  </div>
                </div>
             </div>

             {/* Title */}
             <div className="absolute top-4 left-4 z-10 text-xl font-heading font-bold text-white drop-shadow-md">
               Global Instability Map <span className="text-accent ml-2 text-sm">· Live</span>
             </div>

             <ComposableMap projectionConfig={{ scale: 140 }} width={800} height={400} style={{ width: "100%", height: "100%" }}>
                <Geographies geography={geoUrl}>
                  {({ geographies }) =>
                    geographies.map((geo) => (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        fill="#0d1526"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth={0.5}
                        style={{
                          default: { outline: "none" },
                          hover: { fill: "#1a243a", outline: "none" },
                          pressed: { outline: "none" },
                        }}
                      />
                    ))
                  }
                </Geographies>
                {/* Example Markers manually placed for demo */}
                <foreignObject x={450} y={150} width={30} height={30}><MapMarker type="conflict" x={50} y={50}/></foreignObject>
                <foreignObject x={600} y={120} width={30} height={30}><MapMarker type="protest" x={50} y={50}/></foreignObject>
                <foreignObject x={200} y={100} width={30} height={30}><MapMarker type="cyber" x={50} y={50}/></foreignObject>
             </ComposableMap>
          </div>

          {/* Ticker */}
          <div className="border-b border-subtle bg-surface flex items-center overflow-x-auto no-scrollbar whitespace-nowrap p-3 gap-3">
             <div className="text-[10px] font-bold text-brand uppercase tracking-wider px-2 border-r border-subtle flex-shrink-0">
               Spilled
             </div>
             {mockTickerData.map((t, i) => (
               <TickerChip key={i} {...t} />
             ))}
          </div>

          {/* Today's Brew (Events) */}
          <div className="p-6">
            <h2 className="text-xl font-heading font-bold mb-6 flex items-center gap-2">
              <Coffee className="text-brand" size={20}/> Today's Brew
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockEvents.map(ev => <EventCard key={ev.id} event={ev} />)}
            </div>
          </div>
          
        </main>

        {/* Right Intelligence Panel */}
        <aside className="w-80 flex-shrink-0 bg-surface border-l border-subtle h-[calc(100vh-60px)] overflow-y-auto p-5 hidden xl:flex flex-col">
          <h2 className="text-lg font-heading font-bold mb-6 flex items-center gap-2">
            Intel Brief <div className="w-2 h-2 rounded-full bg-accent mt-0.5"></div>
          </h2>

          <div className="mb-8">
            <CiiGauge score={71} />
          </div>

          <div className="mb-8">
            <div className="text-xs text-secondary font-semibold uppercase tracking-wider mb-2">Global Threat Index</div>
            <div className="w-full bg-canvas h-1.5 rounded-full overflow-hidden mb-1">
               <div className="h-full bg-gradient-to-r from-warning to-danger w-[64%]"></div>
            </div>
            <div className="text-right text-xs font-mono text-danger">6.4/10</div>
          </div>

          <div className="flex gap-4 border-y border-subtle py-4 mb-8">
             <div className="flex-1">
               <div className="text-xl font-mono font-bold text-accent">14</div>
               <div className="text-[10px] text-muted uppercase">Active Conflicts</div>
             </div>
             <div className="flex-1 border-l border-subtle pl-4">
               <div className="text-xl font-mono font-bold text-white">38</div>
               <div className="text-[10px] text-muted uppercase">Events Today</div>
             </div>
             <div className="flex-1 border-l border-subtle pl-4">
               <div className="text-xl font-mono font-bold text-brand">9</div>
               <div className="text-[10px] text-muted uppercase">India-Relevant</div>
             </div>
          </div>

          <div className="mb-8 flex-1">
            <div className="text-xs uppercase tracking-wider text-muted font-bold mb-4">Hot Takes</div>
            <IntelBullet category="conflict" text="Escalation likely in Eastern Europe within 48h." />
            <IntelBullet category="policy" text="New tech tariffs to slow regional electronics manufacturing by 15%." />
            <IntelBullet category="cyber" text="Banking trojan signature points to coordinated state action." />
            <IntelBullet category="diplomacy" text="Peace treaty creates new opening for Indian energy investments." />
          </div>

          <div className="bg-canvas border border-danger/30 rounded-lg p-4">
             <div className="text-xs uppercase tracking-wider text-danger font-bold mb-3 flex items-center gap-1">
               <TrendingUp size={12}/> Steep Watch
             </div>
             <ul className="text-sm text-secondary space-y-2">
               <li className="flex justify-between items-center"><span className="text-white">Taiwan Strait</span><span className="text-danger">↑</span></li>
               <li className="flex justify-between items-center"><span className="text-white">Sudan</span><span className="text-danger">↑</span></li>
               <li className="flex justify-between items-center"><span className="text-white">Red Sea</span><span className="text-danger">↑</span></li>
             </ul>
          </div>
          
        </aside>
      </div>
    </div>
  );
}
