import React, { useState } from 'react';
import { Mail, FileText, Send, Check, MessageSquare, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Contact({ onOpenResume }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 relative border-t border-subtle">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="arch-card rounded-3xl p-8 sm:p-12 bg-surface/90 border border-subtle shadow-2xl relative overflow-hidden">
          
          {/* Header */}
          <div className="max-w-3xl space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background border border-subtle text-xs font-mono text-accent-primary">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>GET IN TOUCH</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary tracking-tight">
              Let's Build Something Together
            </h2>
            <p className="text-secondary text-base leading-relaxed font-sans">
              Available for full-time Cloud & DevOps engineering roles, internship opportunities, and technical collaborations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Direct Contact Cards */}
            <div className="lg:col-span-5 space-y-4">
              <button
                onClick={copyEmailToClipboard}
                className="w-full p-4 rounded-2xl bg-background border border-subtle hover:border-accent-primary/40 transition-all flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-surface border border-subtle text-accent-primary">
                    {copiedEmail ? <Check className="w-5 h-5 text-accent-primary" /> : <Mail className="w-5 h-5" />}
                  </div>
                  <div>
                    <div className="text-xs text-secondary">Direct Email</div>
                    <div className="text-sm font-semibold text-primary font-mono">
                      {copiedEmail ? 'Copied to Clipboard!' : personalInfo.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-secondary group-hover:text-accent-primary transition-colors" />
              </button>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-4 rounded-2xl bg-background border border-subtle hover:border-accent-primary/40 transition-all flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-surface border border-subtle text-accent-primary">
                    <LinkedinIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-secondary">LinkedIn</div>
                    <div className="text-sm font-semibold text-primary font-mono">Bhoomi Shivalkar</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-secondary group-hover:text-accent-primary transition-colors" />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-4 rounded-2xl bg-background border border-subtle hover:border-accent-primary/40 transition-all flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-surface border border-subtle text-accent-primary">
                    <GithubIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-secondary">GitHub</div>
                    <div className="text-sm font-semibold text-primary font-mono">Repositories</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-secondary group-hover:text-accent-primary transition-colors" />
              </a>

              <button
                onClick={onOpenResume}
                className="w-full p-4 rounded-2xl bg-background border border-subtle hover:border-accent-primary/40 transition-all flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-surface border border-subtle text-accent-primary">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-secondary">Resume</div>
                    <div className="text-sm font-semibold text-primary font-mono">Download PDF</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-secondary group-hover:text-accent-primary transition-colors" />
              </button>
            </div>

            {/* Direct Form */}
            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-8 rounded-2xl bg-background/90 border border-subtle">
                <div className="text-base font-semibold text-primary font-heading mb-2">
                  Send a Message
                </div>

                <div>
                  <label className="block text-xs font-mono text-secondary mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Rivera"
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-subtle focus:border-accent-primary text-sm text-primary focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-secondary mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-subtle focus:border-accent-primary text-sm text-primary focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-secondary mb-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Discuss a role, cloud project, or engineering initiative..."
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-subtle focus:border-accent-primary text-sm text-primary focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-semibold text-sm bg-accent-primary hover:bg-accent-hover text-background transition-all flex items-center justify-center gap-2"
                >
                  {submitted ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Message Dispatched</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
