import React, { useState } from 'react';
import { GraduationCap, Code, Target, Compass, Edit3, Check, Cpu } from 'lucide-react';
import { PORTFOLIO_INFO } from '@/src/data/portfolioData';
import { soundAmbiance } from '@/src/utils/soundAmbiance';
import { TiltCard } from '@/src/components/ui/TiltCard';

export const AboutSection: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [eduStatus, setEduStatus] = useState(PORTFOLIO_INFO.educationStatus);
  const [college, setCollege] = useState(PORTFOLIO_INFO.university);
  const [gradYear, setGradYear] = useState(PORTFOLIO_INFO.graduationYear);
  const [location, setLocation] = useState(PORTFOLIO_INFO.location);

  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-b from-[#FEFCE8] via-[#FFFBEB] to-[#F4F8FF] border-y border-yellow-200/80"
    >
      <div className="max-w-6xl mx-auto relative z-10 space-y-14">
        {/* Section Header */}
        <div className="text-center space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700 inline-block bg-yellow-300/60 px-3 py-1 rounded-md">
            AI Engineer Profile &amp; Background
          </p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
            About Me
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            An aspiring AI Engineer committed to building intelligent, dependable, and human-centered ML applications.
          </p>
        </div>

        {/* CANDIDATE PROFILE SHOWCASE */}
        <div id="candidate-profile" className="scroll-mt-28">
          <TiltCard
            maxTilt={4}
            scale={1.008}
            glowColor="rgba(250, 204, 21, 0.16)"
            className="rounded-3xl"
          >
            <div className="rounded-3xl p-6 sm:p-8 bg-white border border-yellow-300/80 shadow-[0_18px_45px_-14px_rgba(234,179,8,0.16)] relative overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                
                {/* Photo Column */}
                <div className="md:col-span-5 flex flex-col items-center">
                  <div className="relative group w-full max-w-[280px]">
                    <div className="absolute -inset-2 translate-x-2.5 translate-y-2.5 rounded-2xl bg-yellow-400/85 pointer-events-none" />
                    <div className="relative rounded-2xl overflow-hidden bg-yellow-50 border-2 border-yellow-400 shadow-md aspect-[4/5] w-full">
                      <img
                        src={PORTFOLIO_INFO.originalPhotoPath}
                        alt="Anushree Koparde - Candidate Profile"
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-xl bg-white/95 backdrop-blur-md border border-yellow-200 flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">Anushree Koparde</span>
                        <span className="text-[11px] font-semibold text-blue-700">Original Portrait</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Profile Information Column */}
                <div className="md:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-700">
                    <span>AI Engineer Candidate Profile</span>
                    <span className="text-yellow-500" aria-hidden="true">&middot;</span>
                    <span className="text-slate-700">Machine Learning &amp; GenAI Focus</span>
                  </div>

                  <div>
                    <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                      Anushree Koparde
                    </h3>
                    <p className="text-sm font-semibold text-blue-700 mt-1">
                      AI Engineering &middot; Machine Learning &amp; Computer Science
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {PORTFOLIO_INFO.aboutBio}
                  </p>

                  {/* Academic Metadata Grid */}
                  <div className="p-4 rounded-2xl bg-[#FEFCE8] border border-yellow-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-blue-700 block text-[11px] font-mono uppercase tracking-wider">Academic Status</span>
                      <span className="font-semibold text-slate-900 mt-0.5 block">{eduStatus}</span>
                    </div>
                    <div>
                      <span className="text-blue-700 block text-[11px] font-mono uppercase tracking-wider">Institution</span>
                      <span className="font-semibold text-slate-900 mt-0.5 block">{college}</span>
                    </div>
                    <div>
                      <span className="text-blue-700 block text-[11px] font-mono uppercase tracking-wider">Expected Graduation</span>
                      <span className="font-semibold text-slate-900 mt-0.5 block">{gradYear}</span>
                    </div>
                    <div>
                      <span className="text-blue-700 block text-[11px] font-mono uppercase tracking-wider">Location / Region</span>
                      <span className="font-semibold text-slate-900 mt-0.5 block">{location}</span>
                    </div>
                  </div>

                  {/* Inline Placeholder Editor */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      onClick={() => {
                        soundAmbiance.playChime(1.1);
                        setIsEditing(!isEditing);
                      }}
                      className="px-4 py-2 rounded-lg bg-yellow-400 hover:bg-yellow-300 text-slate-900 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border border-yellow-500/40"
                    >
                      {isEditing ? <Check className="w-3.5 h-3.5 text-blue-800" /> : <Edit3 className="w-3.5 h-3.5 text-blue-800" />}
                      <span>{isEditing ? 'Save Information' : 'Edit Academic Placeholders'}</span>
                    </button>

                    <span className="text-xs text-slate-500">
                      All credentials are customizable sample placeholders.
                    </span>
                  </div>

                  {isEditing && (
                    <div className="p-4 rounded-2xl bg-yellow-50/90 border border-yellow-300 text-xs space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] uppercase font-mono text-blue-800 block mb-1">Status</label>
                          <input
                            type="text"
                            value={eduStatus}
                            onChange={(e) => setEduStatus(e.target.value)}
                            className="w-full px-3 py-2 bg-white rounded-lg border border-yellow-300 text-slate-900 focus:outline-none focus:border-blue-600"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] uppercase font-mono text-blue-800 block mb-1">College / University</label>
                          <input
                            type="text"
                            value={college}
                            onChange={(e) => setCollege(e.target.value)}
                            className="w-full px-3 py-2 bg-white rounded-lg border border-yellow-300 text-slate-900 focus:outline-none focus:border-blue-600"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] uppercase font-mono text-blue-800 block mb-1">Graduation Year</label>
                          <input
                            type="text"
                            value={gradYear}
                            onChange={(e) => setGradYear(e.target.value)}
                            className="w-full px-3 py-2 bg-white rounded-lg border border-yellow-300 text-slate-900 focus:outline-none focus:border-blue-600"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] uppercase font-mono text-blue-800 block mb-1">Location</label>
                          <input
                            type="text"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="w-full px-3 py-2 bg-white rounded-lg border border-yellow-300 text-slate-900 focus:outline-none focus:border-blue-600"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </TiltCard>
        </div>

        {/* Career Goals & Technical Pillars */}
        <div className="space-y-6">
          <TiltCard
            maxTilt={3}
            scale={1.006}
            glowColor="rgba(250, 204, 21, 0.18)"
            className="rounded-3xl"
          >
            <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-[#FEF9C3]/70 via-white to-[#EFF6FF] border border-yellow-300 shadow-[0_12px_32px_-10px_rgba(234,179,8,0.12)] space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-yellow-400 text-slate-900 flex items-center justify-center shadow-xs">
                  <Target className="w-4 h-4 text-blue-800" />
                </div>
                <h4 className="font-heading font-bold text-lg text-slate-900">AI Engineering Vision &amp; Career Focus</h4>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {PORTFOLIO_INFO.careerGoals}
              </p>
            </div>
          </TiltCard>

          {/* 4 Interactive AI Engineering Pillar Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TiltCard maxTilt={5} scale={1.01} className="rounded-2xl h-full">
              <div className="p-5 rounded-2xl bg-white border border-yellow-200 hover:border-yellow-400 shadow-sm h-full flex flex-col justify-between group transition-colors">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-yellow-400 text-slate-900 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <Cpu className="w-4 h-4 text-blue-800" />
                  </div>
                  <h5 className="font-heading font-bold text-base text-slate-900">Applied Machine Learning</h5>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Training, evaluating, and tuning supervised and deep neural models using Python, PyTorch, TensorFlow, and Scikit-Learn.
                  </p>
                </div>
              </div>
            </TiltCard>

            <TiltCard maxTilt={5} scale={1.01} className="rounded-2xl h-full">
              <div className="p-5 rounded-2xl bg-white border border-blue-100 hover:border-yellow-400 shadow-sm h-full flex flex-col justify-between group transition-colors">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <Compass className="w-4 h-4 text-yellow-300" />
                  </div>
                  <h5 className="font-heading font-bold text-base text-slate-900">Generative AI, NLP &amp; RAG</h5>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Architecting semantic search, vector embeddings, LangChain pipelines, and structured LLM workflows with reliable grounding.
                  </p>
                </div>
              </div>
            </TiltCard>

            <TiltCard maxTilt={5} scale={1.01} className="rounded-2xl h-full">
              <div className="p-5 rounded-2xl bg-white border border-blue-100 hover:border-yellow-400 shadow-sm h-full flex flex-col justify-between group transition-colors">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <GraduationCap className="w-4 h-4 text-yellow-300" />
                  </div>
                  <h5 className="font-heading font-bold text-base text-slate-900">Computer Vision &amp; Inference</h5>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Building low-latency real-time gesture recognition and facial embedding pipelines using OpenCV and MediaPipe.
                  </p>
                </div>
              </div>
            </TiltCard>

            <TiltCard maxTilt={5} scale={1.01} className="rounded-2xl h-full">
              <div className="p-5 rounded-2xl bg-white border border-yellow-200 hover:border-yellow-400 shadow-sm h-full flex flex-col justify-between group transition-colors">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-yellow-400 text-slate-900 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <Code className="w-4 h-4 text-blue-800" />
                  </div>
                  <h5 className="font-heading font-bold text-base text-slate-900">Full-Stack AI Delivery</h5>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Wrapping ML models into clean FastAPI inference services, PostgreSQL/pgvector stores, and interactive React UIs.
                  </p>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>

      </div>
    </section>
  );
};
