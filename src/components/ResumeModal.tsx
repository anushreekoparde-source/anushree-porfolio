import React, { useState } from 'react';
import { X, Download, Printer, AlertCircle, Edit3, Check, FileText } from 'lucide-react';
import { SAMPLE_RESUME, PORTFOLIO_INFO } from '@/src/data/portfolioData';
import { soundAmbiance } from '@/src/utils/soundAmbiance';
import { TiltCard } from '@/src/components/ui/TiltCard';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [resumeData, setResumeData] = useState(SAMPLE_RESUME);

  if (!isOpen) return null;

  const handlePrint = () => {
    soundAmbiance.playMagicSparkle();
    window.print();
  };

  const handleDownload = () => {
    soundAmbiance.playMagicSparkle();
    const element = document.createElement('a');
    const textContent = `
===========================================================
SAMPLE RESUME – NOT OFFICIAL
ANUSHREE KOPARDE
===========================================================
Title: ${resumeData.header.title}
Email: ${resumeData.header.email}
GitHub: ${PORTFOLIO_INFO.githubUrl}
LinkedIn: ${PORTFOLIO_INFO.linkedinUrl}
Location: ${resumeData.header.location}

PROFESSIONAL SUMMARY:
${resumeData.professionalSummary}

EDUCATION:
${resumeData.education.map(e => `- ${e.institution} | ${e.period}\n  ${e.university || (e as { board?: string }).board || ''}`).join('\n')}

TECHNICAL SKILLS:
- Languages: ${resumeData.technicalSkills.languages}
- AI Frameworks & Web: ${resumeData.technicalSkills.webTechnologies}
- Databases & Vector Stores: ${resumeData.technicalSkills.databases}
- Core AI Concepts: ${resumeData.technicalSkills.coreConcepts}
- Tools & Platforms: ${resumeData.technicalSkills.toolsAndPlatforms}

SELECTED PROJECTS:
${resumeData.selectedProjects.map(p => `* ${p.title} [${p.tech}]\n  ${p.points.join('\n  ')}`).join('\n\n')}

CERTIFICATIONS:
${resumeData.certifications.map(c => `- ${c}`).join('\n')}
===========================================================
`;
    const file = new Blob([textContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'Anushree_Koparde_Sample_Resume.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white border border-blue-200 shadow-2xl relative p-6 sm:p-8 space-y-6 text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Controls Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-blue-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">
              <FileText className="w-4 h-4 text-yellow-300" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-slate-900">Professional Profile</h3>
              <p className="text-xs text-slate-500">Curriculum Vitae Preview</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-yellow-400 hover:bg-yellow-300 text-slate-900 text-xs font-semibold transition-colors cursor-pointer"
            >
              {isEditing ? <Check className="w-3.5 h-3.5 text-blue-800" /> : <Edit3 className="w-3.5 h-3.5" />}
              <span>{isEditing ? 'Save Changes' : 'Edit Placeholders'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-yellow-300" />
              <span>Print Page</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F4F8FF] hover:bg-blue-100 border border-blue-200 text-blue-800 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </button>

            <button
              onClick={() => {
                soundAmbiance.playChime(0.9);
                onClose();
              }}
              className="p-2 rounded-lg hover:bg-blue-50 text-slate-500 hover:text-slate-900 ml-1 cursor-pointer transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sample Resume Banner */}
        <div className="p-3.5 rounded-xl bg-yellow-50 border border-yellow-300 text-slate-900 text-xs flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>SAMPLE RESUME – NOT OFFICIAL:</strong> All educational credentials, timelines, and project bullet points are editable placeholders for preview purposes.
          </span>
        </div>

        {/* Document Container */}
        <TiltCard
          maxTilt={2}
          scale={1.002}
          glowColor="rgba(37, 99, 235, 0.04)"
          className="rounded-2xl"
        >
          <div className="p-6 sm:p-8 rounded-2xl bg-[#F4F8FF] border border-blue-100 font-sans space-y-6 text-slate-900">
            {/* Resume Header */}
            <div className="text-center pb-4 border-b border-blue-200 space-y-1.5">
              <h1 className="font-heading font-extrabold text-2xl sm:text-3xl tracking-wide text-slate-900">
                {resumeData.header.name}
              </h1>
              <p className="text-sm font-semibold text-blue-700">
                {resumeData.header.title}
              </p>
              <div className="text-xs text-slate-600 flex flex-wrap items-center justify-center gap-3 pt-1 font-mono">
                <span>{resumeData.header.email}</span>
                <span aria-hidden="true">&middot;</span>
                <a href={PORTFOLIO_INFO.githubUrl} target="_blank" rel="noreferrer" className="text-blue-700 hover:underline">
                  {resumeData.header.github}
                </a>
                <span aria-hidden="true">&middot;</span>
                <a href={PORTFOLIO_INFO.linkedinUrl} target="_blank" rel="noreferrer" className="text-blue-700 hover:underline">
                  {resumeData.header.linkedin}
                </a>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="space-y-1.5">
              <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-800 pb-1 border-b border-blue-200">
                Professional Summary
              </h2>
              {isEditing ? (
                <textarea
                  value={resumeData.professionalSummary}
                  onChange={(e) => setResumeData({ ...resumeData, professionalSummary: e.target.value })}
                  className="w-full p-3 bg-white rounded-xl border border-blue-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                  rows={3}
                />
              ) : (
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {resumeData.professionalSummary}
                </p>
              )}
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-800 pb-1 border-b border-blue-200">
                Education (Sample Placeholders)
              </h2>
              {resumeData.education.map((edu, idx) => (
                <div key={idx} className="space-y-0.5 text-xs sm:text-sm">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{edu.institution}</span>
                    <span className="text-xs font-medium text-blue-700">{edu.period}</span>
                  </div>
                  <div className="text-xs text-slate-600 font-mono">
                    {edu.university || (edu as { board?: string }).board} &middot; Score: {(edu as { cgpa?: string; percentage?: string }).cgpa || (edu as { percentage?: string }).percentage}
                  </div>
                </div>
              ))}
            </div>

            {/* Technical Skills */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-800 pb-1 border-b border-blue-200">
                AI &amp; Technical Proficiencies
              </h2>
              <div className="text-xs sm:text-sm space-y-1 text-slate-700">
                <div><strong className="text-slate-900">Programming Languages:</strong> {resumeData.technicalSkills.languages}</div>
                <div><strong className="text-slate-900">AI Frameworks &amp; Web:</strong> {resumeData.technicalSkills.webTechnologies}</div>
                <div><strong className="text-slate-900">Databases &amp; Vector Stores:</strong> {resumeData.technicalSkills.databases}</div>
                <div><strong className="text-slate-900">Core AI Concepts:</strong> {resumeData.technicalSkills.coreConcepts}</div>
                <div><strong className="text-slate-900">Tools &amp; Systems:</strong> {resumeData.technicalSkills.toolsAndPlatforms}</div>
              </div>
            </div>

            {/* Selected Projects */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-800 pb-1 border-b border-blue-200">
                Selected AI &amp; Engineering Concepts (Sample Projects)
              </h2>
              {resumeData.selectedProjects.map((proj, idx) => (
                <div key={idx} className="space-y-1 text-xs sm:text-sm">
                  <div className="flex flex-wrap justify-between gap-2 font-bold text-slate-900">
                    <span>{proj.title}</span>
                    <span className="text-blue-700 font-mono text-xs">{proj.tech}</span>
                  </div>
                  <ul className="list-disc list-inside text-slate-700 space-y-0.5 pl-1 text-xs">
                    {proj.points.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-800 pb-1 border-b border-blue-200">
                AI Certifications &amp; Foundational Courses
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 font-mono">
                {resumeData.certifications.map((c, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TiltCard>

        {/* Footer actions */}
        <div className="flex flex-wrap justify-between items-center gap-3 pt-2">
          <p className="text-xs text-slate-500">
            Click &ldquo;Print Page&rdquo; or &ldquo;Download Resume&rdquo; to save a copy.
          </p>
          <button
            onClick={() => {
              soundAmbiance.playChime(0.9);
              onClose();
            }}
            className="px-6 py-2 rounded-xl bg-[#F4F8FF] hover:bg-blue-100 border border-blue-200 text-slate-800 text-xs font-semibold cursor-pointer transition-colors"
          >
            Close Resume
          </button>
        </div>
      </div>
    </div>
  );
};
