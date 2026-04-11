import React, { useState, Suspense } from 'react';
import { useLiveTime, useLocalStorage } from '../hooks/performanceHooks';

const Globe3D = React.lazy(() => import('../../src/components/Globe3D'));

/**
 * IntelligenceDashboard — optimized wrapper around the core dashboard
 * Handles code-splitting, memoized state, and performance monitoring.
 */
export default function IntelligenceDashboard() {
  const time = useLiveTime();
  const [activeView, setActiveView] = useLocalStorage('gt_active_view', 0);
  const [perfMetrics, setPerfMetrics] = useState({ fps: 60, memory: 'N/A' });

  // Monitor FPS using requestAnimationFrame
  React.useEffect(() => {
    let frames = 0;
    let lastTime = performance.now();
    let raf;
    const tick = () => {
      frames++;
      const now = performance.now();
      if (now - lastTime >= 1000) {
        setPerfMetrics(prev => ({ ...prev, fps: frames }));
        frames = 0;
        lastTime = now;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div style={{ position: 'relative' }}>
      {/* Dev-only perf overlay */}
      {import.meta.env.DEV && (
        <div style={{
          position: 'fixed', top: 8, right: 8, zIndex: 9999,
          background: 'rgba(0,0,0,0.7)', color: '#00ff41',
          fontFamily: 'monospace', fontSize: 11, padding: '4px 8px',
          border: '1px solid #00ff41', borderRadius: 2, pointerEvents: 'none'
        }}>
          FPS: {perfMetrics.fps} | {time.toTimeString().split(' ')[0]}
        </div>
      )}

      <Suspense fallback={
        <div style={{ color: '#00f0ff', fontFamily: 'monospace', padding: 32, textAlign: 'center' }}>
          Loading intelligence modules...
        </div>
      }>
        {/* Globe renders inside Dashboard — this file just wraps it */}
        <Globe3D width={460} height={460} />
      </Suspense>
    </div>
  );
}
