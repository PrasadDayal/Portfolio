import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Certificates from './sections/Certificates';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import Loader from './components/Loader';
import ScrollProgressBar from './components/ScrollProgressBar';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleExploreClick = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#03040B] text-white selection:bg-purple-500 selection:text-white">
      {/* Cinematic Custom Preloader */}
      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}

      {/* Main Website Content */}
      <ScrollProgressBar />
      <Navbar />
      <main>
        <Hero onExploreClick={handleExploreClick} />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
