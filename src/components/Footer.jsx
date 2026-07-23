import React from 'react';
import { Terminal, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-background border-t border-subtle text-xs text-secondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-subtle">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-surface border border-subtle flex items-center justify-center text-accent-primary">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <span className="font-heading font-bold text-base text-primary block">
                {personalInfo.name}
              </span>
              <span className="text-xs text-secondary">
                Cloud & DevOps Engineering Portfolio
              </span>
            </div>
          </div>

          <button
            onClick={scrollToTop}
            className="px-4 py-2 rounded-lg bg-surface border border-subtle text-primary hover:border-accent-primary/40 transition-all flex items-center gap-2 text-xs font-mono"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-accent-primary" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-secondary">
            © {new Date().getFullYear()} Bhoomi Shivalkar. Engineered with React, Vite, and Tailwind CSS.
          </div>
          <div className="font-mono text-accent-primary">
            AWS & OCI Cloud Infrastructure
          </div>
        </div>

      </div>
    </footer>
  );
}
