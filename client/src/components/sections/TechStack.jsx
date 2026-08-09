import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { fetchSkills } from '../../services/api';
import { FaCode, FaServer, FaDatabase, FaTools, FaLayerGroup, FaCheckCircle } from 'react-icons/fa';

const skillCategories = [
  'All',
  'Frontend',
  'Backend',
  'Database & Cloud',
  'DevOps & Tools',
  'Architecture & Design',
];

export const TechStack = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const { data: skills = [], isLoading } = useQuery({
    queryKey: ['skills'],
    queryFn: fetchSkills,
  });

  const filteredSkills = skills.filter((skill) =>
    selectedCategory === 'All' ? true : skill.category === selectedCategory
  );

  return (
    <section id="tech-stack" className="py-24 relative bg-[var(--bg-secondary)]/50 border-y border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold">
            Full-Stack Technology Ecosystem
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2 mb-4 gradient-text">
            Tech Stack & Skills
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)]">
            A comprehensive overview of languages, frameworks, databases, and architectural methodologies I use daily.
          </p>
        </div>

        {/* Skill Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {skillCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'glass-card text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill._id || skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="p-6 rounded-2xl glass-card border border-[var(--border-color)] hover:border-indigo-500/30 glass-card-hover flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-lg font-bold">
                  <FaCheckCircle />
                </div>
                <span className="text-xs font-mono text-[var(--text-muted)]">{skill.category}</span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">{skill.name}</h3>
                
                {/* Proficiency Bar */}
                <div className="w-full bg-[var(--border-color)] h-2 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"
                  />
                </div>
                <div className="flex justify-between items-center mt-2 text-xs font-mono text-[var(--text-muted)]">
                  <span>Proficiency</span>
                  <span className="text-indigo-400 font-semibold">{skill.proficiency}%</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
