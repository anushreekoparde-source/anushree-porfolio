import React, { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { soundAmbiance } from '@/src/utils/soundAmbiance';

interface NavbarProps {
  onOpenResume: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Certifications', href: '#certifications', id: 'certifications' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    soundAmbiance.playChime(1.1);
    const elem = document.querySelector(href);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-t-4 border-yellow-400 ${
        isScrolled
          ? 'py-3 bg-white/95 backdrop-blur-md shadow-[0_6px_28px_-6px_rgba(234,179,8,0.18)] border-b border-yellow-200'
          : 'py-4 bg-[#FEFCE8]/90 backdrop-blur-sm border-b border-yellow-200/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="font-heading font-bold text-lg sm:text-xl text-slate-900 tracking-tight whitespace-nowrap shrink-0 flex items-center gap-2.5 hover:text-blue-700 transition-colors"
          >
            <span className="inline-block w-3 h-3 rounded-sm bg-yellow-400 ring-2 ring-blue-600 shrink-0" aria-hidden="true" />
            <span>Anushree Koparde</span>
          </a>

          {/* Zone 2: Clean Typography Nav Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
            {navLinks.map((link) => {
              const isActive =
                activeSection === link.id ||
                (link.id === 'about' && activeSection === 'candidate-profile') ||
                (link.id === 'certifications' && activeSection === 'achievements');
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`group relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-blue-700 font-bold'
                      : 'text-slate-700 hover:text-blue-700'
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-1 rounded-full transition-all duration-200 ${
                      isActive ? 'bg-yellow-400 opacity-100' : 'bg-yellow-400 opacity-0 group-hover:opacity-70'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA Button in Cheerful Golden Yellow */}
          <div className="hidden sm:flex items-center shrink-0">
            <button
              onClick={() => {
                soundAmbiance.playMagicSparkle();
                onOpenResume();
              }}
              className="flex items-center gap-2 px-5 py-2 rounded-lg bg-yellow-400 hover:bg-yellow-300 text-slate-900 text-sm font-bold border border-yellow-500/40 shadow-sm shadow-yellow-400/25 transition-colors active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <FileText className="w-4 h-4 text-blue-700" />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2 rounded-lg bg-yellow-100 border border-yellow-300 text-slate-900 hover:bg-yellow-200 transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-white border-b border-yellow-200 px-4 pt-3 pb-5 shadow-xl">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive =
                activeSection === link.id ||
                (link.id === 'about' && activeSection === 'candidate-profile') ||
                (link.id === 'certifications' && activeSection === 'achievements');
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-yellow-100 text-slate-900 font-bold'
                      : 'text-slate-700 hover:text-blue-700 hover:bg-yellow-50'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-yellow-100">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold text-sm shadow-sm cursor-pointer"
              >
                <FileText className="w-4 h-4 text-blue-700" />
                <span>View Sample Resume</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
