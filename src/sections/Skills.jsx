import React, { useState } from 'react';
import { skillCategories } from '../data/skills';
import { Cpu, Layers, Database, Code, Wrench, Sparkles } from 'lucide-react';
import SkillLogo from '../components/SkillLogo';
import SectionReveal from '../components/SectionReveal';

const categoryIcons = {
  "Backend Architecture": Layers,
  "Frontend & UI/UX": Code,
  "Database Systems": Database,
  "AI & Emerging Tech": Cpu,
  "Programming Languages": Code,
  "Development Tools & DevOps": Wrench,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  const currentCategory = skillCategories[activeCategory];
  const IconComponent = categoryIcons[currentCategory.name] || Sparkles;

  return (
    <section id="skills" className="relative py-28 bg-[#050817] overflow-hidden border-t border-[#8B2CFF]/15">
      {/* Background radial cosmic glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#8B2CFF]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-[#00D9FF]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionReveal variant="curtain" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A1022]/90 border border-[#8B2CFF]/35 text-xs font-mono text-[#A855F7] mb-3 shadow-sm shadow-[#8B2CFF]/15">
            <Cpu className="w-3.5 h-3.5 text-[#00D9FF] animate-pulse" />
            <span className="tracking-wider uppercase">TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F7FF] tracking-tight">
            Skills &{' '}
            <span className="bg-gradient-to-r from-[#FAFAF9] via-[#D4AF37] to-[#F3D078] bg-clip-text text-transparent">
              Proficiencies
            </span>
          </h2>
          <p className="mt-4 text-[#A7B0CA] text-sm sm:text-base leading-relaxed">
            Enterprise backend architecture, modern web technologies, AI integrations, and developer tooling.
          </p>
        </SectionReveal>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14">
          {skillCategories.map((cat, idx) => {
            const isActive = activeCategory === idx;
            const CatIcon = categoryIcons[cat.name] || Sparkles;
            return (
              <button
                key={idx}
                onClick={() => setActiveCategory(idx)}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F3D078] text-[#09090B] font-semibold shadow-[0_0_22px_rgba(212,175,55,0.45)] border border-[#F3D078]/60 scale-105'
                    : 'bg-[#0A1022]/85 text-[#A7B0CA] hover:text-[#F5F7FF] hover:bg-[#10152B] border border-[#8B2CFF]/20 hover:border-[#00D9FF]/40'
                }`}
              >
                <CatIcon className={`w-3.5 h-3.5 ${isActive ? 'text-[#00D9FF]' : 'text-[#A855F7]'}`} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Display Panel */}
        <SectionReveal variant="flip-up" delay={0.08} className="rounded-3xl bg-[#0A1022]/85 border border-[#8B2CFF]/25 p-6 sm:p-10 backdrop-blur-2xl shadow-2xl shadow-[#03040B]/90 max-w-4xl mx-auto">
          
          {/* Header of Active Category */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#8B2CFF]/15 mb-8">
            <div className="flex items-center gap-3.5">
              <div className="p-3 rounded-2xl bg-[#8B2CFF]/20 border border-[#8B2CFF]/40 text-[#00D9FF] shadow-[0_0_18px_rgba(139,44,255,0.4)]">
                <IconComponent className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#F5F7FF]">
                  {currentCategory.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#A7B0CA] mt-0.5">
                  {currentCategory.description}
                </p>
              </div>
            </div>

            <span className="self-start sm:self-auto px-3.5 py-1 rounded-full text-xs font-mono text-[#00D9FF] bg-[#00D9FF]/10 border border-[#00D9FF]/25">
              {currentCategory.skills.length} Core Competencies
            </span>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentCategory.skills.map((skill, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl bg-[#10152B]/70 border border-[#8B2CFF]/20 hover:border-[#00D9FF]/45 hover:bg-[#10152B] transition-all duration-200 group shadow-md flex items-center gap-3.5"
              >
                <SkillLogo name={skill.name} color={skill.color} />
                <span className="text-sm font-semibold text-[#F5F7FF]">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </SectionReveal>

        {/* Global Tech Cloud Badges at bottom */}
        <SectionReveal variant="glow-rise" delay={0.12} className="mt-14 max-w-4xl mx-auto text-center">
          <p className="text-xs font-mono tracking-widest uppercase text-[#A7B0CA]/70 mb-4">
            FREQUENTLY DEPLOYED STACK
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              'Java 17/21', 'Spring Boot 3', 'Spring AI', 'Spring Security',
              'React 18', 'Tailwind CSS', 'PostgreSQL', 'MySQL',
              'pgvector', 'Docker', 'Git / GitHub', 'REST APIs',
              'Microservices', 'Maven', 'Gemini AI API', 'Python'
            ].map((tech, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-full text-xs font-mono text-[#A7B0CA] bg-[#0A1022]/85 border border-[#8B2CFF]/25 hover:border-[#00D9FF] hover:text-[#F5F7FF] hover:bg-[#8B2CFF]/15 transition-all duration-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
