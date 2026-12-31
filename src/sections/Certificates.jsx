import React, { useState } from 'react';
import { certificatesData } from '../data/experience';
import { Award, ShieldCheck, Sparkles, ExternalLink } from 'lucide-react';
import SectionReveal from '../components/SectionReveal';

const categories = ['All', 'Publications', 'Experience'];

export default function Certificates() {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All'
    ? certificatesData
    : certificatesData.filter(c => c.category === filter);

  return (
    <section id="certificates" className="relative py-28 bg-[#050817] overflow-hidden border-t border-[#8B2CFF]/15">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#8B2CFF]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-[#00D9FF]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Heading */}
        <SectionReveal variant="curtain" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A1022]/90 border border-[#8B2CFF]/35 text-xs font-mono text-[#A855F7] mb-3 shadow-sm shadow-[#8B2CFF]/15">
            <Award className="w-3.5 h-3.5 text-[#00D9FF] animate-pulse" />
            <span className="tracking-wider uppercase">CREDENTIALS & HONORS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F7FF] tracking-tight">
            Certificates &{' '}
            <span className="bg-gradient-to-r from-[#FAFAF9] via-[#D4AF37] to-[#F3D078] bg-clip-text text-transparent">
              Publications
            </span>
          </h2>
          <p className="mt-4 text-[#A7B0CA] text-sm sm:text-base leading-relaxed">
            Published research papers and credentials verifying backend mastery, modern frontend frameworks, cloud concepts, and AI development.
          </p>
        </SectionReveal>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setFilter(cat)}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${filter === cat
                  ? 'bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F3D078] text-[#09090B] font-semibold shadow-[0_0_20px_rgba(212,175,55,0.45)] border border-[#F3D078]/60 scale-105'
                  : 'bg-[#0A1022]/85 text-[#A7B0CA] hover:text-[#F5F7FF] hover:bg-[#10152B] border border-[#8B2CFF]/20 hover:border-[#00D9FF]/40'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certificate Cards Grid with Animated Neon Border Effect */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filtered.map((cert, idx) => (
            <SectionReveal
              key={cert.title + idx}
              variant="card-fan"
              delay={idx * 0.08}
              className="group relative rounded-3xl p-[1.5px] bg-gradient-to-b from-[#D4AF37]/35 via-[#9A7418]/20 to-[#F3D078]/30 hover:from-[#D4AF37] hover:to-[#F3D078] transition-all duration-500 hover:-translate-y-1.5 shadow-xl shadow-[#03040B]/80 hover:shadow-[0_0_35px_-5px_rgba(212,175,55,0.35)]"
            >
              <div className="h-full flex flex-col justify-between rounded-3xl bg-[#0A1022]/90 backdrop-blur-2xl p-7 border border-white/5">
                <div>
                  {/* Top Bar with Badge & Shield */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-[#8B2CFF]/15 text-[#A855F7] border border-[#8B2CFF]/30">
                      {cert.badge}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-[#00D9FF]" />
                  </div>

                  <h3 className="text-lg font-bold text-[#F5F7FF] group-hover:text-[#00D9FF] transition-colors leading-snug">
                    {cert.title}
                  </h3>

                  <p className="text-xs text-[#A7B0CA] font-mono mt-1.5 mb-3.5">
                    {cert.issuer} • <span className="text-[#A7B0CA]/70">{cert.date}</span>
                  </p>

                  <p className="text-xs text-[#A7B0CA] leading-relaxed mb-5">
                    {cert.description}
                  </p>
                </div>

                {/* Bottom Verification Footer */}
                <div className="pt-4 border-t border-[#8B2CFF]/15 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-[#00D9FF] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00D9FF] shadow-[0_0_8px_#00D9FF] animate-pulse" />
                    {cert.category === 'Publications' ? 'Published Paper' : 'Verified Credential'}
                  </span>
                  <div className="flex items-center gap-3">
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-[#A855F7] hover:text-[#00D9FF] transition-colors"
                      >
                        <span>View Paper</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {cert.certificateUrl && (
                      <a
                        href={cert.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-[#D4AF37] hover:opacity-80 transition-opacity"
                      >
                        <span>Certificate</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {!cert.link && !cert.certificateUrl && (
                      <div className="text-[#A7B0CA]/60 group-hover:text-[#A855F7] transition-colors">
                        <Sparkles className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
