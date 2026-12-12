import React, { useState } from 'react';
import { ArrowRight, Laptop, Monitor, Award } from 'lucide-react';
import { MINOR_PROJECTS, MAJOR_PROJECTS, CERTIFICATES, ProjectItem } from '@/src/data/portfolioData';
import { ProjectDetailModal } from './ProjectDetailModal';
import { soundAmbiance } from '@/src/utils/soundAmbiance';
import { TiltCard } from '@/src/components/ui/TiltCard';
import { ProjectThumbnail } from '@/src/components/ui/ProjectThumbnail';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'major' | 'minor'>('all');

  const allProjects = [...MAJOR_PROJECTS, ...MINOR_PROJECTS];
  const displayedProjects =
    activeTab === 'major'
      ? MAJOR_PROJECTS
      : activeTab === 'minor'
      ? MINOR_PROJECTS
      : allProjects;

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto relative z-10 space-y-14">
        {/* Section Header */}
        <div className="text-center space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700 inline-block bg-yellow-300/60 px-3 py-1 rounded-md">
            Portfolio Highlights
          </p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
            My Projects
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            Exploring {MINOR_PROJECTS.length} practical developer utilities and {MAJOR_PROJECTS.length} applied AI, machine learning, and intelligent system architectures.
          </p>
        </div>

        {/* TWO PROMINENT PROJECT HUBS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* A. MINOR PROJECTS (12) — Warm Sunshine Yellow Accent Card */}
          <TiltCard
            maxTilt={4}
            scale={1.008}
            glowColor="rgba(250, 204, 21, 0.2)"
            className="rounded-3xl"
          >
            <div
              onClick={() => {
                soundAmbiance.playMagicSparkle();
                setActiveTab('minor');
              }}
              className={`group rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#FEFCE8] via-[#FFFDF2] to-white border transition-all duration-300 cursor-pointer relative overflow-hidden h-full flex flex-col justify-between ${
                activeTab === 'minor'
                  ? 'border-yellow-500 ring-2 ring-yellow-200 shadow-[0_20px_45px_-12px_rgba(234,179,8,0.22)]'
                  : 'border-yellow-200 hover:border-yellow-400 shadow-[0_12px_32px_-8px_rgba(234,179,8,0.12)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                    <span className="p-1.5 rounded-lg bg-yellow-400 text-slate-900">
                      <Laptop className="w-3.5 h-3.5 text-blue-800" />
                    </span>
                    <span>Minor Projects ({MINOR_PROJECTS.length})</span>
                  </div>
                  <span className="text-xs font-bold text-blue-700 group-hover:translate-x-1 transition-transform flex items-center gap-1 whitespace-nowrap">
                    <span>View Dedicated {MINOR_PROJECTS.length}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                <h3 className="font-heading font-bold text-2xl text-slate-900">
                  Minor Projects
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                  Small Projects. Practical Solutions.
                </p>

                {/* 2D Clean Project Visual Collage */}
                <div className="w-full h-48 sm:h-56 my-4 rounded-2xl overflow-hidden border border-yellow-300/80 bg-white shadow-xs p-2 grid grid-cols-2 grid-rows-2 gap-2">
                  {MINOR_PROJECTS.slice(0, 4).map((p, idx) => (
                    <div
                      key={p.id}
                      className="relative overflow-hidden rounded-xl bg-yellow-50 border border-yellow-200/70 group/item"
                    >
                      <ProjectThumbnail
                        src={p.image}
                        alt={p.title}
                        iconName={p.iconName}
                        category={p.category}
                        imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/item:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent pointer-events-none" />
                      <div className="absolute bottom-1.5 left-2 right-2 flex items-center justify-between gap-1">
                        <span className="text-[11px] font-medium text-white truncate drop-shadow-sm">
                          {p.title}
                        </span>
                        {idx === 3 && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-yellow-400 text-slate-900 shrink-0">
                            +{MINOR_PROJECTS.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clean Typographic Summary */}
              <div className="pt-3 border-t border-yellow-200/80 text-xs text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>DNS Lookup</span>
                <span className="text-yellow-500 font-bold" aria-hidden="true">&middot;</span>
                <span>Weather App</span>
                <span className="text-yellow-500 font-bold" aria-hidden="true">&middot;</span>
                <span>URL Shortener</span>
                <span className="text-yellow-500 font-bold" aria-hidden="true">&middot;</span>
                <span>Markdown Notes</span>
                <span className="text-yellow-500 font-bold" aria-hidden="true">&middot;</span>
                <span className="font-bold text-blue-700">+{MINOR_PROJECTS.length - 4} utilities</span>
              </div>
            </div>
          </TiltCard>

          {/* B. MAJOR PROJECTS (8) — Bright Sky Blue + Golden Highlight Card */}
          <TiltCard
            maxTilt={4}
            scale={1.008}
            glowColor="rgba(37, 99, 235, 0.12)"
            className="rounded-3xl"
          >
            <div
              onClick={() => {
                soundAmbiance.playMagicSparkle();
                setActiveTab('major');
              }}
              className={`group rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#F4F8FF] via-white to-[#FEFCE8]/60 border transition-all duration-300 cursor-pointer relative overflow-hidden h-full flex flex-col justify-between ${
                activeTab === 'major'
                  ? 'border-blue-600 ring-2 ring-blue-200 shadow-[0_20px_45px_-12px_rgba(37,99,235,0.18)]'
                  : 'border-blue-200 hover:border-blue-400 shadow-[0_12px_32px_-8px_rgba(30,58,138,0.08)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                    <span className="p-1.5 rounded-lg bg-blue-600 text-white">
                      <Monitor className="w-3.5 h-3.5 text-yellow-300" />
                    </span>
                    <span>Major Projects ({MAJOR_PROJECTS.length})</span>
                  </div>
                  <span className="text-xs font-bold text-blue-700 group-hover:translate-x-1 transition-transform flex items-center gap-1 whitespace-nowrap">
                    <span>View Dedicated {MAJOR_PROJECTS.length}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                <h3 className="font-heading font-bold text-2xl text-slate-900">
                  Major Projects
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                  Building Solutions That Matter.
                </p>

                {/* 2D Clean Project Visual Collage */}
                <div className="w-full h-48 sm:h-56 my-4 rounded-2xl overflow-hidden border border-blue-200 bg-white shadow-xs p-2 grid grid-cols-2 grid-rows-2 gap-2">
                  {MAJOR_PROJECTS.slice(0, 4).map((p, idx) => (
                    <div
                      key={p.id}
                      className="relative overflow-hidden rounded-xl bg-blue-50 border border-blue-100 group/item"
                    >
                      <ProjectThumbnail
                        src={p.image}
                        alt={p.title}
                        iconName={p.iconName}
                        category={p.category}
                        imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/item:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent pointer-events-none" />
                      <div className="absolute bottom-1.5 left-2 right-2 flex items-center justify-between gap-1">
                        <span className="text-[11px] font-medium text-white truncate drop-shadow-sm">
                          {p.title}
                        </span>
                        {idx === 3 && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-yellow-400 text-slate-900 shrink-0">
                            +{MAJOR_PROJECTS.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clean Typographic Summary */}
              <div className="pt-3 border-t border-blue-200/80 text-xs text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>Smart Study Buddy</span>
                <span className="text-yellow-500 font-bold" aria-hidden="true">&middot;</span>
                <span>AI Resume Analyzer</span>
                <span className="text-yellow-500 font-bold" aria-hidden="true">&middot;</span>
                <span>Sign Language Vision</span>
                <span className="text-yellow-500 font-bold" aria-hidden="true">&middot;</span>
                <span className="font-bold text-blue-700">+{MAJOR_PROJECTS.length - 3} architectures</span>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Gallery Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-yellow-200">
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#FEFCE8] border border-yellow-200">
            <button
              onClick={() => {
                soundAmbiance.playChime(1.0);
                setActiveTab('all');
              }}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-yellow-400 text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-blue-700 hover:bg-white'
              }`}
            >
              All Projects ({allProjects.length})
            </button>
            <button
              onClick={() => {
                soundAmbiance.playChime(1.1);
                setActiveTab('major');
              }}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'major'
                  ? 'bg-yellow-400 text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-blue-700 hover:bg-white'
              }`}
            >
              Major Projects ({MAJOR_PROJECTS.length})
            </button>
            <button
              onClick={() => {
                soundAmbiance.playChime(1.1);
                setActiveTab('minor');
              }}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'minor'
                  ? 'bg-yellow-400 text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-blue-700 hover:bg-white'
              }`}
            >
              Minor Projects ({MINOR_PROJECTS.length})
            </button>
            <a
              href="#certifications"
              onClick={(e) => {
                e.preventDefault();
                soundAmbiance.playChime(1.1);
                document.querySelector('#certifications')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <Award className="w-3.5 h-3.5 text-yellow-300" />
              <span>Certifications ({CERTIFICATES.length})</span>
            </a>
          </div>

          <p className="text-xs text-slate-500">
            Select any project card to inspect system architecture &amp; technical specs
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProjects.map((project) => (
            <TiltCard
              key={project.id}
              maxTilt={5}
              scale={1.012}
              glowColor="rgba(250, 204, 21, 0.16)"
              className="rounded-2xl h-full"
              onClick={() => {
                soundAmbiance.playMagicSparkle();
                setSelectedProject(project);
              }}
            >
              <div className="rounded-2xl p-5 bg-white border border-yellow-200/80 hover:border-yellow-400 shadow-[0_10px_30px_-12px_rgba(234,179,8,0.14)] flex flex-col justify-between group cursor-pointer relative h-full transition-colors">
                {/* 16:9 Project Thumbnail Image */}
                <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-4 bg-yellow-50 border border-yellow-200/70 shrink-0">
                  <ProjectThumbnail
                    src={project.image}
                    alt={project.title}
                    iconName={project.iconName}
                    category={project.category}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Clean Unboxed Metadata */}
                <div className="flex items-center justify-between gap-2 text-[11px] font-medium mb-1.5">
                  <span className={project.category === 'major' ? 'text-blue-700 font-bold' : 'text-amber-700 font-bold'}>
                    {project.category === 'major' ? 'Major Project' : 'Minor Utility'} &middot; {project.status}
                  </span>
                  <span className="text-slate-500">Sample Concept</span>
                </div>

                {/* Title & Overview */}
                <div className="space-y-1.5 mb-4 flex-1">
                  <h4 className="font-heading font-bold text-lg text-slate-900 group-hover:text-blue-700 transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {project.overview}
                  </p>
                </div>

                {/* Footer */}
                <div className="mt-auto pt-3.5 border-t border-yellow-100 space-y-2.5">
                  <p className="text-[11px] font-mono text-slate-500 truncate">
                    {project.techStack.slice(0, 3).join(' · ')}
                  </p>

                  <div className="flex items-center justify-between text-xs font-bold text-blue-700 group-hover:text-blue-800 transition-colors">
                    <span>Explore Blueprint</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-amber-500" />
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
