import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Check } from 'lucide-react';
import { experienceList } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative border-t border-subtle">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-subtle text-xs font-mono text-accent-primary">
            <Briefcase className="w-3.5 h-3.5" />
            <span>ENGINEERING LOGS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary tracking-tight">
            Professional Experience
          </h2>
          <p className="text-secondary text-base leading-relaxed">
            A timeline of internships, technical leadership, and hands-on experience that shaped my engineering journey.
          </p>
        </div>

        {/* Experience Timeline List */}
        <div className="relative border-l border-subtle ml-4 sm:ml-8 space-y-10 pl-6 sm:pl-10">
          {experienceList.map((exp, idx) => (
            <motion.div
              key={idx}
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
                
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-subtle pb-3">
                  <div>
                    <h3 className="font-heading font-bold text-xl text-primary">
                      {exp.role}
                    </h3>
                    <div className="text-xs font-mono text-accent-primary pt-0.5">
                      {exp.company}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono text-secondary">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-accent-primary" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-accent-primary" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-secondary text-sm leading-relaxed">
                  {exp.summary}
                </p>

                {/* Key Points */}
                <ul className="space-y-2 border-t border-subtle pt-3">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 text-xs text-primary leading-relaxed">
                      <Check className="w-4 h-4 text-accent-primary shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
