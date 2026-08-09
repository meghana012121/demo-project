import React from 'react';
import { motion } from 'framer-motion';
import { FaServer, FaCode, FaMobileAlt, FaLayerGroup, FaShieldAlt, FaBolt } from 'react-icons/fa';

const stats = [
  { label: 'Degree Status', value: 'CS Student' },
  { label: 'Projects Built', value: '15+' },
  { label: 'Core Tech Stack', value: 'MERN' },
  { label: 'Goal', value: 'SWE Intern' },
];

const pillars = [
  {
    icon: FaServer,
    title: 'Scalable Architecture',
    desc: 'Designing resilient microservices and sharded database clusters capable of high-concurrency event processing.',
  },
  {
    icon: FaCode,
    title: 'Modern Frontend Engineering',
    desc: 'Leveraging React 19, Vite, and Zustand for state-driven responsive application frontends.',
  },
  {
    icon: FaBolt,
    title: 'Fluid Motion & Animation',
    desc: 'Crafting 60fps GPU-accelerated micro-interactions with GSAP ScrollTrigger and Lenis smooth scroll.',
  },
  {
    icon: FaShieldAlt,
    title: 'Production Reliability',
    desc: 'Enforcing zero-downtime deployment pipelines, strict CORS/Helmet security standards, and full unit coverage.',
  },
];

export const About = () => {
  return (
    <section id="about" className="py-24 relative bg-[var(--bg-secondary)]/50 border-y border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold">
            Developer Bio & Aspirations
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2 mb-4 gradient-text">
            About Me
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)]">
            I am a Computer Science in AI&MLstudent dedicated to building high-performance web applications and mastering modern full-stack software engineering.
          </p>
        </div>

        {/* Top Grid: Bio Paragraphs + Metric Counters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Bridging Academic CS Foundations with Production Full-Stack Development
            </h3>
            <p className="text-[var(--text-secondary)] leading-relaxed text-base sm:text-lg">
              As a Computer Science student, I specialize in building full-stack web applications using React 19, Node.js, Python, AI&ML and MongoDB. I focus on clean software architecture, database design, REST API security, and responsive UI engineering.
            </p>
            <p className="text-[var(--text-secondary)] leading-relaxed text-base sm:text-lg">
              I am actively seeking Software Engineering internships and entry-level full-stack roles where I can contribute to impactful software projects while continuing to expand my technical craftsmanship.
            </p>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-6 rounded-2xl glass-card border border-[var(--border-color)] text-center flex flex-col justify-center items-center hover:border-indigo-500/30 transition-all duration-300 shadow-lg"
              >
                <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 mb-1">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-[var(--text-secondary)] font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-2xl glass-card border border-[var(--border-color)] hover:border-indigo-500/30 glass-card-hover flex flex-col gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-xl">
                  <Icon />
                </div>
                <h4 className="text-lg font-bold text-[var(--text-primary)]">{pillar.title}</h4>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{pillar.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
