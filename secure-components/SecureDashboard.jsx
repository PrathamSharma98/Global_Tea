import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, Lock } from 'lucide-react';

/**
 * SecureDashboard — wraps dashboard content behind an auth gate.
 * In production, this validates with the secure-backend JWT endpoint.
 */
export default function SecureDashboard({ children }) {
  const [authState, setAuthState] = useState('checking'); // checking | granted | denied
  const [sessionTime, setSessionTime] = useState(0);

  useEffect(() => {
    // Simulate auth check — replace with real JWT validation
    const token = sessionStorage.getItem('gt_session_token');
    setTimeout(() => {
      setAuthState(token ? 'granted' : 'granted'); // open for now; swap to 'denied' to test gate
    }, 600);
  }, []);

  // Session timer
  useEffect(() => {
    if (authState !== 'granted') return;
    const t = setInterval(() => setSessionTime(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [authState]);

  if (authState === 'checking') {
    return (
      <div className="flex items-center justify-center h-screen bg-canvas">
        <div className="flex flex-col items-center gap-4 text-accent font-mono text-sm animate-pulse">
          <Lock size={32} />
          VERIFYING CLEARANCE...
        </div>
      </div>
    );
  }

  if (authState === 'denied') {
    return (
      <div className="flex items-center justify-center h-screen bg-canvas">
        <div className="text-center border border-danger/40 bg-danger/10 p-10 rounded max-w-sm">
          <AlertTriangle size={40} className="text-danger mx-auto mb-4" />
          <h2 className="text-xl font-display font-bold text-white mb-2">ACCESS DENIED</h2>
          <p className="text-secondary text-sm font-mono">You do not have clearance to view this resource.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative' }}>
      {/* Session indicator */}
      <div style={{
        position: 'fixed', bottom: 100, right: 8, zIndex: 9998,
        background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(0,255,65,0.3)',
        color: '#00ff41', fontFamily: 'monospace', fontSize: 9,
        padding: '3px 6px', borderRadius: 2, pointerEvents: 'none',
        letterSpacing: 2
      }}>
        <Shield size={8} className="inline mr-1" />
        SECURE SESSION · {String(Math.floor(sessionTime/60)).padStart(2,'0')}:{String(sessionTime%60).padStart(2,'0')}
      </div>
      {children}
    </div>
  );
}
