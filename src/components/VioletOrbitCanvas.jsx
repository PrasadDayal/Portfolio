import React, { useEffect, useRef } from 'react';

/**
 * Single luminous violet-magenta orbit ring with a smoothly orbiting 3D-shaded sphere
 * and subtle pointer-driven parallax.
 */
export default function VioletOrbitCanvas({ mouseOffset = { x: 0, y: 0 } }) {
  const orbRef = useRef(null);
  const orbGlowRef = useRef(null);

  useEffect(() => {
    let frameId;
    let angle = -0.55; // Start near upper-right as in the Violet Orbit concept
    const rx = 210;
    const ry = 82;
    const cx = 260;
    const cy = 220;

    const tick = () => {
      angle += 0.0045;
      const x = cx + rx * Math.cos(angle);
      const y = cy + ry * Math.sin(angle);

      if (orbRef.current) {
        orbRef.current.setAttribute('cx', x.toFixed(2));
        orbRef.current.setAttribute('cy', y.toFixed(2));
      }
      if (orbGlowRef.current) {
        orbGlowRef.current.setAttribute('cx', x.toFixed(2));
        orbGlowRef.current.setAttribute('cy', y.toFixed(2));
      }
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const parallaxStyle = {
    transform: `translate3d(${mouseOffset.x * 16}px, ${mouseOffset.y * 16}px, 0)`,
    transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
  };

  return (
    <div
      className="relative w-full h-full flex items-center justify-center select-none pointer-events-none"
      style={parallaxStyle}
      aria-hidden="true"
    >
      {/* Ambient deep violet aura behind the orbit */}
      <div className="absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22)_0%,rgba(109,40,217,0.08)_45%,transparent_72%)] blur-2xl" />

      <svg
        viewBox="0 0 520 440"
        className="w-full max-w-[540px] h-auto overflow-visible"
      >
        <defs>
          {/* Orbit ring gradient: bright luminous arc on bottom-right, softer fade on top-left */}
          <linearGradient id="violetOrbitStroke" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.25" />
            <stop offset="45%" stopColor="#8B5CF6" stopOpacity="0.65" />
            <stop offset="82%" stopColor="#C084FC" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#F0ABFC" stopOpacity="0.9" />
          </linearGradient>

          {/* 3D shaded sphere gradient */}
          <radialGradient id="violetOrbFill" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#F5F3FF" />
            <stop offset="28%" stopColor="#A78BFA" />
            <stop offset="68%" stopColor="#6D28D9" />
            <stop offset="100%" stopColor="#2E1065" />
          </radialGradient>

          {/* Soft glow around the orbiting sphere */}
          <radialGradient id="orbHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C084FC" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#8B5CF6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#6D28D9" stopOpacity="0" />
          </radialGradient>

          <filter id="ringGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Tilted orbital plane */}
        <g transform="rotate(-26 260 220)">
          {/* Outer diffused glow ring */}
          <ellipse
            cx="260"
            cy="220"
            rx="210"
            ry="82"
            fill="none"
            stroke="#A855F7"
            strokeWidth="6"
            strokeOpacity="0.16"
            filter="url(#ringGlow)"
          />

          {/* Crisp luminous primary orbit ring */}
          <ellipse
            cx="260"
            cy="220"
            rx="210"
            ry="82"
            fill="none"
            stroke="url(#violetOrbitStroke)"
            strokeWidth="2.2"
          />

          {/* Orb atmospheric halo */}
          <circle
            ref={orbGlowRef}
            cx="438"
            cy="177"
            r="44"
            fill="url(#orbHalo)"
          />

          {/* 3D Violet Sphere */}
          <circle
            ref={orbRef}
            cx="438"
            cy="177"
            r="17"
            fill="url(#violetOrbFill)"
          />
        </g>
      </svg>
    </div>
  );
}
