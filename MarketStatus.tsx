'use client';

import { useState, useEffect } from 'react';

export function MarketStatus() {
  const [status, setStatus] = useState('OPEN');
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        timeZone: 'America/New_York' 
      }));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 30000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-right">
      <div className="text-xs uppercase tracking-widest text-[#666]">CME GLOBEX</div>
      <div className="text-2xl font-mono text-emerald-400 flex items-center gap-2 justify-end">
        {status} 
        <span className="text-xs bg-emerald-500/10 px-2 py-0.5 rounded text-emerald-400">LIVE</span>
      </div>
      <div className="text-xs text-[#888] font-mono">{time} ET</div>
    </div>
  );
}
