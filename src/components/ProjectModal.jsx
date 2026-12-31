import React from 'react';
import { X, Github, CheckCircle2 } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#03040B]/85 backdrop-blur-xl transition-opacity duration-300"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0A1022] border border-[#8B2CFF]/40 shadow-[0_0_50px_-10px_rgba(139,44,255,0.5)] p-6 sm:p-8 z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#10152B] hover:bg-[#10152B]/80 border border-[#8B2CFF]/30 hover:border-[#00D9FF] flex items-center justify-center text-[#A7B0CA] hover:text-[#F5F7FF] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-2">
          <span className={`px-3 py-1 rounded-full text-xs font-mono font-medium border ${project.tagColor || 'bg-[#8B2CFF]/15 text-[#A855F7] border-[#8B2CFF]/30'}`}>
            {project.tag || 'Project'}
          </span>
          <span className="text-xs font-mono text-[#A7B0CA]">
            {project.metrics || 'Production Architecture'}
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F5F7FF] tracking-tight">
          {project.title}
        </h2>
        {project.tagline && (
          <p className="text-sm font-medium italic text-[#A855F7] mt-1">
            {project.tagline}
          </p>
        )}

        {/* Project Thumbnail Image */}
        {project.image && (
          <div className="mt-5 rounded-2xl overflow-hidden h-56 w-full border border-[#8B2CFF]/20 relative">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1022] via-transparent to-black/20" />
          </div>
        )}

        {/* Description */}
        <div className="mt-6">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#A855F7] mb-2 font-bold">
            Overview
          </h3>
          <p className="text-sm sm:text-base text-[#A7B0CA] leading-relaxed">
            {project.longDescription || project.description}
          </p>
        </div>

        {/* Key Features */}
        {project.features && (
          <div className="mt-6">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#A855F7] mb-3 font-bold">
              Key Capabilities
            </h3>
            <ul className="space-y-2.5">
              {project.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#A7B0CA]">
                  <CheckCircle2 className="w-4 h-4 text-[#00D9FF] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech Stack */}
        <div className="mt-6">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#A855F7] mb-3 font-bold">
            Technologies & Tools
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#10152B] border border-[#8B2CFF]/20 text-[#F5F7FF]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions Footer */}
        <div className="mt-8 pt-6 border-t border-[#8B2CFF]/15 flex flex-wrap items-center justify-between gap-4">
          <a
            href={project.githubUrl || "https://github.com/PrasadDayal"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#10152B] hover:bg-[#10152B]/80 border border-[#8B2CFF]/30 hover:border-[#00D9FF] text-[#F5F7FF] transition-colors"
          >
            <Github className="w-4 h-4 text-[#00D9FF]" />
            <span>View on GitHub</span>
          </a>

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F3D078] text-[#09090B] shadow-[0_0_20px_rgba(212,175,55,0.45)] hover:brightness-110 transition-all"
          >
            Close Overview
          </button>
        </div>
      </div>
    </div>
  );
}
