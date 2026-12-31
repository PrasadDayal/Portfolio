import React, { useState } from 'react';
import { Send, Github, Linkedin, CheckCircle2, AlertCircle, Copy, Check, Sparkles, Loader2 } from 'lucide-react';
import SectionReveal from '../components/SectionReveal';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address';
    }
    if (!formData.subject.trim()) errs.subject = 'Please provide a subject';
    if (!formData.message.trim() || formData.message.length < 10) {
      errs.message = 'Please provide a message (minimum 10 characters)';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/prasaddayal71234@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _subject: `Portfolio Inquiry: ${formData.subject}`,
          _replyto: formData.email,
          _template: 'table',
        }),
      });

      const data = await response.json();
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Failed to send message');
      }

      setIsSubmitted(true);
    } catch (err) {
      const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      if (isLocal) {
        const mailtoBody = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
        window.location.href = `mailto:prasaddayal71234@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(mailtoBody)}`;
        setSubmitError('FormSubmit blocks localhost requests — opened your email app instead (it works directly once deployed live).');
      } else {
        setSubmitError(err?.message || 'Unable to send right now. Please email prasaddayal71234@gmail.com directly.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyProfile = () => {
    navigator.clipboard.writeText('https://linkedin.com/in/prasaddayal');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="relative py-28 bg-[#070A16] overflow-hidden border-t border-[#8B2CFF]/15">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/3 w-[550px] h-[550px] bg-[#8B2CFF]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#00D9FF]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionReveal variant="curtain" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A1022]/90 border border-[#8B2CFF]/35 text-xs font-mono text-[#A855F7] mb-3 shadow-sm shadow-[#8B2CFF]/15">
            <Send className="w-3.5 h-3.5 text-[#00D9FF] animate-pulse" />
            <span className="tracking-wider uppercase">LET'S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F7FF] tracking-tight">
            Get in{' '}
            <span className="bg-gradient-to-r from-[#FAFAF9] via-[#D4AF37] to-[#F3D078] bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <p className="mt-4 text-[#A7B0CA] text-sm sm:text-base leading-relaxed">
            Have a project in mind, want to explore tech collaborations, or discuss engineering roles? Let's talk!
          </p>
        </SectionReveal>

        {/* Contact Grid */}
        <SectionReveal variant="glow-rise" delay={0.1} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-5xl mx-auto">
          
          {/* Left: Contact Info & Verified Profiles */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#0A1022]/85 border border-[#8B2CFF]/25 p-6 sm:p-8 backdrop-blur-2xl shadow-xl shadow-[#03040B]/90">
              <h3 className="text-xl font-bold text-[#F5F7FF] mb-2">
                Connect Directly
              </h3>
              <p className="text-xs sm:text-sm text-[#A7B0CA] mb-6 leading-relaxed">
                Reach out across developer networks or send a direct dispatch through the form.
              </p>

              <div className="space-y-4">
                {/* LinkedIn Profile */}
                <a
                  href="https://linkedin.com/in/prasaddayal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-[#050817] hover:bg-[#10152B] border border-[#8B2CFF]/20 hover:border-[#00D9FF]/45 transition-all duration-300 group shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#2563FF]/20 text-[#00D9FF] group-hover:scale-105 transition-transform border border-[#2563FF]/30">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-[#A7B0CA]">LinkedIn Profile</p>
                      <p className="text-sm font-semibold text-[#F5F7FF] group-hover:text-[#00D9FF] transition-colors">
                        linkedin.com/in/prasaddayal
                      </p>
                    </div>
                  </div>
                  <Sparkles className="w-4 h-4 text-[#A7B0CA]/60 group-hover:text-[#A855F7]" />
                </a>

                {/* GitHub Profile */}
                <a
                  href="https://github.com/PrasadDayal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-[#050817] hover:bg-[#10152B] border border-[#8B2CFF]/20 hover:border-[#8B2CFF]/50 transition-all duration-300 group shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#8B2CFF]/20 text-[#A855F7] group-hover:scale-105 transition-transform border border-[#8B2CFF]/30">
                      <Github className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-[#A7B0CA]">GitHub Repository</p>
                      <p className="text-sm font-semibold text-[#F5F7FF] group-hover:text-[#A855F7] transition-colors">
                        github.com/PrasadDayal
                      </p>
                    </div>
                  </div>
                  <Sparkles className="w-4 h-4 text-[#A7B0CA]/60 group-hover:text-[#A855F7]" />
                </a>
              </div>

              {/* Copy quick profile link button */}
              <button
                onClick={handleCopyProfile}
                className="mt-6 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold text-[#F5F7FF] bg-[#10152B] hover:bg-[#10152B]/80 border border-[#8B2CFF]/25 hover:border-[#00D9FF]/40 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#00D9FF]" />
                    <span className="text-[#00D9FF]">LinkedIn Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#A7B0CA]" />
                    <span>Copy LinkedIn URL</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick status card */}
            <div className="rounded-3xl bg-[#0A1022]/85 border border-[#8B2CFF]/20 p-6 backdrop-blur-2xl shadow-lg shadow-[#03040B]/80">
              <div className="flex items-center gap-3.5">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00D9FF] opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00D9FF]" />
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#F5F7FF]">Availability Status</h4>
                  <p className="text-xs text-[#A7B0CA] mt-0.5">
                    Open for Software Engineering opportunities & innovative tech projects.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Functional Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#0A1022]/85 border border-[#8B2CFF]/25 p-6 sm:p-8 backdrop-blur-2xl shadow-xl shadow-[#03040B]/90">
              
              {isSubmitted ? (
                <div className="py-12 text-center animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#00D9FF]/15 border border-[#00D9FF]/40 text-[#00D9FF] flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(0,217,255,0.4)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#F5F7FF] mb-2">
                    Message Dispatched!
                  </h3>
                  <p className="text-sm text-[#A7B0CA] max-w-md mx-auto mb-6">
                    Thank you, <span className="text-[#A855F7] font-semibold">{formData.name}</span>. Your dispatch has been recorded. I'll get back to you shortly!
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="px-6 py-2.5 rounded-full text-xs font-semibold bg-[#10152B] hover:bg-[#10152B]/80 border border-[#8B2CFF]/30 text-[#F5F7FF] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <h3 className="text-xl font-bold text-[#F5F7FF] mb-1">
                    Send a Message
                  </h3>
                  <p className="text-xs text-[#A7B0CA] mb-6">
                    Fill out the fields below and I'll receive your direct inquiry.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-medium text-[#F5F7FF] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className={`w-full px-4 py-2.5 rounded-xl bg-[#050817] border text-sm text-[#F5F7FF] placeholder-[#A7B0CA]/40 focus:outline-none transition-colors ${
                          errors.name
                            ? 'border-rose-500/70 focus:border-rose-500'
                            : 'border-[#8B2CFF]/25 focus:border-[#00D9FF] focus:shadow-[0_0_15px_rgba(0,217,255,0.25)]'
                        }`}
                      />
                      {errors.name && (
                        <p className="flex items-center gap-1 text-[11px] text-rose-400 mt-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-medium text-[#F5F7FF] mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@domain.com"
                        className={`w-full px-4 py-2.5 rounded-xl bg-[#050817] border text-sm text-[#F5F7FF] placeholder-[#A7B0CA]/40 focus:outline-none transition-colors ${
                          errors.email
                            ? 'border-rose-500/70 focus:border-rose-500'
                            : 'border-[#8B2CFF]/25 focus:border-[#00D9FF] focus:shadow-[0_0_15px_rgba(0,217,255,0.25)]'
                        }`}
                      />
                      {errors.email && (
                        <p className="flex items-center gap-1 text-[11px] text-rose-400 mt-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-medium text-[#F5F7FF] mb-1.5">
                      Subject *
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Project Collaboration / Tech Opportunity"
                      className={`w-full px-4 py-2.5 rounded-xl bg-[#050817] border text-sm text-[#F5F7FF] placeholder-[#A7B0CA]/40 focus:outline-none transition-colors ${
                        errors.subject
                          ? 'border-rose-500/70 focus:border-rose-500'
                          : 'border-[#8B2CFF]/25 focus:border-[#00D9FF] focus:shadow-[0_0_15px_rgba(0,217,255,0.25)]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="flex items-center gap-1 text-[11px] text-rose-400 mt-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-medium text-[#F5F7FF] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details about your requirement, question, or timeline..."
                      className={`w-full px-4 py-2.5 rounded-xl bg-[#050817] border text-sm text-[#F5F7FF] placeholder-[#A7B0CA]/40 focus:outline-none transition-colors resize-none ${
                        errors.message
                          ? 'border-rose-500/70 focus:border-rose-500'
                          : 'border-[#8B2CFF]/25 focus:border-[#00D9FF] focus:shadow-[0_0_15px_rgba(0,217,255,0.25)]'
                      }`}
                    />
                    {errors.message && (
                      <p className="flex items-center gap-1 text-[11px] text-rose-400 mt-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-400">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-sm font-semibold text-[#09090B] bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F3D078] shadow-[0_0_25px_rgba(212,175,55,0.45)] hover:shadow-[0_0_35px_rgba(243,208,120,0.5)] transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#09090B]" />
                        <span>Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Transmit Message</span>
                        <Send className="w-4 h-4 text-[#09090B]" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </SectionReveal>
      </div>
    </section>
  );
}
