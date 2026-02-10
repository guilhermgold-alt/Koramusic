
import React, { useState, useEffect } from 'react';

const LiveViewers: React.FC = () => {
  const [count, setCount] = useState(275);

  useEffect(() => {
    const interval = setInterval(() => {
      const variation = Math.floor(Math.random() * 7) - 3; // Small variation -3 to +3
      setCount(prev => {
        const next = prev + variation;
        if (next < 240) return 240;
        if (next > 350) return 350;
        return next;
      });
    }, 8000); // Updated to 8 seconds as requested
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-[60] reveal pointer-events-none sm:pointer-events-auto">
      <div className="flex items-center gap-2.5 py-1.5 px-3.5 bg-black/30 border border-white/5 rounded-full backdrop-blur-md transition-all duration-500 hover:bg-black/50 hover:border-white/10 group">
        {/* Minimalist Eye Icon */}
        <div className="flex items-center justify-center opacity-60 group-hover:opacity-100 transition-opacity">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="16" viewBox="0 0 29 22" fill="none">
            <path className="stroke-white/80" d="M25.7203 9.69622C26.3156 10.4749 26.3156 11.5262 25.7203 12.3036C23.8451 14.7516 19.3462 19.7919 14.0936 19.7919C8.84105 19.7919 4.3421 14.7516 2.46691 12.3036C2.17726 11.9308 2.02002 11.4721 2.02002 10.9999C2.02002 10.5278 2.17726 10.0691 2.46691 9.69622C4.3421 7.2483 8.84105 2.20801 14.0936 2.20801C19.3462 2.20801 23.8451 7.2483 25.7203 9.69622Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            <path className="stroke-white animate-pulse" d="M14.0937 14.7679C16.1746 14.7679 17.8616 13.0809 17.8616 10.9999C17.8616 8.91891 16.1746 7.23193 14.0937 7.23193C12.0127 7.23193 10.3257 8.91891 10.3257 10.9999C10.3257 13.0809 12.0127 14.7679 14.0937 14.7679Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
        </div>

        {/* Counter and Text */}
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-sm text-white/90 tabular-nums tracking-tight">
            {count}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/40 group-hover:text-white/60 transition-colors whitespace-nowrap">
            escutando agora
          </span>
        </div>

        {/* Discreet pulse dot */}
        <div className="ml-1">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-30"></span>
            <span className="relative inline-flex rounded-full h-1 w-1 bg-brand-gold/60"></span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default LiveViewers;
