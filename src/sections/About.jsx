import React from 'react';
import { Terminal, Lightbulb, Compass, Cpu, Layers } from 'lucide-react';
import SectionReveal from '../components/SectionReveal';

const highlights = [
  {
    icon: Terminal,
    title: "Engineering Mindset",
    description: "Designing resilient backend architectures with clean domain-driven logic, efficient data flow, and scalable REST interfaces."
  },
  {
    icon: Cpu,
    title: "AI & Innovation Explorer",
    description: "Actively pioneering Retrieval-Augmented Generation (RAG) and LLM-driven workflows using Spring AI, vector stores, and modern prompt engineering."
  },
  {
    icon: Layers,
    title: "Full-Stack Synergy",
    description: "Bridging solid Java/Spring backend foundations with interactive, ultra-responsive React interfaces and modern 3D web experiences."
  },
  {
    icon: Compass,
    title: "Continuous Evolution",
    description: "From diploma roots to high-level engineering challenges, constantly mastering new technologies, paradigms, and performance optimizations."
  }
];

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-[#070A16] overflow-hidden border-t border-[#8B2CFF]/15">
      {/* Background atmospheric cosmic lighting */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-[#8B2CFF]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-[#2563FF]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Heading */}
        <SectionReveal variant="curtain" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A1022]/90 border border-[#8B2CFF]/35 text-xs font-mono text-[#A855F7] mb-3 shadow-sm shadow-[#8B2CFF]/10">
            <Lightbulb className="w-3.5 h-3.5 text-[#00D9FF] animate-pulse" />
            <span className="tracking-wider uppercase">DISCOVER MY JOURNEY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F7FF] tracking-tight">
            About{' '}
            <span className="bg-gradient-to-r from-[#FAFAF9] via-[#D4AF37] to-[#F3D078] bg-clip-text text-transparent">
              Prasad Dayal
            </span>
          </h2>
          <p className="mt-4 text-[#A7B0CA] text-sm sm:text-base leading-relaxed">
            Passionate Software Developer with a relentless curiosity for emerging tech, building performant enterprise systems, and delivering user-centric digital products.
          </p>
        </SectionReveal>

        {/* Narrative & Philosophy Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">

          {/* Main Story Panel */}
          <SectionReveal variant="split-left" className="lg:col-span-7 rounded-3xl bg-[#0A1022]/85 border border-[#8B2CFF]/25 p-8 sm:p-10 backdrop-blur-2xl shadow-xl shadow-[#03040B]/90 flex flex-col justify-center">
            <div>
              {/* <h3 className="text-xl sm:text-2xl font-bold text-[#F5F7FF] mb-4 flex items-center gap-2.5">
                <span>Transforming Knowledge into Meaningful Software Solutions</span>
              </h3> */}

              <div className="space-y-4 text-sm sm:text-base text-[#A7B0CA] leading-relaxed font-normal">
                <p>
                  I am a Computer Engineering graduate with a strong foundation in software development, problem-solving, and computer science fundamentals. My academic journey, from a Diploma to a Bachelor&apos;s degree in Computer Engineering, has shaped my analytical thinking, technical expertise, and practical approach to engineering.
                </p>
                <p>
                  Through my internships at <span className="text-[#A855F7] font-semibold">Netleap</span> and <span className="text-[#00D9FF] font-semibold">NITS Nashik</span>, I gained hands-on experience in software development, application design, and database management. These experiences strengthened my understanding of the software development lifecycle and the importance of writing clean, maintainable, and efficient code.
                </p>
                <p>
                  My technical interests span <span className="text-[#00D9FF] font-semibold">Full-Stack Development, Backend Engineering, Generative AI, and Intelligent Software Systems</span>. I am particularly interested in developing scalable applications, integrating AI-driven capabilities, exploring semantic search, and creating intuitive digital experiences.
                </p>
                <p>
                  As an aspiring Software Engineer, I am committed to continuous learning, engineering best practices, and building reliable, impactful solutions that address real-world challenges. I look forward to contributing to innovative teams while growing both technically and professionally.
                </p>
              </div>
            </div>
          </SectionReveal>

          {/* Right Highlights Cards */}
          <SectionReveal variant="split-right" delay={0.12} className="lg:col-span-5 grid grid-cols-1 gap-4">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#0A1022]/80 border border-[#8B2CFF]/20 hover:border-[#00D9FF]/40 hover:bg-[#10152B]/90 transition-all duration-300 group shadow-lg shadow-[#03040B]/50"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-[#8B2CFF]/15 border border-[#8B2CFF]/30 text-[#A855F7] group-hover:scale-110 group-hover:bg-[#8B2CFF]/25 group-hover:text-[#00D9FF] group-hover:border-[#00D9FF]/40 transition-all shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#F5F7FF] group-hover:text-[#00D9FF] transition-colors">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs text-[#A7B0CA] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
