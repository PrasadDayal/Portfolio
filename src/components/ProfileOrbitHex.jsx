import React, { useState } from 'react';

/**
 * Combined Concentric Aurora Rings (#9) + Gradient Rim-Light Ring (#6)
 * profile photo with ambient glow and subtle pointer-driven parallax.
 */
export default function ProfileOrbitHex({
  mouseOffset = { x: 0, y: 0 },
  src = '/Prasad_Dayal.png',
  alt = 'Prasad Dayal',
}) {
  const [imgError, setImgError] = useState(false);

  const parallaxStyle = {
    transform: `translate3d(${mouseOffset.x * 16}px, ${mouseOffset.y * 16}px, 0)`,
    transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
  };

  return (
    <div
      className="relative w-full h-full flex items-center justify-center select-none pointer-events-none"
      style={parallaxStyle}
    >
      {/* Ambient deep gold aura */}
      <div className="absolute w-[340px] h-[340px] sm:w-[430px] sm:h-[430px] lg:w-[480px] lg:h-[480px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.24)_0%,rgba(243,208,120,0.08)_45%,transparent_72%)] blur-2xl" />

      {/* Concentric + Rim-Light Stage */}
      <div className="relative w-[300px] h-[300px] sm:w-[390px] sm:h-[390px] lg:w-[440px] lg:h-[440px] flex items-center justify-center">
        {/* #9: Outer pulsing concentric aurora ring */}
        <div className="absolute inset-0 rounded-full border border-[#D4AF37]/25 animate-pulse" />

        {/* #9: Middle crisp aurora ring */}
        <div className="absolute inset-4 sm:inset-5 rounded-full border border-[#F3D078]/35 shadow-[0_0_32px_rgba(212,175,55,0.2)]" />

        {/* #6: Crisp Gradient Rim-Light Ring */}
        <div className="relative p-[3.5px] rounded-full bg-gradient-to-tr from-[#9A7418] via-[#D4AF37] to-[#F3D078] shadow-[0_0_48px_rgba(212,175,55,0.42)]">
          {/* Clean inner gap matching active Dark/Light background */}
          <div className="p-2 sm:p-2.5 rounded-full bg-[var(--bg-primary)]">
            <div className="w-[228px] h-[228px] sm:w-[300px] sm:h-[300px] lg:w-[340px] lg:h-[340px] rounded-full overflow-hidden bg-[#090517] flex items-center justify-center">
              {!imgError ? (
                <img
                  src={src}
                  alt={alt}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,#2E1065,#090517)] text-center px-4">
                  <span className="text-2xl sm:text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-[#FAFAF9] via-[#D4AF37] to-[#F3D078]">
                    Prasad Dayal
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
