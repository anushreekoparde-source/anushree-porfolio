import React, { useState } from 'react';
import { Award, AlertCircle, ExternalLink, X, Upload, CheckCircle2 } from 'lucide-react';
import { CERTIFICATES, CertificateItem } from '@/src/data/portfolioData';
import { soundAmbiance } from '@/src/utils/soundAmbiance';
import { TiltCard } from '@/src/components/ui/TiltCard';

type CertFilter = 'all' | 'programming' | 'ai' | 'web-db' | 'cloud-sec';

const CERT_FILTERS: { id: CertFilter; label: string }[] = [
  { id: 'all', label: 'All Certifications' },
  { id: 'ai', label: 'AI, ML & Vision' },
  { id: 'programming', label: 'Python & DSA' },
  { id: 'web-db', label: 'FastAPI & Vector DBs' },
  { id: 'cloud-sec', label: 'MLOps & AI Safety' },
];

function matchesCertFilter(cert: CertificateItem, filter: CertFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'programming') {
    return cert.category === 'Programming' || cert.category === 'Computer Science Core';
  }
  if (filter === 'ai') {
    return cert.category === 'AI & Data';
  }
  if (filter === 'web-db') {
    return cert.category === 'Web Engineering' || cert.category === 'Databases';
  }
  if (filter === 'cloud-sec') {
    return (
      cert.category === 'Infrastructure' ||
      cert.category === 'Security' ||
      cert.category === 'DevOps & Tools'
    );
  }
  return true;
}

export const AchievementsSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<{ [certId: string]: string }>({});
  const [activeFilter, setActiveFilter] = useState<CertFilter>('all');

  const filteredCerts = CERTIFICATES.filter((cert) => matchesCertFilter(cert, activeFilter));

  const handleFileUpload = (certId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUploadedFiles((prev) => ({ ...prev, [certId]: url }));
      soundAmbiance.playMagicSparkle();
    }
  };

  return (
    <section
      id="certifications"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-b from-[#FEFCE8] via-[#FFFDF2] to-[#F4F8FF] border-y border-yellow-200 scroll-mt-20"
    >
      <div id="achievements" className="sr-only" aria-hidden="true" />
      <div className="max-w-6xl mx-auto relative z-10 space-y-10">
        {/* Section Header */}
        <div className="text-center space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700 inline-block bg-yellow-300/60 px-3 py-1 rounded-md">
            AI &amp; Engineering Credentials
          </p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
            Certifications &amp; Achievements
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            {CERTIFICATES.length} AI, machine learning, and systems engineering certifications. Inspect syllabi or attach verified credential documents.
          </p>
        </div>

        {/* Certification Category Filter Tabs + Verification Notice */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white border border-yellow-200 shadow-xs">
            {CERT_FILTERS.map((tab) => {
              const count = CERTIFICATES.filter((c) => matchesCertFilter(c, tab.id)).length;
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    soundAmbiance.playChime(1.05);
                    setActiveFilter(tab.id);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-yellow-400 text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-blue-700 hover:bg-yellow-50'
                  }`}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="px-4 py-2.5 rounded-xl bg-yellow-100/80 border border-yellow-300 text-xs text-slate-900 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-blue-700 shrink-0" />
            <span>
              <strong>Sample Credentials:</strong> Click any card to inspect syllabus or upload official PDF/image proof.
            </span>
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert) => {
            const hasUploaded = Boolean(uploadedFiles[cert.id]);
            return (
              <TiltCard
                key={cert.id}
                maxTilt={5}
                scale={1.012}
                glowColor="rgba(250, 204, 21, 0.18)"
                className="rounded-2xl h-full"
                onClick={() => {
                  soundAmbiance.playMagicSparkle();
                  setSelectedCert(cert);
                }}
              >
                <div className="group rounded-2xl p-6 bg-white border border-yellow-200 hover:border-yellow-400 shadow-[0_10px_28px_-10px_rgba(234,179,8,0.14)] flex flex-col justify-between cursor-pointer relative overflow-hidden h-full transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-blue-700">
                        {cert.category}
                      </span>
                      {hasUploaded ? (
                        <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Verified</span>
                        </span>
                      ) : (
                        <span className="font-semibold text-amber-700">
                          Sample Entry
                        </span>
                      )}
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-yellow-400 text-slate-900 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-2xs">
                        <Award className="w-5 h-5 text-blue-800" />
                      </div>
                      <h3 className="font-heading font-bold text-lg text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                        {cert.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  {/* Footer Topics */}
                  <div className="mt-5 pt-4 border-t border-yellow-100 flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-500">
                      {cert.topics.length} key modules
                    </span>
                    <span className="text-xs font-bold text-blue-700 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                      <span>Inspect</span>
                      <span aria-hidden="true">&rarr;</span>
                    </span>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>

      {/* Expanded Certificate Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="w-full max-w-xl rounded-3xl bg-white border-2 border-yellow-300 p-6 sm:p-8 space-y-6 shadow-2xl relative text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-yellow-100">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                {selectedCert.category}
              </span>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-1.5 rounded-lg hover:bg-yellow-100 text-slate-500 hover:text-slate-900 cursor-pointer transition-colors"
                aria-label="Close certificate modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 rounded-2xl bg-[#FEFCE8] border border-yellow-200 text-center space-y-3 relative">
              <div className="w-12 h-12 rounded-2xl bg-yellow-400 border border-yellow-500/40 mx-auto flex items-center justify-center text-slate-900 shadow-xs">
                <Award className="w-6 h-6 text-blue-800" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-slate-900">
                {selectedCert.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                {selectedCert.description}
              </p>

              <div className="pt-1 text-xs font-semibold">
                {uploadedFiles[selectedCert.id] ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verified Document Uploaded</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-amber-700">
                    <AlertCircle className="w-4 h-4" />
                    <span>Sample Certificate &middot; Not Yet Verified</span>
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-blue-800">
                Curriculum Topics Covered
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedCert.topics.map((top) => (
                  <span
                    key={top}
                    className="px-3 py-1.5 rounded-lg bg-[#F4F8FF] border border-blue-100 text-slate-800 text-xs font-medium"
                  >
                    {top}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-yellow-50 border border-yellow-300 space-y-3">
              <div>
                <h5 className="font-heading font-bold text-sm text-slate-900">
                  Upload Official Credential
                </h5>
                <p className="text-xs text-slate-600">
                  Attach your official PDF or image certificate to replace the sample status
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-2 px-4 py-2 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-900 text-xs font-bold cursor-pointer transition-colors border border-yellow-500/40 shadow-xs">
                  <Upload className="w-4 h-4 text-blue-800" />
                  <span>Attach Official PDF / Image</span>
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    className="hidden"
                    onChange={(e) => handleFileUpload(selectedCert.id, e)}
                  />
                </label>

                {uploadedFiles[selectedCert.id] && (
                  <a
                    href={uploadedFiles[selectedCert.id]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-blue-700 hover:underline flex items-center gap-1"
                  >
                    <span>View Uploaded File</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedCert(null)}
                className="px-5 py-2 rounded-lg bg-[#F4F8FF] hover:bg-blue-100 border border-blue-200 text-slate-800 text-xs font-semibold cursor-pointer transition-colors"
              >
                Close Certificate
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
