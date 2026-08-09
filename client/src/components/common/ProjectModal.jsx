import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { FaTimes, FaExternalLinkAlt, FaGithub, FaLayerGroup, FaStar, FaEye } from 'react-icons/fa';

export const ProjectModal = () => {
  const { selectedProject, isProjectModalOpen, closeProjectModal } = usePortfolioStore();

  if (!isProjectModalOpen || !selectedProject) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeProjectModal}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-3xl glass-card border border-[var(--border-color)] rounded-3xl overflow-hidden shadow-2xl z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Header Bar */}
          <div className="p-6 border-b border-[var(--border-color)] flex items-center justify-between bg-[var(--bg-primary)]/50">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                {selectedProject.category}
              </span>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">{selectedProject.title}</h3>
            </div>
            <button
              onClick={closeProjectModal}
              className="p-2 rounded-full glass-card hover:bg-rose-500/20 hover:text-rose-400 text-[var(--text-secondary)] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <FaTimes className="text-lg" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 overflow-y-auto flex-1 flex flex-col gap-6">
            {/* Project Image Banner */}
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-[var(--border-color)]">
              <img
                src={selectedProject.thumbnail?.url}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Tagline */}
            <div>
              <h4 className="text-sm font-mono text-indigo-400 uppercase tracking-wider mb-1">Architecture Summary</h4>
              <p className="text-lg font-medium text-[var(--text-primary)]">{selectedProject.tagline}</p>
            </div>

            {/* Detailed Case Study Markdown */}
            <div>
              <h4 className="text-sm font-mono text-[var(--text-muted)] uppercase tracking-wider mb-2">Technical Case Study</h4>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
                {selectedProject.description}
              </p>
            </div>

            {/* Tech Stack List */}
            <div>
              <h4 className="text-sm font-mono text-[var(--text-muted)] uppercase tracking-wider mb-3">Technologies Leveraged</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack?.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Metrics */}
            <div className="flex items-center gap-6 p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs font-mono text-[var(--text-secondary)]">
              <span className="flex items-center gap-2">
                <FaEye className="text-indigo-400" /> Views: {selectedProject.metrics?.views || 1000}+
              </span>
              <span className="flex items-center gap-2">
                <FaStar className="text-amber-400" /> Stars: {selectedProject.metrics?.stars || 150}
              </span>
            </div>
          </div>

          {/* Modal Footer Links */}
          <div className="p-6 border-t border-[var(--border-color)] bg-[var(--bg-primary)]/50 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl glass-card text-sm font-medium text-[var(--text-primary)] hover:border-indigo-500/40 flex items-center gap-2 transition-all"
                >
                  <FaGithub /> GitHub Code
                </a>
              )}
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold flex items-center gap-2 transition-all shadow-lg shadow-indigo-500/20"
                >
                  <FaExternalLinkAlt className="text-xs" /> Live Application
                </a>
              )}
            </div>
            <button
              onClick={closeProjectModal}
              className="text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Press ESC or click outside to dismiss
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
