import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchProjects, likeProjectApi } from '../../services/api';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { SpotlightCard } from '../ui/SpotlightCard';
import { FaExternalLinkAlt, FaGithub, FaHeart, FaArrowRight } from 'react-icons/fa';

const categories = ['All', 'Fullstack Web App', 'System Architecture', 'Cloud & AI', 'Open Source'];

export const Projects = () => {
  const { activeCategory, setActiveCategory, openProjectModal } = usePortfolioStore();
  const [likesMap, setLikesMap] = useState({});

  const { data: projects = [], isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: fetchProjects,
  });

  const filteredProjects = projects.filter((project) =>
    activeCategory === 'All' ? true : project.category === activeCategory
  );

  const handleLike = async (e, slug, initialLikes) => {
    e.stopPropagation();
    const currentLikes = likesMap[slug] || initialLikes || 0;
    setLikesMap((prev) => ({ ...prev, [slug]: currentLikes + 1 }));
    await likeProjectApi(slug);
  };

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
            Featured Portfolio & Architecture Case Studies
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2 mb-4 gradient-text">
            Featured Projects
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)]">
            Explore web applications built with React 19, Node.js, Express, MongoDB, and modern motion engines.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[var(--accent-primary)] text-white shadow-lg shadow-[var(--glow-color)] scale-105'
                  : 'glass-card-v2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)]/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-96 rounded-2xl glass-card-v2 animate-pulse" />
            ))}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project._id || project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                >
                  <SpotlightCard
                    onClick={() => openProjectModal(project)}
                    className="group cursor-pointer flex flex-col justify-between h-full"
                  >
                    {/* Thumbnail Image */}
                    <div className="relative aspect-video overflow-hidden bg-black/40">
                      <img
                        src={project.thumbnail?.url}
                        alt={project.thumbnail?.alt || project.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface-primary)] via-transparent to-transparent opacity-80" />

                      {/* Category Tag */}
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-mono font-medium bg-black/60 backdrop-blur-md text-[var(--accent-primary)] border border-white/10">
                        {project.category}
                      </span>

                      {/* Quick Reaction Stats */}
                      <div className="absolute top-4 right-4 flex items-center gap-2">
                        <button
                          onClick={(e) => handleLike(e, project.slug, project.metrics?.likes)}
                          className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-black/60 backdrop-blur-md text-rose-300 border border-white/10 flex items-center gap-1.5 hover:bg-rose-500/20 transition-colors"
                        >
                          <FaHeart className="text-rose-400" />
                          <span>{likesMap[project.slug] ?? project.metrics?.likes ?? 0}</span>
                        </button>
                      </div>
                    </div>

                    {/* Content Container */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors mb-2">
                          {project.title}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] line-clamp-2 mb-4 leading-relaxed">
                          {project.tagline}
                        </p>
                      </div>

                      {/* Tech Badges */}
                      <div>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.techStack?.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md text-xs font-mono bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Footer Actions */}
                        <div className="flex items-center justify-between pt-4 border-t border-[var(--border-color)] text-xs text-[var(--text-secondary)]">
                          <span className="font-semibold text-[var(--accent-primary)] flex items-center gap-1 group-hover:gap-2 transition-all">
                            View Case Study <FaArrowRight />
                          </span>
                          <div className="flex items-center gap-3">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="p-2 rounded-lg glass-card-v2 hover:text-[var(--accent-primary)] transition-colors"
                                aria-label="GitHub Repository"
                              >
                                <FaGithub className="text-sm" />
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="p-2 rounded-lg glass-card-v2 hover:text-[var(--accent-primary)] transition-colors"
                                aria-label="Live Demo"
                              >
                                <FaExternalLinkAlt className="text-xs" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
};
