import React from 'react';
import { FaCode, FaGithub, FaLinkedin, FaTwitter, FaArrowUp } from 'react-icons/fa';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--bg-primary)] border-t border-[var(--border-color)] py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <a href="#" className="flex items-center gap-2 font-bold text-xl tracking-tight gradient-text">
              <FaCode className="text-indigo-400" /> DevPortfolio<span className="text-indigo-500">.</span>
            </a>
            <p className="text-xs text-[var(--text-muted)] max-w-sm text-center md:text-left">
              Engineered with React 19, Vite, TailwindCSS, GSAP, Framer Motion, Lenis, Node.js, Express, and MongoDB.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-card text-[var(--text-secondary)] hover:text-indigo-400 transition-colors"
              aria-label="GitHub Profile"
            >
              <FaGithub className="text-lg" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-card text-[var(--text-secondary)] hover:text-indigo-400 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin className="text-lg" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-card text-[var(--text-secondary)] hover:text-indigo-400 transition-colors"
              aria-label="Twitter Profile"
            >
              <FaTwitter className="text-lg" />
            </a>
          </div>

          {/* Scroll Back To Top Button */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl glass-card text-[var(--text-secondary)] hover:text-indigo-400 hover:border-indigo-500/30 transition-all cursor-pointer flex items-center gap-2 text-xs font-mono"
            aria-label="Scroll to top"
          >
            <span>Back to top</span>
            <FaArrowUp />
          </button>
        </div>

        <div className="mt-8 pt-8 border-t border-[var(--border-color)] text-center text-xs text-[var(--text-muted)] font-mono">
          © {new Date().getFullYear()} Student Developer Portfolio. All rights reserved. WCAG 2.1 AA Compliant.
        </div>
      </div>
    </footer>
  );
};
