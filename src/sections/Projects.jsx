import React, { useState, useMemo } from 'react';
import { Sparkles, ChevronDown } from 'lucide-react';
import { projectsData, projectFilterCategories } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import ProjectFilters from '../components/ProjectFilters';
import ProjectModal from '../components/ProjectModal';
import SectionReveal from '../components/SectionReveal';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  // Filter projects by category
  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projectsData;
    return projectsData.filter((p) => p.categories && p.categories.includes(activeCategory));
  }, [activeCategory]);

  // Compute count for each category
  const categoryCounts = useMemo(() => {
    const counts = { All: projectsData.length };
    projectFilterCategories.forEach((cat) => {
      if (cat !== 'All') {
        counts[cat] = projectsData.filter((p) => p.categories && p.categories.includes(cat)).length;
      }
    });
    return counts;
  }, []);

  return (
    <section id="projects" className="relative py-28 bg-[#050817] overflow-hidden border-t border-[#8B2CFF]/15">
      {/* Background radial glow (matches Skills section) */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#8B2CFF]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-[#00D9FF]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ================= 1. SECTION HEADER ================= */}
        <SectionReveal variant="curtain" className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-purple-500/40 text-xs font-mono text-purple-300 mb-4 shadow-sm backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span className="tracking-wider uppercase">My Projects</span>
          </div>

          <div className="flex items-center justify-center gap-3 sm:gap-6 my-2">
            <div className="hidden sm:block h-[1.5px] w-14 md:w-28 bg-gradient-to-r from-transparent via-purple-500 to-cyan-400 neon-line-pulse rounded-full" />

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Featured{' '}
              <span className="bg-gradient-to-r from-white via-purple-300 to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">
                Projects
              </span>
            </h2>

            <div className="hidden sm:block h-[1.5px] w-14 md:w-28 bg-gradient-to-l from-transparent via-purple-500 to-cyan-400 neon-line-pulse rounded-full" />
          </div>

          <p className="mt-4 text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Explore some of my recent work. Each project represents a step towards building innovative and scalable solutions.
          </p>
        </SectionReveal>

        {/* ================= 2. CATEGORY FILTER NAVIGATION ================= */}
        <SectionReveal variant="glow-rise" delay={0.08}>
          <ProjectFilters
            categories={projectFilterCategories}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            counts={categoryCounts}
          />
        </SectionReveal>

        {/* ================= 3. THREE-COLUMN PROJECT CARDS GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {filteredProjects.map((project, index) => (
            <div key={project.id} className="h-full flex">
              <ProjectCard
                project={project}
                index={index}
                onOpenDetails={(p) => setSelectedProject(p)}
              />
            </div>
          ))}
        </div>

        {/* ================= 4. BOTTOM INTERACTION ================= */}
        <div className="mt-20 flex flex-col items-center justify-center text-center">
          <div className="w-full flex items-center justify-center gap-4 max-w-lg mb-4">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-purple-500/40 to-cyan-500/60" />
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#0A0E24] border border-purple-500/40 text-purple-300 shadow-glow-purple">
              <ChevronDown className="w-4 h-4 animate-bounce text-cyan-300" />
            </div>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-purple-500/40 to-cyan-500/60" />
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-zinc-300 font-medium">Scroll to explore more</span>
          </div>
        </div>
      </div>

      {/* Interactive Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
