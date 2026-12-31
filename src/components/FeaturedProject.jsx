import React from 'react';
import { ArrowRight, Sparkles, Cpu, Layers, Terminal, Database } from 'lucide-react';
import NexusHologram3D from './NexusHologram3D';

export default function FeaturedProject({ project, onOpenDetails }) {
  return (
    <div className="relative group rounded-3xl p-[1px] bg-gradient-to-b from-purple-500/50 via-indigo-500/20 to-purple-600/40 shadow-card-glow hover:shadow-portal-glow transition-all duration-500">
      {/* Outer ambient glow halo */}
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-purple-600/30 to-cyan-500/30 blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Card Inner Glass Panel */}
      <div className="relative h-full flex flex-col rounded-3xl bg-[#090D22]/90 backdrop-blur-2xl p-6 sm:p-8 overflow-hidden border border-purple-500/30">
        
        {/* Top 3D Interactive Hologram Canvas */}
        <div className="relative -mt-2 -mx-4 rounded-2xl overflow-hidden bg-gradient-to-b from-purple-950/20 to-transparent">
          <NexusHologram3D />
          
          {/* Subtle Corner Hologram Badge */}
          <div className="absolute top-2 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-[11px] font-mono text-purple-300 backdrop-blur-md">
            <Sparkles className="w-3 h-3 text-cyan-300" />
            <span>AI Knowledge Core</span>
          </div>
        </div>

        {/* Content Section */}
        <div className="mt-4 flex flex-col flex-1 justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {project.title}
              </h3>
            </div>
            
            <p className="text-sm font-medium italic text-purple-300/90 tracking-wide mb-3">
              {project.tagline}
            </p>

            <p className="text-sm text-zinc-300 leading-relaxed mb-6">
              {project.description}
            </p>

            {/* Feature Highlights */}
            {project.features && (
              <ul className="mb-6 space-y-2">
                {project.features.slice(0, 3).map((feat, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-glow-cyan" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Technology Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                <Layers className="w-3 h-3 text-emerald-400" />
                Spring Boot
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-300 border border-green-500/20">
                <Cpu className="w-3 h-3 text-green-400" />
                Spring AI
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-300 border border-blue-500/20">
                <Terminal className="w-3 h-3 text-blue-400" />
                Python
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                <Database className="w-3 h-3 text-cyan-400" />
                PostgreSQL
              </span>
            </div>
          </div>

          {/* Action Button: Explore Details */}
          <button
            onClick={() => onOpenDetails && onOpenDetails(project)}
            className="group/btn relative inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 shadow-glow-purple hover:shadow-portal-glow transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Explore Details</span>
            <ArrowRight className="w-4 h-4 text-white group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
