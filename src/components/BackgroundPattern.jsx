import React from 'react';
import { motion } from 'framer-motion';

export default function BackgroundPattern() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Dark Graphite Base */}
      <div className="absolute inset-0 bg-background" />

      {/* Very Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-subtle-grid opacity-80" />

      {/* Warm Cream Soft Blurred Ambient Glow */}
      <motion.div
        animate={{
          x: [0, 20, -15, 0],
          y: [0, -30, 15, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-[10%] left-[20%] w-[600px] h-[600px] rounded-full bg-accent-primary/[0.025] blur-[160px]"
      />

      <motion.div
        animate={{
          x: [0, -30, 20, 0],
          y: [0, 25, -25, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[50%] right-[15%] w-[550px] h-[550px] rounded-full bg-accent-hover/[0.02] blur-[180px]"
      />

      {/* Soft Vignette Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-background)_90%)]" />
    </div>
  );
}
