import React from 'react';
import { ArrowUp, Github, Linkedin, Sparkles } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#03040B] border-t border-[#8B2CFF]/15 py-14 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-[#8B2CFF]/10 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Upper row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#8B2CFF]/15">
          {/* Brand */}
          <div className="flex items-center gap-3.5">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#9A7418] to-[#D4AF37] p-[1.5px] shadow-[0_0_20px_rgba(212,175,55,0.4)]">
              <div className="w-full h-full bg-[var(--bg-card)] rounded-[9.5px] flex items-center justify-center">
                <span className="font-extrabold text-xs tracking-tighter bg-gradient-to-r from-[#FAFAF9] via-[#D4AF37] to-[#F3D078] bg-clip-text text-transparent">
                  P.D
                </span>
              </div>
            </div>
            <div>
              <p className="text-sm font-bold text-[#F5F7FF]">Prasad Dayal</p>
              <p className="text-[11px] text-[#A7B0CA]">Software Developer & Tech Explorer</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/PrasadDayal"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-[var(--bg-card)] hover:bg-[var(--bg-elevated)] border border-[var(--theme-border)] text-[var(--color-text)] transition-all shadow-md"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4 text-[var(--color-muted)] hover:text-[var(--color-text)]" />
            </a>
            <a
              href="https://linkedin.com/in/prasaddayal"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-[var(--bg-card)] hover:bg-[var(--bg-elevated)] border border-[var(--theme-border)] text-[var(--color-text)] transition-all shadow-md"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4 text-[var(--color-muted)] hover:text-[var(--color-text)]" />
            </a>
          </div>
        </div>

        {/* Lower row */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A7B0CA]">
          <p>
            © {new Date().getFullYear()} Prasad Dayal.
          </p>
          {/* <div className="flex items-center gap-2">
            <span>Prasad Dayal Portfolio</span>
            <span>•</span>
            <span className="text-[#D4AF37] font-semibold">Champagne Gold Edition</span>
          </div> */}
        </div>
      </div>

      {/* Floating Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F3D078] border border-[#F3D078]/60 text-[#09090B] flex items-center justify-center shadow-[0_0_25px_rgba(212,175,55,0.45)] hover:scale-110 active:scale-95 transition-all duration-300 group"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform text-[#F5F7FF]" />
      </button>
    </footer>
  );
}
