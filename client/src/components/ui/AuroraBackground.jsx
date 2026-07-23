import React from 'react';

export const AuroraBackground = ({ children, className = '' }) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Aurora Ambient Orbital Mesh */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-1/4 -left-1/4 w-[600px] sm:w-[900px] h-[600px] sm:h-[900px] bg-gradient-to-tr from-[var(--accent-primary)]/20 via-purple-600/15 to-cyan-500/10 rounded-full blur-[140px] animate-aurora opacity-70" />
        <div className="absolute top-1/2 -right-1/4 w-[500px] sm:w-[800px] h-[500px] sm:h-[800px] bg-gradient-to-bl from-cyan-500/15 via-[var(--accent-primary)]/10 to-emerald-500/10 rounded-full blur-[160px] animate-aurora opacity-60 [animation-delay:-8s]" />
      </div>

      {/* SVG Grain Noise Overlay */}
      <div className="absolute inset-0 noise-texture pointer-events-none z-[1] opacity-50" />

      {/* Content Children */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
