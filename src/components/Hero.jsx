import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  ShieldCheck,
  Server,
  Cloud,
  Layers,
  Terminal,
  Cpu
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  return (
    <section id="about" className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT SIDE: Architectural Persona */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-8 text-left"
          >
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-subtle">
              <span className="w-2 h-2 rounded-full bg-accent-primary" />
              <span className="text-xs font-mono text-accent-primary font-medium tracking-wide">
                {personalInfo.badge}
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-3">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-primary tracking-tight leading-[1.1]">
                {personalInfo.name}
              </h1>
              <p className="font-heading text-xl sm:text-2xl font-medium text-accent-primary tracking-wide">
                {personalInfo.role}
              </p>
            </div>

            {/* Bio Description */}
            <p className="text-secondary text-base sm:text-lg leading-relaxed font-sans max-w-2xl">
              {personalInfo.bio}
            </p>

            {/* Action Triggers */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#deployments"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm bg-accent-primary hover:bg-accent-hover text-background transition-all group"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <button
                onClick={onOpenResume}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm bg-surface hover:bg-card text-primary border border-subtle hover:border-accent-primary/30 transition-all"
              >
                <Download className="w-4 h-4 text-accent-primary" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Clean Metrics Row */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-subtle">
              {personalInfo.metrics.map((m, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="font-heading text-2xl font-bold text-primary">
                    {m.value}
                  </div>
                  <div className="text-xs text-secondary font-sans">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

          </motion.div>

          {/* RIGHT SIDE: Minimalist Architectural Case Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="arch-card p-6 sm:p-8 rounded-2xl bg-surface/90 border border-subtle space-y-6">
              
              <div className="flex items-center justify-between border-b border-subtle pb-4">
                <div className="flex items-center gap-2.5">
                  <Terminal className="w-4 h-4 text-accent-primary" />
                  <span className="font-mono text-xs text-primary font-medium tracking-wider uppercase">
                    Architectural Summary
                  </span>
                </div>
                <span className="text-[11px] font-mono text-accent-primary bg-accent-primary/10 px-2.5 py-0.5 rounded border border-accent-primary/20">
                  Cloud & DevOps
                </span>
              </div>

              <div className="space-y-4 text-xs font-sans">
                <div className="space-y-1.5">
                  <div className="font-mono text-[11px] text-secondary uppercase">Primary Infrastructure</div>
                  <div className="text-sm font-semibold text-primary">AWS & Oracle Cloud (OCI)</div>
                  <p className="text-secondary leading-relaxed">
                    VCNs • IAM • Compute • Storage • Networking • Security Lists
                  </p>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-subtle">
                  <div className="font-mono text-[11px] text-secondary uppercase">Automation & Tooling</div>
                  <div className="text-sm font-semibold text-primary">Docker, Jenkins, Kubernetes, Linux</div>
                  <p className="text-secondary leading-relaxed">
                    Containerized application builds, automated build pipelines, and Infrastructure as Code.
                  </p>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-subtle">
                  <div className="font-mono text-[11px] text-secondary uppercase">Development Stack</div>
                  <div className="text-sm font-semibold text-primary">React, PHP, Node.js, MySQL, JavaScript, REST APIs</div>
                  <p className="text-secondary leading-relaxed">
                    Full-stack web applications, RESTful API design, and database schema architecture.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-subtle flex items-center justify-between text-xs text-secondary font-mono">
                <span>Location: India</span>
                <span className="text-accent-primary flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Always Learning
                </span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
