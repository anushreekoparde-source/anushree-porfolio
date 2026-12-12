import React, { useState } from 'react';
import { Github, Linkedin, ArrowUp, Volume2, VolumeX } from 'lucide-react';
import { PORTFOLIO_INFO } from '@/src/data/portfolioData';
import { soundAmbiance } from '@/src/utils/soundAmbiance';

export const Footer: React.FC = () => {
  const [isMuted, setIsMuted] = useState(true);

  const scrollToTop = () => {
    soundAmbiance.playChime(1.3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAudioToggle = () => {
    const newMuted = soundAmbiance.toggleMute();
    setIsMuted(newMuted);
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-t-4 border-yellow-400 bg-[#1E3A8A] text-white relative">
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center text-center space-y-6">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <span className="inline-block w-3.5 h-3.5 rounded-sm bg-yellow-400 ring-2 ring-white/90" aria-hidden="true" />
          <span className="font-heading font-bold text-lg text-white">
            Anushree Koparde
          </span>
        </div>

        {/* Tagline */}
        <p className="font-heading font-medium text-sm sm:text-base text-yellow-200 max-w-lg">
          {PORTFOLIO_INFO.heroTagline}
        </p>

        {/* Navigation Links */}
        <nav className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-xs sm:text-sm font-medium text-blue-100">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                soundAmbiance.playChime(1.0);
                const el = document.querySelector(link.href);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-yellow-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Social & Utility Actions */}
        <div className="flex items-center gap-3 pt-2">
          <a
            href={PORTFOLIO_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-900 transition-colors shadow-xs"
            title="GitHub"
          >
            <Github className="w-4 h-4 text-blue-900" />
          </a>
          <a
            href={PORTFOLIO_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-900 transition-colors shadow-xs"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4 text-blue-900" />
          </a>
          <button
            onClick={handleAudioToggle}
            className="p-2.5 rounded-xl bg-blue-800/80 hover:bg-yellow-400 border border-yellow-400/50 text-yellow-300 hover:text-slate-900 transition-colors cursor-pointer"
            title={isMuted ? 'Turn on ambient sound' : 'Mute sound'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-900 transition-colors cursor-pointer shadow-xs"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4 text-blue-900" />
          </button>
        </div>

        {/* Copyright */}
        <div className="pt-4 border-t border-blue-700 w-full text-center text-xs text-blue-100">
          <p>&copy; {new Date().getFullYear()} Anushree Koparde. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
