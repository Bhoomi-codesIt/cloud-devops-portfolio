import React, { useState } from 'react';
import BackgroundPattern from './components/BackgroundPattern';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import JourneyTimeline from './components/JourneyTimeline';
import Deployments from './components/Deployments';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import GithubSection from './components/GithubSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-background text-primary selection:bg-accent-primary/30 selection:text-primary">
      {/* Dynamic Background Network & Mesh */}
      <BackgroundPattern />

      {/* Main Layout Content */}
      <div className="relative z-10">
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <TechStack />
        <JourneyTimeline />
        <Deployments />
        <Experience />
        <Certifications />
        <GithubSection />
        <Contact onOpenResume={() => setIsResumeOpen(true)} />
        <Footer />
      </div>

      {/* Resume Preview Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
