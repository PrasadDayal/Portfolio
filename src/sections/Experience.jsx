import React from 'react';
import { experienceData, educationData } from '../data/experience';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle, Sparkles } from 'lucide-react';
import SectionReveal from '../components/SectionReveal';

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 bg-[#070A16] overflow-hidden border-t border-[#8B2CFF]/15">
      {/* Background cosmic lighting */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#8B2CFF]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#2563FF]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionReveal variant="curtain" className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A1022]/90 border border-[#8B2CFF]/35 text-xs font-mono text-[#A855F7] mb-3 shadow-sm shadow-[#8B2CFF]/15">
            <Briefcase className="w-3.5 h-3.5 text-[#00D9FF] animate-pulse" />
            <span className="tracking-wider uppercase">CAREER PATH & ACADEMICS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F7FF] tracking-tight">
            Experience &{' '}
            <span className="bg-gradient-to-r from-[#FAFAF9] via-[#D4AF37] to-[#F3D078] bg-clip-text text-transparent">
              Education
            </span>
          </h2>
          <p className="mt-4 text-[#A7B0CA] text-sm sm:text-base leading-relaxed">
            Verified internship experience and direct diploma-to-degree engineering trajectory.
          </p>
        </SectionReveal>

        {/* Dual Column Layout with Futuristic Glowing Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14">
          
          {/* ================= LEFT: WORK EXPERIENCE TIMELINE ================= */}
          <SectionReveal variant="timeline">
            <div className="flex items-center gap-3 mb-10">
              <div className="p-3 rounded-2xl bg-[#8B2CFF]/20 border border-[#8B2CFF]/40 text-[#A855F7] shadow-[0_0_20px_rgba(139,44,255,0.4)]">
                <Briefcase className="w-5 h-5 text-[#00D9FF]" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#F5F7FF]">
                  Internship Experience
                </h3>
                <p className="text-xs text-[#A7B0CA] font-mono mt-0.5">Hands-on Production Workflows</p>
              </div>
            </div>

            {/* Timeline Wrapper with Glowing Vertical Line */}
            <div className="relative pl-7 sm:pl-9 border-l-2 border-gradient-track">
              {/* Vertical connecting gradient line */}
              <div className="absolute top-0 bottom-0 left-[-2px] w-[2px] bg-gradient-to-b from-[#9A7418] via-[#D4AF37] to-[#F3D078] shadow-[0_0_12px_rgba(212,175,55,0.6)]" />

              <div className="space-y-10">
                {experienceData.map((exp, idx) => (
                  <div key={idx} className="relative group">
                    
                    {/* Glowing Purple/Cyan Timeline Node */}
                    <div className="absolute -left-[37px] sm:-left-[45px] top-6 flex items-center justify-center">
                      <span className="relative flex h-5 w-5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75" />
                        <span className="relative inline-flex rounded-full h-5 w-5 bg-[var(--bg-primary)] border-2 border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.6)] items-center justify-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#9A7418]" />
                        </span>
                      </span>
                    </div>

                    {/* Timeline Card */}
                    <div className="rounded-3xl bg-[#0A1022]/85 border border-[#8B2CFF]/25 p-6 sm:p-8 backdrop-blur-2xl hover:border-[#00D9FF]/45 hover:shadow-[0_0_35px_-5px_rgba(139,44,255,0.35)] transition-all duration-300 shadow-xl shadow-[#03040B]/90">
                      
                      {/* Top Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#8B2CFF]/15 text-[#A855F7] border border-[#8B2CFF]/30">
                          {exp.badge}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs font-mono text-[#A7B0CA]">
                          <Calendar className="w-3.5 h-3.5 text-[#00D9FF]" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      <h4 className="text-xl font-bold text-[#F5F7FF] group-hover:text-[#00D9FF] transition-colors">
                        {exp.role}
                      </h4>
                      
                      <div className="flex items-center gap-2 text-sm text-[#A855F7] font-medium mt-1 mb-4">
                        <span>{exp.company}</span>
                        <span className="text-zinc-600">•</span>
                        <span className="flex items-center gap-1 text-xs text-[#A7B0CA]">
                          <MapPin className="w-3 h-3 text-[#00D9FF]" />
                          {exp.location}
                        </span>
                      </div>

                      <p className="text-sm text-[#A7B0CA] leading-relaxed mb-5">
                        {exp.description}
                      </p>

                      {/* Highlights Bullet List */}
                      <ul className="space-y-2.5 mb-6">
                        {exp.highlights.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#A7B0CA]">
                            <CheckCircle className="w-4 h-4 text-[#00D9FF] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech stack tags */}
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#8B2CFF]/15">
                        {exp.technologies.map((tech, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-[#F5F7FF] bg-[#10152B] border border-[#8B2CFF]/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* ================= RIGHT: EDUCATION TIMELINE ================= */}
          <SectionReveal variant="timeline" delay={0.14}>
            <div className="flex items-center gap-3 mb-10">
              <div className="p-3 rounded-2xl bg-[#2563FF]/20 border border-[#2563FF]/40 text-[#00D9FF] shadow-[0_0_20px_rgba(37,99,255,0.4)]">
                <GraduationCap className="w-5 h-5 text-[#00D9FF]" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#F5F7FF]">
                  Education Pathway
                </h3>
                <p className="text-xs text-[#A7B0CA] font-mono mt-0.5">Diploma-to-Degree Engineering</p>
              </div>
            </div>

            {/* Timeline Wrapper with Glowing Vertical Line */}
            <div className="relative pl-7 sm:pl-9 border-l-2 border-gradient-track">
              {/* Vertical connecting gradient line */}
              <div className="absolute top-0 bottom-0 left-[-2px] w-[2px] bg-gradient-to-b from-[#9A7418] via-[#D4AF37] to-[#F3D078] shadow-[0_0_12px_rgba(212,175,55,0.6)]" />

              <div className="space-y-10">
                {educationData.map((edu, idx) => (
                  <div key={idx} className="relative group">
                    
                    {/* Glowing Cyan/Purple Timeline Node */}
                    <div className="absolute -left-[37px] sm:-left-[45px] top-6 flex items-center justify-center">
                      <span className="relative flex h-5 w-5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75" />
                        <span className="relative inline-flex rounded-full h-5 w-5 bg-[var(--bg-primary)] border-2 border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.6)] items-center justify-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#9A7418]" />
                        </span>
                      </span>
                    </div>

                    {/* Timeline Card */}
                    <div className="rounded-3xl bg-[#0A1022]/85 border border-[#8B2CFF]/25 p-6 sm:p-8 backdrop-blur-2xl hover:border-[#00D9FF]/45 hover:shadow-[0_0_35px_-5px_rgba(0,217,255,0.35)] transition-all duration-300 shadow-xl shadow-[#03040B]/90">
                      
                      {/* Top Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#00D9FF]/15 text-[#00D9FF] border border-[#00D9FF]/30">
                          {edu.status}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs font-mono text-[#A7B0CA]">
                          <Calendar className="w-3.5 h-3.5 text-[#00D9FF]" />
                          <span>{edu.period}</span>
                        </div>
                      </div>

                      <h4 className="text-xl font-bold text-[#F5F7FF] group-hover:text-[#00D9FF] transition-colors">
                        {edu.degree}
                      </h4>
                      
                      <p className="text-sm text-[#A855F7] font-medium mt-1 mb-4">
                        {edu.institution}
                      </p>

                      <p className="text-sm text-[#A7B0CA] leading-relaxed mb-6">
                        {edu.description}
                      </p>

                      {/* Core Focus Modules */}
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-[#A7B0CA]/70 mb-2.5">
                          Key Academic Modules:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {edu.focus.map((item, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 rounded-lg text-xs font-medium text-[#F5F7FF] bg-[#10152B] border border-[#00D9FF]/25"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

        </div>
      </div>
    </section>
  );
}
