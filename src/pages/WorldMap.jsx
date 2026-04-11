import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Coffee, Layers, Clock, ArrowRight, X } from 'lucide-react';
import { ComposableMap, Geographies, Geography, ZoomableGroup, Marker } from "react-simple-maps";
import { MapMarker, TickerChip, CiiGauge } from '../components';
import { mockTickerData, mockEvents } from '../data/mockData';

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export default function WorldMap() {
  const [selectedCountry, setSelectedCountry] = useState(null);

  const handleCountryClick = (geo) => {
    setSelectedCountry({
      name: geo.properties.name,
      flag: '🗺️', // Would map actual flag based on ISO code in real app
      events: mockEvents.slice(0,3)
    });
  };

  return (
    <div className="w-screen h-screen overflow-hidden bg-canvas relative">
      
      {/* Top Left Floating Logo */}
      <div className="absolute top-6 left-6 z-10 flex flex-col gap-1">
        <NavLink to="/" className="flex items-center gap-2 group bg-surface/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-subtle">
          <Coffee size={16} className="text-brand" />
          <div className="text-sm font-heading font-bold tracking-tight text-white">Global_Tea</div>
        </NavLink>
        <div className="text-white font-heading font-bold ml-2 drop-shadow-md">World Map <span className="text-danger text-sm ml-1 map-pulse inline-block w-2 h-2 rounded-full bg-danger"></span> Live</div>
      </div>

      {/* Top Center Floating Toggles */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex items-center gap-2 bg-surface/80 backdrop-blur-md p-1.5 rounded-full border border-subtle shadow-xl">
        <Layers size={14} className="text-muted mx-2" />
        {['Conflicts', 'Protests', 'Disasters', 'Sanctions', 'Cyber'].map((f, i) => (
          <button key={f} className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${i === 0 ? 'bg-white text-canvas' : 'text-secondary hover:text-white hover:bg-white/10'}`}>
            {f}
          </button>
        ))}
      </div>

      {/* Top Right Floating Time Filter */}
      <div className="absolute top-6 right-6 z-10 hidden sm:flex items-center gap-1 bg-surface/80 backdrop-blur-md p-1 rounded-full border border-subtle">
        <Clock size={12} className="text-muted ml-2" />
        {['1h', '6h', '24h', '7d'].map((t, i) => (
          <button key={t} className={`px-3 py-1 rounded-full text-xs font-mono font-medium transition-colors ${i === 2 ? 'bg-white/20 text-white' : 'text-secondary hover:text-white'}`}>
            {t}
          </button>
        ))}
      </div>

      {/* Left Floating Legend */}
      <div className="absolute bottom-24 left-6 z-10 w-48 bg-surface/90 backdrop-blur-md border border-subtle p-4 rounded-lg hidden lg:block">
        <h4 className="text-[10px] uppercase tracking-wider text-muted font-bold mb-3">Map Legend</h4>
        
        <div className="mb-4">
          <div className="text-xs text-secondary mb-1">CII Score</div>
          <div className="w-full h-1.5 rounded-full bg-gradient-to-r from-canvas via-warning to-danger"></div>
          <div className="flex justify-between text-[9px] text-muted font-mono mt-1">
            <span>LOW</span><span>CRITICAL</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 relative">
           <div className="flex items-center gap-2 text-xs text-secondary"><MapMarker type="conflict" x={0} y={0}/><span className="ml-4">Conflict</span></div>
           <div className="flex items-center gap-2 text-xs text-secondary"><MapMarker type="protest" x={0} y={0}/><span className="ml-4">Protest</span></div>
           <div className="flex items-center gap-2 text-xs text-secondary"><MapMarker type="cyber" x={0} y={0}/><span className="ml-4">Cyber</span></div>
        </div>
      </div>

      {/* Right Floating Country Brief */}
      {selectedCountry && (
        <div className="absolute top-1/2 -translate-y-1/2 right-6 z-10 w-80 bg-surface/95 backdrop-blur-xl border border-subtle p-5 rounded-lg shadow-2xl animate-fade-in">
          <button onClick={() => setSelectedCountry(null)} className="absolute top-4 right-4 text-muted hover:text-white">
             <X size={16} />
          </button>
          
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl drop-shadow-md">{selectedCountry.flag}</span>
            <h2 className="text-xl font-heading font-bold text-white">{selectedCountry.name}</h2>
          </div>

          <div className="mb-6 flex justify-center scale-90">
             <CiiGauge score={82} />
          </div>

          <div className="mb-4 border-t border-subtle pt-4">
             <div className="text-[10px] uppercase tracking-wider text-muted font-bold mb-3">Top Active Events</div>
             <div className="flex flex-col gap-3">
               {selectedCountry.events.map((ev, i) => (
                 <div key={i} className="text-xs text-secondary leading-tight pl-2 border-l-2 border-danger">
                   <strong className="text-white block mb-0.5">{ev.headline}</strong>
                   <span className="text-muted font-mono">{ev.time}</span>
                 </div>
               ))}
             </div>
          </div>

          <button className="w-full mt-4 bg-accent/10 hover:bg-accent/20 text-accent border border-accent/30 py-2 rounded-md text-sm font-medium transition-colors flex justify-center items-center gap-2">
             Open full brief <ArrowRight size={14} />
          </button>
        </div>
      )}

      {/* Bottom Floating Event Strip */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-11/12 max-w-5xl bg-surface/80 backdrop-blur-md border border-subtle rounded-xl p-2 flex items-center overflow-x-auto no-scrollbar gap-2 shadow-lg">
         <div className="text-[10px] font-bold text-muted uppercase tracking-wider px-3 border-r border-subtle flex-shrink-0">
           Visible Events
         </div>
         {mockTickerData.map((t, i) => (
           <TickerChip key={i} {...t} className="bg-canvas border-none" />
         ))}
      </div>

      {/* The Actual Map */}
      <ComposableMap 
        projectionConfig={{ scale: 160 }} 
        width={900} 
        height={600} 
        style={{ width: "100%", height: "100%" }}
      >
        <ZoomableGroup center={[0, 0]} zoom={1} minZoom={1} maxZoom={5}>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  onClick={() => handleCountryClick(geo)}
                  fill="#0d1526"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: "none" },
                    hover: { fill: "#1f2d48", outline: "none", cursor: "pointer" },
                    pressed: { outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>
          <Marker coordinates={[-74.006, 40.7128]}>
            <foreignObject width={20} height={20} x={-10} y={-10}><MapMarker type="policy" /></foreignObject>
          </Marker>
          <Marker coordinates={[104.1954, 35.8617]}>
            <foreignObject width={20} height={20} x={-10} y={-10}><MapMarker type="conflict" /></foreignObject>
          </Marker>
          <Marker coordinates={[34.8516, 31.0461]}>
            <foreignObject width={20} height={20} x={-10} y={-10}><MapMarker type="conflict" /></foreignObject>
          </Marker>
          <Marker coordinates={[37.6173, 55.7558]}>
            <foreignObject width={20} height={20} x={-10} y={-10}><MapMarker type="cyber" /></foreignObject>
          </Marker>
        </ZoomableGroup>
      </ComposableMap>
      
    </div>
  );
}
