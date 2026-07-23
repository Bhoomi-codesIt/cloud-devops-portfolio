import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Cpu, Code, Database, Layers } from 'lucide-react';
import { techMatrix } from '../data/portfolioData';

const iconMap = {
  Cloud: Cloud,
  Cpu: Cpu,
  Code: Code,
  Database: Database
};

export default function TechStack() {
  return (
    <section id="tech" className="py-24 relative border-t border-subtle">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-subtle text-xs font-mono text-accent-primary">
            <Layers className="w-3.5 h-3.5" />
            <span>ARCHITECTURE & STACK</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary tracking-tight">
            Technical Expertise
          </h2>
          <p className="text-secondary text-base leading-relaxed">
            A growing toolkit of cloud platforms, DevOps technologies, programming languages, and development frameworks I'm actively building expertise in.
          </p>
        </div>

        {/* Uncrowded Tech Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {techMatrix.map((group, idx) => {
            const IconComp = iconMap[group.icon] || Cloud;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="arch-card rounded-2xl p-7 bg-surface/80 border border-subtle space-y-6"
              >
                {/* Header */}
                <div className="space-y-1.5 border-b border-subtle pb-4">
                  <h3 className="font-heading font-bold text-xl text-primary flex items-center justify-between">
                    <span>{group.category}</span>
                  </h3>
                  <p className="text-xs text-secondary leading-relaxed">
                    {group.description}
                  </p>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  {group.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1">
                      <div className="text-sm font-semibold text-primary">
                        {skill.name}
                      </div>
                      <p className="text-xs text-secondary leading-relaxed">
                        {skill.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
