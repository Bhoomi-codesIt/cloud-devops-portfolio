import React from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, BookOpen, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import { githubReposMock } from '../data/portfolioData';

export default function GithubSection() {
  return (
    <section className="py-24 relative border-t border-subtle">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-subtle text-xs font-mono text-accent-primary">
            <GithubIcon className="w-3.5 h-3.5" />
            <span>OPEN SOURCE & CODEBASES</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary tracking-tight">
            GitHub Repositories
          </h2>
          <p className="text-secondary text-base leading-relaxed">
            Explore the source code behind my cloud, DevOps, full-stack, and mobile application projects on GitHub.
          </p>
        </div>

        {/* Repos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {githubReposMock.map((repo, idx) => (
            <motion.div
              key={repo.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="arch-card p-6 rounded-2xl bg-surface/80 border border-subtle space-y-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3 border-b border-subtle pb-3">
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="w-4 h-4 text-accent-primary" />
                    <span className="font-heading font-bold text-lg text-primary">
                      {repo.name}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-background text-secondary border border-subtle">
                    Public
                  </span>
                </div>

                <p className="text-secondary text-sm leading-relaxed font-sans">
                  {repo.description}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-secondary pt-4 border-t border-subtle">
                <div className="flex items-center gap-4">
                  <span className="text-accent-primary">{repo.language}</span>

                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-accent-primary" />
                    <span>{repo.stars}</span>
                  </span>

                  <span className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5 text-secondary" />
                    <span>{repo.forks}</span>
                  </span>
                </div>

                <a
                  href={`https://github.com/Bhoomi-codesIt?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-primary hover:underline flex items-center gap-1 text-[11px]"
                >
                  <span>View Code</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
