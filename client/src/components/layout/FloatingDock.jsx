import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useThemeStore, accentPresets } from '../../store/useThemeStore';
import { FaSun, FaMoon, FaCode, FaGithub, FaLinkedin, FaPalette, FaArrowUp, FaEnvelope } from 'react-icons/fa';

export const FloatingDock = () => {
  const { theme, toggleTheme, accent, setAccent } = useThemeStore();
  const [showAccentPicker, setShowAccentPicker] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center">
      {/* Accent Picker Popup */}
      <AnimatePresence>
        {showAccentPicker && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="mb-3 p-3 rounded-2xl glass-card-v2 flex items-center gap-2 border border-[var(--border-color)] shadow-2xl backdrop-blur-2xl"
          >
            {Object.entries(accentPresets).map(([key, data]) => (
              <button
                key={key}
                onClick={() => {
                  setAccent(key);
                  setShowAccentPicker(false);
                }}
                className={`w-7 h-7 rounded-full transition-transform duration-200 cursor-pointer flex items-center justify-center ${
                  accent === key ? 'scale-125 ring-2 ring-white shadow-lg' : 'hover:scale-110 opacity-80'
                }`}
                style={{ backgroundColor: data.primary }}
                title={data.name}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Capsule Dock */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="px-4 py-2.5 rounded-full glass-card-v2 border border-[var(--border-color)] flex items-center gap-3 shadow-2xl backdrop-blur-2xl bg-[var(--bg-card)]/80"
      >
        {/* Accent Selector */}
        <button
          onClick={() => setShowAccentPicker(!showAccentPicker)}
          aria-label="Change Accent Color"
          className="p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--accent-primary)]/10 transition-all cursor-pointer"
        >
          <FaPalette className="text-base" />
        </button>

        <div className="w-[1px] h-4 bg-[var(--border-color)]" />

        {/* Dark/Light Theme Toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle Dark Light Mode"
          className="p-2 rounded-full text-[var(--text-secondary)] hover:text-amber-400 hover:bg-amber-400/10 transition-all cursor-pointer"
        >
          {theme === 'dark' ? <FaSun className="text-base text-amber-400" /> : <FaMoon className="text-base text-indigo-500" />}
        </button>

        <div className="w-[1px] h-4 bg-[var(--border-color)]" />

        {/* Social Icons */}
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub Repository"
          className="p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--border-color)] transition-all"
        >
          <FaGithub className="text-base" />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn Profile"
          className="p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--border-color)] transition-all"
        >
          <FaLinkedin className="text-base" />
        </a>
        <a
          href="#contact"
          aria-label="Contact Section"
          className="p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--accent-primary)]/10 transition-all"
        >
          <FaEnvelope className="text-base" />
        </a>

        <div className="w-[1px] h-4 bg-[var(--border-color)]" />

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          aria-label="Scroll Back to Top"
          className="p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--border-color)] transition-all cursor-pointer"
        >
          <FaArrowUp className="text-xs" />
        </button>
      </motion.div>
    </div>
  );
};
