import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Check } from 'lucide-react';
import { certifications } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative border-t border-subtle">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-subtle text-xs font-mono text-accent-primary">
            <Award className="w-3.5 h-3.5" />
            <span>CREDENTIALS & ACHIEVEMENTS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary tracking-tight">
            Certifications & Achievements
          </h2>
          <p className="text-secondary text-base leading-relaxed">
            Professional certifications, technical training, and competitive achievements demonstrating continuous learning in cloud computing, cybersecurity, and software engineering.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="arch-card rounded-2xl p-7 bg-surface/80 border border-subtle space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-subtle pb-4">
                  <div>
                    <span className="text-xs font-mono text-accent-primary uppercase tracking-wider block mb-1">
                      {cert.issuer}
                    </span>
                    <h3 className="font-heading font-bold text-xl text-primary leading-snug">
                      {cert.title}
                    </h3>
                  </div>

                  <span className="px-2.5 py-1 rounded bg-accent-primary/10 border border-accent-primary/20 text-accent-primary text-xs font-mono shrink-0">
                    {cert.badge}
                  </span>
                </div>

                <p className="text-secondary text-sm leading-relaxed font-sans">
                  {cert.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {cert.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-background text-primary border border-subtle"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-subtle flex items-center justify-between text-xs font-mono text-secondary">
                <span>Status: <strong className="text-accent-primary font-normal">Verified</strong></span>
                <span className="text-accent-primary flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Credential Active
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
