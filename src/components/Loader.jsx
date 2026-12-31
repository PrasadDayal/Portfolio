import React, { useEffect, useState } from 'react';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFading(true);
            setTimeout(() => {
              if (onComplete) onComplete();
            }, 600);
          }, 300);
          return 100;
        }
        const increment = Math.max(1, Math.floor((100 - prev) * 0.15));
        return Math.min(100, prev + increment);
      });
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#03040B] transition-opacity duration-700 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background radial glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-[#8B2CFF]/15 blur-[120px] pointer-events-none" />
      <div className="absolute w-[300px] h-[300px] rounded-full bg-[#00D9FF]/12 blur-[100px] pointer-events-none translate-y-12" />

      {/* Orbiting Ring & Logo Container */}
      <div className="relative flex items-center justify-center w-36 h-36 mb-8">
        {/* Outer pulsating dashed orbital ring */}
        <div className="absolute inset-0 rounded-full border border-[#8B2CFF]/35 border-dashed animate-[spin_8s_linear_infinite]" />
        
        {/* Counter-rotating cyan ring */}
        <div className="absolute inset-2 rounded-full border border-[#00D9FF]/50 border-t-transparent animate-[spin_5s_linear_infinite_reverse]" />
        
        {/* Inner glowing purple halo */}
        <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#8B2CFF]/25 to-[#00D9FF]/20 blur-sm animate-pulse" />

        {/* Brand Monogram */}
        <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-[#050817] border border-[#8B2CFF]/60 shadow-[0_0_25px_rgba(139,44,255,0.6)]">
          <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-[#F5F7FF] via-[#A855F7] to-[#00D9FF] bg-clip-text text-transparent">
            P.D
          </span>
          {/* Corner accent glow */}
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#00D9FF] shadow-[0_0_12px_#00D9FF] animate-ping" />
        </div>
      </div>

      {/* Title & Status */}
      <div className="text-center px-4 max-w-sm w-full">
        <h2 className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#F5F7FF] mb-2 font-mono">
          INITIALIZING DIGITAL EXPERIENCE...
        </h2>
        
        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-[#050817] rounded-full overflow-hidden border border-[#8B2CFF]/30 p-[1px] relative shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-[#8B2CFF] via-[#2563FF] to-[#00D9FF] rounded-full transition-all duration-150 relative shadow-[0_0_15px_#00D9FF]"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-0 bottom-0 w-2 bg-white blur-[1px]" />
          </div>
        </div>

        {/* Progress Percentage */}
        <div className="flex justify-between items-center mt-3 text-xs font-mono text-[#A7B0CA]">
          <span className="text-[#A855F7]">Prasad Dayal // Cosmic v3.0</span>
          <span className="text-[#00D9FF] font-bold">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
