import React from 'react';
import { motion } from 'framer-motion';
import { Server, ExternalLink, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import { deployments } from '../data/portfolioData';

export default function Deployments() {
  return (
    <section id="deployments" className="py-24 relative border-t border-subtle">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-subtle text-xs font-mono text-accent-primary">
            <Server className="w-3.5 h-3.5" />
            <span>FEATURED PROJECTS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary tracking-tight">
            Cloud, DevOps & Software Projects
          </h2>
          <p className="text-secondary text-base leading-relaxed">
            A collection of cloud-native, full-stack, and software engineering projects showcasing hands-on experience in cloud computing, DevOps, web development, and scalable application design.
          </p>
        </div>

        {/* Deployments Case Studies Stack */}
        <div className="space-y-8">
          {deployments.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="arch-card rounded-2xl p-7 sm:p-9 bg-surface/80 border border-subtle space-y-6"
            >
              {/* Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-subtle pb-4">
                <div>
                  <div className="text-xs font-mono text-accent-primary uppercase tracking-wider mb-1">
                    {item.category}
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-primary">
                    {item.name}
                  </h3>
                </div>

                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono bg-background hover:bg-card text-primary border border-subtle hover:border-accent-primary/30 transition-all"
                >
                  <GithubIcon className="w-4 h-4 text-accent-primary" />
                  <span>Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-secondary" />
                </a>
              </div>

              {/* Description */}
              <p className="text-secondary text-base leading-relaxed font-sans max-w-4xl">
                {item.description}
              </p>

              {/* Architecture Breakdown */}
              <div className="p-5 rounded-xl bg-background/90 border border-subtle space-y-3">
                <div className="text-xs font-mono text-accent-primary font-medium uppercase tracking-wider">
                  Infrastructure Architecture Workflow:
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-secondary font-sans">
                  {item.architecture.map((step, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-accent-primary mt-0.5">•</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {item.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1 rounded-md text-xs font-mono bg-background text-primary border border-subtle"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
