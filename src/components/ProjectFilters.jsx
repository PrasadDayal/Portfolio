import React from 'react';
import { Sparkles } from 'lucide-react';

export default function ProjectFilters({
  categories,
  activeCategory,
  onSelectCategory,
  counts = {}
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 mb-14">
      {categories.map((category) => {
        const isActive = activeCategory === category;
        const count = counts[category];

        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`relative px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 flex items-center gap-2 group focus:outline-none ${
              isActive
                ? 'text-[#09090B] bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F3D078] shadow-[0_0_22px_rgba(212,175,55,0.4)] border border-[#F3D078]/50 scale-105'
                : 'text-zinc-400 hover:text-white bg-[#0A0E24]/80 hover:bg-[#12183B] border border-white/10 hover:border-[#D4AF37]/40'
            }`}
          >
            {/* Active ambient glow underneath */}
            {isActive && (
              <span className="absolute -inset-1 rounded-full bg-[#D4AF37]/25 blur-md -z-10 animate-pulse" />
            )}

            {/* Sparkle icon for All and AI / ML */}
            {category === 'AI / ML' && (
              <Sparkles className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-300' : 'text-purple-400'}`} />
            )}

            <span>{category}</span>

            {/* Project count pill */}
            {typeof count === 'number' && (
              <span
                className={`text-[10px] font-mono px-2 py-0.5 rounded-full transition-colors ${
                  isActive
                    ? 'bg-black/20 text-[#09090B] border border-black/15'
                    : 'bg-white/5 text-zinc-400 group-hover:text-zinc-200'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
