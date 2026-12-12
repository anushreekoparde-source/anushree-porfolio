import React from 'react';
import { X, ExternalLink, Github, CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react';
import { ProjectItem } from '@/src/data/portfolioData';
import { soundAmbiance } from '@/src/utils/soundAmbiance';
import { ProjectThumbnail } from '@/src/components/ui/ProjectThumbnail';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-blue-200 shadow-2xl relative p-6 sm:p-8 space-y-6 text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navigation Bar inside Modal */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-blue-100">
          <button
            onClick={() => {
              soundAmbiance.playChime(0.9);
              onClose();
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F4F8FF] hover:bg-blue-100 text-blue-800 text-xs font-semibold border border-blue-200 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </button>

          <div className="px-3.5 py-1.5 rounded-lg bg-yellow-50 text-slate-900 border border-yellow-300 text-xs font-medium flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
            <span>Sample Project Concept &middot; Replace with Actual Work</span>
          </div>

          <button
            onClick={() => {
              soundAmbiance.playChime(0.9);
              onClose();
            }}
            className="p-2 rounded-lg hover:bg-blue-50 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hero Header */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="text-blue-700">
              {project.category === 'major' ? 'Major Project Concept' : 'Minor Project Utility'}
            </span>
            <span className="text-slate-300" aria-hidden="true">&middot;</span>
            <span className="text-slate-600">Status: {project.status}</span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
            {project.title}
          </h2>
          <p className="font-heading font-medium text-base sm:text-lg text-blue-700">
            {project.subtitle}
          </p>
        </div>

        {/* Project Architecture Banner */}
        <div className="w-full h-48 sm:h-56 rounded-2xl bg-[#F4F8FF] border border-blue-200 p-6 flex flex-col justify-between text-white shadow-inner relative overflow-hidden">
          <ProjectThumbnail
            src={project.image}
            alt={project.title}
            iconName={project.iconName}
            category={project.category}
            className="absolute inset-0 w-full h-full"
            imgClassName="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/65 to-slate-900/35 pointer-events-none" />

          <div className="flex items-center justify-between z-10 text-xs font-mono">
            <span className="px-3 py-1 rounded-md bg-blue-600/90 text-white font-semibold">
              System Blueprint
            </span>
            <span className="px-2.5 py-1 rounded-md bg-yellow-400 text-slate-900 font-semibold">
              Architecture Spec
            </span>
          </div>
          <div className="z-10 space-y-1">
            <p className="text-xs uppercase tracking-widest font-mono text-yellow-300">Concept Overview</p>
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">{project.title}</h3>
            <p className="text-xs sm:text-sm text-slate-200 line-clamp-2">{project.overview}</p>
          </div>
        </div>

        {/* Core Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-[#F4F8FF] border border-blue-100 space-y-2">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-blue-800">
              Problem Statement
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {project.problemStatement}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-yellow-50/70 border border-yellow-200 space-y-2">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-slate-900">
              Project Objective
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {project.objective}
            </p>
          </div>
        </div>

        {/* Proposed Solution */}
        <div className="p-5 rounded-2xl bg-[#F4F8FF] border border-blue-100 space-y-2">
          <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-blue-800">
            Proposed Solution &amp; Technical Approach
          </h4>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {project.proposedSolution}
          </p>
        </div>

        {/* Technology Stack */}
        <div className="space-y-3">
          <h4 className="font-heading font-bold text-xs text-blue-800 uppercase tracking-wider font-mono">
            Technology Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg bg-[#F4F8FF] border border-blue-200 text-slate-800 text-xs font-mono font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="space-y-3">
          <h4 className="font-heading font-bold text-xs text-blue-800 uppercase tracking-wider font-mono">
            Key Features &amp; System Capabilities
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.keyFeatures.map((feat, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl bg-white border border-blue-100 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-700">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* My Contribution */}
        <div className="p-5 rounded-2xl bg-[#F4F8FF] border border-blue-100 space-y-2">
          <h4 className="font-heading font-bold text-xs text-blue-800 uppercase tracking-wider font-mono">
            My Individual Contribution &amp; Engineering Role
          </h4>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {project.contribution}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-blue-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm"
            >
              <Github className="w-4 h-4 text-yellow-300" />
              <span>Explore GitHub Repository</span>
            </a>

            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 border border-yellow-500/40 text-slate-900 text-xs sm:text-sm font-semibold transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Project Source / Demo</span>
            </a>
          </div>

          <button
            onClick={() => {
              soundAmbiance.playChime(0.9);
              onClose();
            }}
            className="px-6 py-2.5 rounded-xl bg-[#F4F8FF] hover:bg-blue-100 border border-blue-200 text-slate-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Close Detail View
          </button>
        </div>
      </div>
    </div>
  );
};
