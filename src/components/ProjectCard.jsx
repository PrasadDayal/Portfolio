import React, { useState, useRef, useEffect } from 'react';
import { ExternalLink, ArrowRight, Sparkles, Star } from 'lucide-react';

export default function ProjectCard({ project, onOpenDetails, index = 0 }) {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const handleMouseMove = (e) => {
    if (isTouchDevice || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePos({ x, y });

    // Calculate subtle 3D perspective tilt
    const tiltX = ((y / rect.height) - 0.5) * -7;
    const tiltY = ((x / rect.width) - 0.5) * 7;
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseEnter = () => {
    if (!isTouchDevice) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
    setMousePos({ x: -1000, y: -1000 });
  };

  const isNexus = project.isNexus;
  const isFeatured = project.featured;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onOpenDetails && onOpenDetails(project)}
      style={{
        transform: !isTouchDevice && isHovered
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-8px)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        transition: isHovered
          ? 'transform 0.15s ease-out, box-shadow 0.3s ease'
          : 'transform 0.5s ease-out, box-shadow 0.4s ease',
      }}
      className={`group relative h-full flex flex-col rounded-3xl cursor-pointer select-none ${
        isNexus ? 'lg:scale-[1.01]' : ''
      }`}
    >
      {/* ================= 1. ANIMATED NEON BORDER ================= */}
      <div
        className={`absolute -inset-[1.5px] rounded-3xl transition-opacity duration-500 pointer-events-none -z-10 ${
          isNexus
            ? 'neon-border-nexus opacity-90 group-hover:opacity-100 shadow-[0_0_30px_-5px_rgba(139,92,246,0.6)]'
            : isFeatured
            ? 'neon-border-animated opacity-80 group-hover:opacity-100 shadow-[0_0_25px_-5px_rgba(139,92,246,0.45)]'
            : 'neon-border-animated opacity-40 group-hover:opacity-100 group-hover:shadow-[0_0_25px_-5px_rgba(34,211,238,0.4)]'
        }`}
      />

      {/* Distinctive Nexus Orbital Pulse */}
      {isNexus && (
        <div className="absolute -inset-2.5 rounded-[26px] border border-cyan-400/30 opacity-40 group-hover:opacity-80 blur-[2px] pointer-events-none -z-20 animate-pulse" />
      )}

      {/* ================= 2. CARD INNER BODY & GLASSMORPHISM ================= */}
      <div className="relative h-full flex flex-col justify-between rounded-3xl bg-[#080C1E]/90 backdrop-blur-2xl overflow-hidden border border-white/5">
        
        {/* Dynamic Cursor Spotlight Overlay */}
        {!isTouchDevice && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-20"
            style={{
              opacity: isHovered ? 1 : 0,
              background: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, rgba(139, 92, 246, 0.22), rgba(34, 211, 238, 0.12), transparent 70%)`,
            }}
          />
        )}

        {/* Ambient Top Inner Glow */}
        <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-purple-500/10 via-cyan-500/5 to-transparent pointer-events-none" />

        {/* ---------------- CARD TOP: IMAGE CONTAINER ---------------- */}
        <div>
          <div className="relative h-52 w-full overflow-hidden bg-space-darkest rounded-t-3xl">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-108 group-hover:brightness-110"
              loading="lazy"
            />

            {/* Gradient Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#080C1E] via-[#080C1E]/30 to-black/40" />

            {/* Top-Left Category & Featured Badges */}
            <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2 z-10">
              {/* Category Tag */}
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium border backdrop-blur-md shadow-sm ${
                  project.tagColor || 'bg-purple-500/15 text-purple-300 border-purple-500/30'
                }`}
              >
                {isNexus && <Sparkles className="w-3 h-3 text-cyan-300 animate-spin-slow" />}
                <span>{project.tag}</span>
              </span>

              {/* Featured Badge if applicable */}
              {isFeatured && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-gradient-to-r from-amber-500/20 to-purple-500/20 text-amber-300 border border-amber-500/30 backdrop-blur-md shadow-sm">
                  <Star className="w-2.5 h-2.5 fill-amber-300 text-amber-300" />
                  <span>{project.featuredLabel || 'Featured'}</span>
                </span>
              )}
            </div>

            {/* Top-Right External Link Circle */}
            <div className="absolute top-3.5 right-3.5 z-10">
              <div className="w-8 h-8 rounded-full bg-[#080C1E]/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-zinc-300 group-hover:text-cyan-300 group-hover:border-cyan-400/50 group-hover:scale-110 transition-all duration-300 shadow-md">
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:rotate-12" />
              </div>
            </div>
          </div>

          {/* ---------------- CARD BODY: CONTENT ---------------- */}
          <div className="p-6">
            {/* Title */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-cyan-300 group-hover:bg-clip-text transition-all duration-300">
                {project.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2 leading-relaxed mb-5">
              {project.description}
            </p>

            {/* Technology Badges */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-zinc-300 bg-white/5 border border-white/5 hover:border-purple-500/50 hover:bg-purple-500/10 hover:text-white transition-all duration-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ---------------- CARD BOTTOM: VIEW PROJECT LINK ---------------- */}
        <div className="px-6 pb-6 pt-2 border-t border-white/5 flex items-center justify-between mt-auto">
          <span className="text-xs font-semibold text-purple-400 group-hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5">
            <span>View Project</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300 text-purple-400 group-hover:text-cyan-300" />
          </span>

          <span className="text-[10px] font-mono text-zinc-500 group-hover:text-zinc-400 transition-colors">
            Interactive Details
          </span>
        </div>
      </div>
    </div>
  );
}
