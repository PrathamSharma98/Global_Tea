import React, { useEffect, useRef, useState } from 'react';

const CONFLICT_POINTS = [
  { lat: 50.0, lng: 32.0, color: '#ff0040', label: 'Ukraine' },
  { lat: 31.5, lng: 34.8, color: '#ff0040', label: 'Middle East' },
  { lat: 22.0, lng: 114.0, color: '#ff6b00', label: 'South China Sea' },
  { lat: 28.6, lng: 77.2, color: '#00f0ff', label: 'India HQ' },
  { lat: 12.0, lng: 42.0, color: '#ff0040', label: 'Horn of Africa' },
  { lat: 15.0, lng: 30.0, color: '#ff6b00', label: 'Sudan' },
  { lat: 39.0, lng: 35.0, color: '#ffb800', label: 'Syria' },
  { lat: 15.5, lng: 44.0, color: '#ffb800', label: 'Yemen' },
  { lat: 37.5, lng: 127.0, color: '#ffb800', label: 'Korean Peninsula' },
  { lat: 35.0, lng: 105.0, color: '#ffb800', label: 'China' },
  { lat: 55.7, lng: 37.6, color: '#b026ff', label: 'Russia' },
  { lat: 40.7, lng: -74.0, color: '#00f0ff', label: 'USA' },
  { lat: 51.5, lng: -0.1, color: '#00f0ff', label: 'UK' },
  { lat: 24.7, lng: 46.7, color: '#00ff41', label: 'Saudi Arabia' },
  { lat: 25.2, lng: 55.3, color: '#00ff41', label: 'UAE' },
];

export default function Globe3D({ width = 460, height = 460 }) {
  const mountRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [dots, setDots] = useState('');

  // Animated dots for loading text
  useEffect(() => {
    const t = setInterval(() => setDots(d => d.length >= 3 ? '' : d + '.'), 400);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let globe;
    const init = async () => {
      const GlobeModule = await import('react-globe.gl');
      const Globe = GlobeModule.default;
      if (!mountRef.current) return;

      globe = Globe({ animateIn: true })(mountRef.current);

      globe
        .width(width)
        .height(height)
        .backgroundColor('rgba(0,0,0,0)')
        .globeImageUrl('//unpkg.com/three-globe/example/img/earth-night.jpg')
        .bumpImageUrl('//unpkg.com/three-globe/example/img/earth-topology.png')
        .atmosphereColor('#00f0ff')
        .atmosphereAltitude(0.18)
        .pointsData(CONFLICT_POINTS)
        .pointLat('lat')
        .pointLng('lng')
        .pointColor('color')
        .pointRadius(0.6)
        .pointAltitude(0.015)
        .pointLabel('label')
        .ringsData(CONFLICT_POINTS.filter(p => p.color === '#ff0040'))
        .ringLat('lat')
        .ringLng('lng')
        .ringColor(() => '#ff0040')
        .ringMaxRadius(4)
        .ringPropagationSpeed(2)
        .ringRepeatPeriod(800);

      globe.controls().autoRotate = true;
      globe.controls().autoRotateSpeed = 0.4;
      globe.controls().enableZoom = false;

      // Center on India
      globe.pointOfView({ lat: 20, lng: 77, altitude: 2.0 }, 1000);

      setLoading(false);
    };

    init();
    return () => {
      if (mountRef.current) mountRef.current.innerHTML = '';
    };
  }, [width, height]);

  return (
    <div style={{ width, height, position: 'relative' }}>
      {loading && (
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          background: 'transparent',
          color: '#00f0ff', fontFamily: 'JetBrains Mono, monospace', fontSize: 13,
          letterSpacing: 3, zIndex: 5
        }}>
          <div style={{ width: 60, height: 60, border: '2px solid #00f0ff', borderTop: '2px solid transparent',
            borderRadius: '50%', animation: 'spin 1s linear infinite', marginBottom: 16 }} />
          INITIALIZING GLOBE{dots}
        </div>
      )}
      <div ref={mountRef} style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.5s' }} />
    </div>
  );
}
