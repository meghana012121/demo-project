import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { fetchExperiences } from '../../services/api';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaCheck } from 'react-icons/fa';

export const Experience = () => {
  const { data: experiences = [], isLoading } = useQuery({
    queryKey: ['experiences'],
    queryFn: fetchExperiences,
  });

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold">
            Career Timeline & Leadership History
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2 mb-4 gradient-text">
            Work Experience
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)]">
            A track record of engineering leadership, scalable backend architectures, and high-impact UI teams.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-transparent -translate-x-1/2 hidden md:block" />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp._id || exp.role}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`relative flex flex-col md:flex-row gap-8 items-start ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Center Dot */}
                <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 w-8 h-8 rounded-full bg-[var(--bg-primary)] border-2 border-indigo-500 hidden md:flex items-center justify-center text-indigo-400 shadow-lg shadow-indigo-500/30 z-10">
                  <FaBriefcase className="text-xs" />
                </div>

                {/* Card Container */}
                <div className="w-full md:w-[calc(50%-2rem)] p-6 sm:p-8 rounded-2xl glass-card border border-[var(--border-color)] hover:border-indigo-500/40 glass-card-hover">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                      {exp.type}
                    </span>
                    <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
                      <FaCalendarAlt />
                      <span>{exp.startDate} – {exp.endDate}</span>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-1">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-indigo-400 font-medium text-sm mb-4">
                    <span>{exp.company}</span>
                    {exp.location && (
                      <>
                        <span>•</span>
                        <span className="text-[var(--text-muted)] text-xs flex items-center gap-1">
                          <FaMapMarkerAlt /> {exp.location}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Highlights Bullet List */}
                  <ul className="flex flex-col gap-2.5 mb-6 text-sm text-[var(--text-secondary)]">
                    {exp.highlights?.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5">
                        <span className="mt-1 text-indigo-400 flex-shrink-0">
                          <FaCheck className="text-xs" />
                        </span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[var(--border-color)]">
                    {exp.skillsUsed?.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-color)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
