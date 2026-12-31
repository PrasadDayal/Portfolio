import React, { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Sparkles, Mountain } from 'lucide-react';
import ProfileOrbitHex from '../components/ProfileOrbitHex';

const featuredItems = [
  { id: 'nexus', label: 'Nexus AI', icon: Sparkles },
  { id: 'mahatourism', label: 'MahaTourism', icon: Mountain },
];

export default function Hero({ onExploreClick }) {
  const sectionRef = useRef(null);
  const ctaRef = useRef(null);

  const [cursor, setCursor] = useState({ x: 65, y: 42 });
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [ctaTransform, setCtaTransform] = useState({ x: 0, y: 0 });

  const handleSectionMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setCursor({ x: xPct, y: yPct });
    setMouseOffset({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  const handleCtaMouseMove = (e) => {
    if (!ctaRef.current) return;
    const rect = ctaRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setCtaTransform({ x: dx, y: dy });
  };

  const resetCta = () => setCtaTransform({ x: 0, y: 0 });

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleSectionMouseMove}
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 overflow-hidden bg-[#060411]"
    >
      {/* Subtle Architectural Grid + Cursor Aurora Spotlight (#1 + Violet Orbit) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(rgba(212, 175, 55, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 175, 55, 0.05) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 transition-[background] duration-150 ease-out"
        style={{
          background: `radial-gradient(620px circle at ${cursor.x}% ${cursor.y}%, rgba(212, 175, 55, 0.14), rgba(243, 208, 120, 0.04) 40%, transparent 72%)`,
        }}
      />

      {/* Main Hero Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full py-6">
          {/* Left Column: Razor-Sharp Editorial Typography */}
          <div className="lg:col-span-6 text-left space-y-6">
            <div className="space-y-2">
              <h1 className="text-5xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-[#F5F3FF] leading-[1.05]">
                Prasad Dayal
              </h1>
              <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-medium tracking-tight text-[#D4AF37]">
                Software Developer
              </h2>
            </div>

            {/* Minimal Gold Accent Line */}
            <div className="w-10 h-[2px] bg-gradient-to-r from-[#D4AF37] to-[#F3D078] rounded-full" />

            {/* Clean Value Proposition */}
            <p className="max-w-md text-base sm:text-lg text-[#B4B0D0] leading-relaxed font-normal">
              Building useful, scalable software with a focus on real-world impact.
            </p>

            {/* Magnetic Primary CTA + Résumé Link */}
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <div
                ref={ctaRef}
                onMouseMove={handleCtaMouseMove}
                onMouseLeave={resetCta}
                style={{
                  transform: `translate3d(${ctaTransform.x}px, ${ctaTransform.y}px, 0)`,
                }}
                className="relative group transition-transform duration-200 ease-out"
              >
                <div className="pointer-events-none absolute -inset-1 rounded-xl bg-gradient-to-r from-[#9A7418] via-[#D4AF37] to-[#F3D078] opacity-40 blur-md group-hover:opacity-80 group-hover:blur-lg group-active:opacity-50 transition-all duration-300" />
                <button
                  onClick={onExploreClick}
                  className="relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-[#130B29] border border-[#D4AF37]/45 group-hover:border-[#F3D078]/85 active:scale-[0.97] transition-all duration-200"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 group-active:translate-x-2.5 transition-transform duration-200" />
                </button>
              </div>

              <a
                href="https://drive.google.com/file/d/1Tvcs6Wt0F725b_JtrnqNwcgRNjiTbCGm/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#E2E0F5] hover:text-[#A78BFA] transition-colors py-2"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: Profile Photo (Concentric Aurora + Gradient Rim-Light) */}
          <div className="lg:col-span-6 h-[320px] sm:h-[410px] lg:h-[470px] flex items-center justify-center">
            <ProfileOrbitHex mouseOffset={mouseOffset} src="/Prasad_Dayal.png" alt="Prasad Dayal" />
          </div>
        </div>
      </div>

      {/* Bottom Featured Projects Strip (matches Violet Orbit composition) */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full pt-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm">
          <span className="text-[#7E799E] font-medium pr-5 border-r border-white/10">
            Featured Projects
          </span>
          <div className="flex flex-wrap items-center gap-6">
            {featuredItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection('projects')}
                  className="group inline-flex items-center gap-2 text-[#D4D1EA] hover:text-white font-medium transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-[#D4AF37] group-hover:text-[#F3D078] transition-colors" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
