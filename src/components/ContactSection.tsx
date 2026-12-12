import React, { useState } from 'react';
import { Send, Mail, Github, Linkedin, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import { PORTFOLIO_INFO } from '@/src/data/portfolioData';
import { Contact3DScene } from './3d/Contact3DScene';
import { soundAmbiance } from '@/src/utils/soundAmbiance';
import { TiltCard } from '@/src/components/ui/TiltCard';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'ready' | 'copied'>('idle');

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 8) {
      errs.message = 'Please provide a message with at least 8 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      soundAmbiance.playChime(0.8);
      return;
    }

    soundAmbiance.playMagicSparkle();
    setSubmissionStatus('ready');

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Hello Anushree,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\nSent via your Portfolio Website`
    );
    window.location.href = `mailto:${PORTFOLIO_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopy = () => {
    const textToCopy = `To: ${PORTFOLIO_INFO.email}\nSubject: Portfolio Message from ${formData.name}\nFrom: ${formData.email}\n\n${formData.message}`;
    navigator.clipboard.writeText(textToCopy);
    setSubmissionStatus('copied');
    soundAmbiance.playMagicSparkle();
    setTimeout(() => setSubmissionStatus('ready'), 3000);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-white">
      <div className="max-w-6xl mx-auto relative z-10 space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700 inline-block bg-yellow-300/60 px-3 py-1 rounded-md">
            Get In Touch
          </p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
            Let&apos;s Connect
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            Have an opportunity or an interesting idea? Let&apos;s connect and create something meaningful.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: 3D Geometric Scene + Channels */}
          <div className="lg:col-span-5 space-y-6">
            <TiltCard
              maxTilt={4}
              scale={1.008}
              glowColor="rgba(250, 204, 21, 0.18)"
              className="rounded-3xl"
            >
              <div className="rounded-3xl p-6 bg-gradient-to-br from-[#FEFCE8] to-white border border-yellow-200 shadow-[0_12px_32px_-8px_rgba(234,179,8,0.14)] relative overflow-hidden">
                <Contact3DScene />

                <div className="text-center pt-2 space-y-1">
                  <h3 className="font-heading font-bold text-lg text-slate-900">Direct Communication</h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Open for AI/ML engineering internships, generative AI builds, and applied research collaborations.
                  </p>
                </div>
              </div>
            </TiltCard>

            {/* Official Channels */}
            <TiltCard
              maxTilt={4}
              scale={1.008}
              glowColor="rgba(250, 204, 21, 0.18)"
              className="rounded-3xl"
            >
              <div className="p-6 rounded-3xl bg-[#FEFCE8] border border-yellow-200 shadow-[0_12px_32px_-8px_rgba(234,179,8,0.12)] space-y-3">
                <h4 className="font-heading font-bold text-xs font-mono uppercase tracking-wider text-blue-800">
                  Official Channels
                </h4>

                <div className="space-y-2.5 text-xs">
                  <a
                    href={`mailto:${PORTFOLIO_INFO.email}`}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-white hover:bg-yellow-50 border border-yellow-200 hover:border-yellow-400 transition-colors text-slate-900 font-medium group cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-yellow-400 text-slate-900 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                      <Mail className="w-4 h-4 text-blue-800" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-blue-700 block">Email Address</span>
                      <span className="font-semibold text-slate-900">{PORTFOLIO_INFO.email}</span>
                    </div>
                  </a>

                  <a
                    href={PORTFOLIO_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-2xl bg-white hover:bg-yellow-50 border border-yellow-200 hover:border-yellow-400 transition-colors text-slate-900 font-medium group cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                      <Linkedin className="w-4 h-4 text-yellow-300" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-blue-700 block">LinkedIn Profile</span>
                      <span className="font-semibold text-slate-900">linkedin.com/in/anushree-koparde</span>
                    </div>
                  </a>

                  <a
                    href={PORTFOLIO_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-2xl bg-white hover:bg-yellow-50 border border-yellow-200 hover:border-yellow-400 transition-colors text-slate-900 font-medium group cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-yellow-400 text-slate-900 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                      <Github className="w-4 h-4 text-blue-800" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-blue-700 block">GitHub Profile</span>
                      <span className="font-semibold text-slate-900">github.com/anushreekoparde-source</span>
                    </div>
                  </a>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <TiltCard
              maxTilt={3}
              scale={1.005}
              glowColor="rgba(250, 204, 21, 0.14)"
              className="rounded-3xl"
            >
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#FEFCE8] via-white to-[#F4F8FF] border border-yellow-200 shadow-[0_18px_45px_-14px_rgba(234,179,8,0.16)] space-y-6">
                <div>
                  <h3 className="font-heading font-bold text-2xl text-slate-900">
                    Send a Message
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Fill in your details below to prepare an email to Anushree&apos;s mailbox.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-800 block mb-1.5">
                      Your Name <span className="text-blue-600">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Maya Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:border-blue-600 ${
                        errors.name ? 'border-rose-500 ring-1 ring-rose-500/20' : 'border-yellow-300'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-rose-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-800 block mb-1.5">
                      Your Email <span className="text-blue-600">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. maya@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:border-blue-600 ${
                        errors.email ? 'border-rose-500 ring-1 ring-rose-500/20' : 'border-yellow-300'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-rose-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-800 block mb-1.5">
                      Message <span className="text-blue-600">*</span>
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Hello Anushree, I would love to connect regarding an opportunity..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:border-blue-600 ${
                        errors.message ? 'border-rose-500 ring-1 ring-rose-500/20' : 'border-yellow-300'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-rose-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold text-sm border border-yellow-500/40 shadow-md shadow-yellow-400/25 transition-colors active:scale-[0.99] cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-blue-700" />
                    <span>Send Message</span>
                  </button>
                </form>

                {submissionStatus !== 'idle' && (
                  <div className="p-4 rounded-2xl bg-white border border-yellow-300 text-xs text-slate-700 space-y-2">
                    <div className="flex items-center gap-1.5 font-bold text-blue-800">
                      <CheckCircle2 className="w-4 h-4 text-blue-600" />
                      <span>Email Composer Triggered</span>
                    </div>
                    <p>
                      Your default email application has opened addressed to <strong className="text-slate-900">{PORTFOLIO_INFO.email}</strong>. If your email client did not launch, copy the formatted message below:
                    </p>
                    <button
                      onClick={handleCopy}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold transition-colors cursor-pointer"
                    >
                      {submissionStatus === 'copied' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{submissionStatus === 'copied' ? 'Copied to Clipboard!' : 'Copy Formatted Message'}</span>
                    </button>
                  </div>
                )}
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
};
