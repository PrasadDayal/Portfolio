import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLight, setIsLight] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('portfolio-theme') === 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isLight) {
      root.classList.add('theme-light');
      root.style.colorScheme = 'light';
      localStorage.setItem('portfolio-theme', 'light');
    } else {
      root.classList.remove('theme-light');
      root.style.colorScheme = 'dark';
      localStorage.setItem('portfolio-theme', 'dark');
    }
  }, [isLight]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 250;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-4 bg-[#060411]/85 backdrop-blur-xl border-b border-white/[0.06]'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Left: Minimal Monogram */}
        <button
          onClick={() => scrollTo('hero')}
          className="group focus:outline-none"
          aria-label="Back to top"
        >
          <span
            className="text-xl sm:text-2xl font-bold tracking-tight bg-gradient-to-r from-[#F3D078] to-[#D4AF37] bg-clip-text text-transparent group-hover:opacity-85 transition-opacity"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Prasad Dayal
          </span>
        </button>

        {/* Right: Clean Minimal Navigation (Desktop) */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[#F5F3FF]'
                    : 'text-[#8C87AC] hover:text-[#E2E0F5]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D078]" />
                )}
              </button>
            );
          })}

          {/* Dark / Light Theme Toggle */}
          <button
            type="button"
            onClick={() => setIsLight((prev) => !prev)}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            className="p-2 rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 transition-colors"
            title={isLight ? 'Dark Mode' : 'Light Mode'}
          >
            {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </nav>

        {/* Mobile Controls (Theme Toggle + Hamburger) */}
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsLight((prev) => !prev)}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            className="p-2 rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]"
          >
            {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-white/[0.04] border border-white/10 text-[#B4B0D0] hover:text-white focus:outline-none"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 mx-6 p-4 rounded-2xl bg-[#0A071A]/95 backdrop-blur-2xl border border-violet-500/20 shadow-2xl flex flex-col gap-1.5">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white bg-violet-600/25 border border-violet-500/40'
                    : 'text-[#A7A3C4] hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
