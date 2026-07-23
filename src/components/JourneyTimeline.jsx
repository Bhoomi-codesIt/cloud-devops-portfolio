import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Check } from 'lucide-react';
import { journeySteps } from '../data/portfolioData';

export default function JourneyTimeline() {
  return (
    <section id="journey" className="py-24 relative border-t border-subtle">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="max-w-3xl space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-subtle text-xs font-mono text-accent-primary">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>LEARNING JOURNEY</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary tracking-tight">
            Engineering Journey
          </h2>
          <p className="text-secondary text-base leading-relaxed">
            A step-by-step journey of exploring web development, backend systems, cloud computing, and DevOps through hands-on projects and continuous learning.
          </p>
        </div>

        {/* Timeline List */}
        <div className="relative border-l border-subtle ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
          {journeySteps.map((step, idx) => (
            <motion.div
              key={step.stage}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Marker Node */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-background border-2 border-accent-primary flex items-center justify-center text-accent-primary">
                <span className="w-2 h-2 rounded-full bg-accent-primary" />
              </div>

              {/* Card Container */}
              <div className="arch-card p-6 sm:p-8 rounded-2xl bg-surface/80 border border-subtle space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-subtle pb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-accent-primary px-2 py-0.5 rounded bg-accent-primary/10 border border-accent-primary/20">
                      PHASE {step.stage}
                    </span>
                    <h3 className="font-heading font-bold text-xl text-primary">
                      {step.title}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-secondary">
                    {step.subtitle}
                  </span>
                </div>

                <p className="text-secondary text-sm leading-relaxed font-sans">
                  {step.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {step.highlights.map((h, hIdx) => (
                    <span
                      key={hIdx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-background text-primary border border-subtle"
                    >
                      <Check className="w-3.5 h-3.5 text-accent-primary" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
