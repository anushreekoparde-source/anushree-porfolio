import React, { useState } from 'react';
import { Github, Linkedin, Briefcase, Send, ArrowDown } from 'lucide-react';
import { Hero3DCanvas } from './3d/Hero3DCanvas';
import { PORTFOLIO_INFO } from '@/src/data/portfolioData';
import { soundAmbiance } from '@/src/utils/soundAmbiance';

interface HeroSectionProps {
  onExploreWork: () => void;
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreWork, onContactClick }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0, glowX: 50, glowY: 50, isHovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (y - 0.5) * -8,
      y: (x - 0.5) * 8,
      glowX: x * 100,
      glowY: y * 100,
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, x: 0, y: 0, isHovered: false }));
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FEFCE8] via-white to-[#EFF6FF]"
    >
      {/* Warm Sunshine Ambient Glow */}
      <div
        className="absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-yellow-300/30 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 right-0 w-[420px] h-[420px] rounded-full bg-yellow-200/35 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Bright Sunlit 3D Yellow/Blue/White Geometric Background */}
      <Hero3DCanvas />

      {/* Main Hero Split Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 flex-1 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 pt-4">
        
        {/* LEFT SIDE: Warm Cheerful Typography, Mission & Actions */}
        <div className="flex-1 text-center lg:text-left space-y-6 max-w-2xl">
          <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-blue-700 inline-block bg-yellow-300/60 px-3 py-1 rounded-md">
            AI Engineer &middot; Machine Learning &amp; GenAI
          </p>

          <div className="space-y-4">
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.1] [text-wrap:balance]">
              Hello, I&apos;m{' '}
              <span className="relative inline-block text-blue-800">
                Anushree Koparde.
                <span
                  className="absolute left-0 right-0 bottom-1 h-4 bg-yellow-300 -z-10 rounded-sm"
                  aria-hidden="true"
                />
              </span>
            </h1>
            <p className="font-heading font-semibold text-lg sm:text-xl text-slate-700 tracking-tight">
              {PORTFOLIO_INFO.heroTagline}
            </p>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
            {PORTFOLIO_INFO.heroDescription}
          </p>

          {/* Action Buttons: Cheerful Golden Yellow Primary + Royal Blue Secondary */}
          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <button
              onClick={() => {
                soundAmbiance.playMagicSparkle();
                onExploreWork();
              }}
              className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold text-sm shadow-lg shadow-yellow-400/30 border border-yellow-500/40 transition-all active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Briefcase className="w-4 h-4 text-blue-700" />
              <span>Explore My Work</span>
            </button>

            <button
              onClick={() => {
                soundAmbiance.playChime(1.2);
                onContactClick();
              }}
              className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-600/20 transition-all active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Send className="w-4 h-4 text-yellow-300" />
              <span>Get In Touch</span>
            </button>
          </div>

          {/* Official Channel Links */}
          <div className="pt-3 flex items-center justify-center lg:justify-start gap-4 text-sm text-slate-700">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500">Connect</span>
            <span className="text-yellow-500 font-bold" aria-hidden="true">/</span>
            <a
              href={PORTFOLIO_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white hover:bg-yellow-100 border border-yellow-300 hover:border-yellow-400 text-slate-800 hover:text-blue-700 font-medium transition-colors shadow-2xs"
              title="Anushree's GitHub Profile"
            >
              <Github className="w-4 h-4 text-blue-600" />
              <span>GitHub</span>
            </a>
            <a
              href={PORTFOLIO_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white hover:bg-yellow-100 border border-yellow-300 hover:border-yellow-400 text-slate-800 hover:text-blue-700 font-medium transition-colors shadow-2xs"
              title="Anushree's LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4 text-blue-600" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* RIGHT SIDE: Anushree's Authentic Original Photograph in Vibrant Yellow, White & Blue Frame */}
        <div
          className="flex-1 w-full max-w-md lg:max-w-lg flex justify-center perspective-[1200px]"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(${tilt.isHovered ? 1.015 : 1}, ${tilt.isHovered ? 1.015 : 1}, 1)`,
              transition: tilt.isHovered
                ? 'transform 0.12s cubic-bezier(0.2, 0, 0, 1)'
                : 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)',
              transformStyle: 'preserve-3d',
            }}
            className="relative w-full max-w-[340px] sm:max-w-[380px] group cursor-default"
          >
            {/* Bright Happy Golden Yellow Offset Backplate */}
            <div className="absolute -inset-2.5 translate-x-3 translate-y-3 rounded-3xl bg-yellow-400/90 border border-yellow-500/50 pointer-events-none" />

            {/* Warm Sunlight Sheen */}
            <div
              className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300 z-20"
              style={{
                opacity: tilt.isHovered ? 1 : 0,
                background: `radial-gradient(circle 320px at ${tilt.glowX}% ${tilt.glowY}%, rgba(250, 204, 21, 0.22), transparent 70%)`,
              }}
            />

            {/* Crisp White & Yellow-Blue Frame */}
            <div className="relative rounded-3xl p-3 bg-white border-2 border-yellow-400/80 shadow-[0_24px_54px_-14px_rgba(234,179,8,0.28)]">
              <div className="relative w-full h-[420px] sm:h-[460px] rounded-2xl overflow-hidden bg-yellow-50 border border-blue-100">
                <img
                  src={PORTFOLIO_INFO.originalPhotoPath}
                  alt="Anushree Koparde - AI Engineer"
                  className="w-full h-full object-cover object-center select-none pointer-events-none transition-transform duration-500 group-hover:scale-[1.02]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-yellow-200 shadow-sm flex items-center justify-between">
                  <div>
                    <h2 className="font-heading font-bold text-sm text-slate-900">Anushree Koparde</h2>
                    <p className="text-xs text-blue-700 font-semibold">AI Engineer &middot; ML, NLP &amp; Vision</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-yellow-400 text-slate-900 text-[11px] font-bold shrink-0">
                    AI Portfolio
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Prompt */}
      <div className="w-full flex justify-center pt-8 z-10">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            soundAmbiance.playChime(0.9);
            const aboutEl = document.querySelector('#about');
            if (aboutEl) aboutEl.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-100/80 hover:bg-yellow-300 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
        >
          <span>Explore Profile</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-blue-700" />
        </a>
      </div>
    </section>
  );
};
