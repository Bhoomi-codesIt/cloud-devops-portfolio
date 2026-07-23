import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, CheckCircle2, FileText, Cloud, Shield, Server, ExternalLink } from 'lucide-react';
import { personalInfo, certifications, journeySteps } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-background/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-surface border border-subtle rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col z-10"
        >
          {/* Modal Header */}
          <div className="px-6 py-4 bg-background border-b border-subtle flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-accent-primary" />
              <h2 className="font-heading font-bold text-lg text-primary">
                Resume Preview // {personalInfo.name}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="p-2 rounded-lg bg-surface hover:bg-card text-primary border border-subtle text-xs font-mono flex items-center gap-1.5 transition-colors"
                title="Print Resume"
              >
                <Printer className="w-4 h-4 text-accent-primary" />
                <span className="hidden sm:inline">Print</span>
              </button>

              <a
                href="#download"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Simulating PDF download for Bhoomi Shivalkar's Resume.");
                }}
                className="px-3.5 py-1.5 rounded-lg bg-accent-primary hover:bg-accent-hover text-background text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>

              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-surface text-secondary hover:text-white border border-subtle"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body: Resume Document View */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-8 font-sans bg-background/60 text-sm">
            
            {/* Header Block */}
            <div className="border-b border-subtle pb-6 space-y-2">
              <h1 className="font-heading text-3xl font-bold text-primary">
                {personalInfo.name}
              </h1>
              <div className="text-sm font-semibold text-accent-primary font-mono">
                {personalInfo.role}
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-mono text-secondary pt-2">
                <span>Email: {personalInfo.email}</span>
                <span>• Location: {personalInfo.location}</span>
                <span>• Status: {personalInfo.badge}</span>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-2">
              <h3 className="font-heading font-bold text-base uppercase tracking-wider text-accent-primary">
                Executive Summary
              </h3>
              <p className="text-secondary leading-relaxed">
                {personalInfo.bio} Demonstrates high proficiency in AWS & Oracle Cloud Infrastructure (OCI), Docker container management, Jenkins CI/CD pipeline automation, Terraform IaC, PHP, and React.js.
              </p>
            </div>

            {/* Core Competencies */}
            <div className="space-y-3">
              <h3 className="font-heading font-bold text-base uppercase tracking-wider text-accent-primary">
                Core Technical Stack
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-surface border border-subtle">
                  <div className="font-bold text-primary font-mono mb-1">Cloud & Infrastructure</div>
                  <div className="text-secondary">AWS (EC2, S3, IAM, VPC), Oracle Cloud Infrastructure (OCI), Terraform, Linux CLI</div>
                </div>
                <div className="p-3 rounded-xl bg-surface border border-subtle">
                  <div className="font-bold text-primary font-mono mb-1">Containers & DevOps</div>
                  <div className="text-secondary">Docker, Kubernetes (K8s), Jenkins CI/CD, Git, GitHub Actions</div>
                </div>
                <div className="p-3 rounded-xl bg-surface border border-subtle">
                  <div className="font-bold text-primary font-mono mb-1">Full Stack Development</div>
                  <div className="text-secondary">React.js, Node.js, PHP, Python, Tailwind CSS, REST APIs</div>
                </div>
                <div className="p-3 rounded-xl bg-surface border border-subtle">
                  <div className="font-bold text-primary font-mono mb-1">Databases & Tools</div>
                  <div className="text-secondary">MySQL, MongoDB, VS Code, Bash Scripting</div>
                </div>
              </div>
            </div>

            {/* Certifications & Honors */}
            <div className="space-y-3">
              <h3 className="font-heading font-bold text-base uppercase tracking-wider text-accent-primary">
                Certifications & Achievements
              </h3>
              <ul className="space-y-2 text-xs">
                {certifications.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-accent-primary shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-primary">{c.title}</strong> — <span>{c.issuer} ({c.badge})</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Modal Footer */}
          <div className="px-6 py-4 bg-background border-t border-subtle flex items-center justify-between text-xs text-secondary">
            <span className="font-mono">Document Status: Verified & Up to Date</span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-surface hover:bg-white/10 text-primary transition-colors"
            >
              Close Window
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
