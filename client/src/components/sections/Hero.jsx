import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { FaArrowRight, FaDownload, FaGithub, FaLinkedin, FaRocket, FaCheckCircle } from 'react-icons/fa';
import { SiReact, SiNodedotjs, SiMongodb, SiTailwindcss, SiExpress, SiJavascript } from 'react-icons/si';
import profileImage from '../../assets/meghana.png';

export const Hero = () => {
  const heroRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(glowRef.current, {
        scale: 1.25,
        opacity: 0.8,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Background Animated Glow Orb */}
      <div
        ref={glowRef}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/15 to-cyan-500/10 rounded-full blur-[140px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="relative inline-flex items-center justify-center p-2 rounded-full bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-cyan-500/20 border border-[var(--border-color)] shadow-2xl shadow-indigo-500/10">
            <img
              src={profileImage}
              alt="Profile"
              className="h-32 w-32 sm:h-40 sm:w-40 rounded-full object-cover ring-4 ring-white/10"
            />
          </div>
        </motion.div>

        {/* Availability Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-mono mb-8 shadow-lg shadow-emerald-500/10"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span>Available for Internships & Entry-Level Roles</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.1] mb-6 max-w-5xl"
        >
          Crafting <span className="gradient-text-vivid">High-Scale</span> Web Systems & Pixel-Perfect UI
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl md:text-2xl text-[var(--text-secondary)] max-w-3xl mb-10 font-normal leading-relaxed"
        >
          I’m a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I’m currently developing my skills in <span className="text-[var(--text-primary)] font-medium">React 19</span>,{' '}
          <span className="text-[var(--text-primary)] font-medium">Node.js</span>, <span className="text-[var(--text-primary)] font-medium">Python</span>,{' '}
          <span className="text-[var(--text-primary)] font-medium">MongoDB</span>, and modern web animations with GSAP & Lenis.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <a
            href="#projects"
            className="group px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-600 to-indigo-700 text-white font-semibold text-base shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 flex items-center gap-3"
          >
            <span>Explore Work</span>
            <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
          </a>
          <a
            href="#contact"
            className="px-7 py-3.5 rounded-xl glass-card text-[var(--text-primary)] hover:border-indigo-500/40 font-semibold text-base hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 flex items-center gap-2"
          >
            <FaRocket className="text-indigo-400" />
            <span>Contact Me</span>
          </a>
        </motion.div>

        {/* Tech Stack Floating Badges */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="w-full max-w-4xl pt-8 border-t border-[var(--border-color)] flex flex-col items-center gap-4"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
            Core Production Ecosystem
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-sm font-medium">
            {[
              { name: 'React 19', color: 'text-cyan-400' },
              { name: 'Node.js', color: 'text-emerald-400' },
              { name: 'Express.js', color: 'text-gray-300' },
              { name: 'MongoDB', color: 'text-emerald-500' },
              { name: 'TailwindCSS', color: 'text-cyan-300' },
              { name: 'GSAP & Lenis', color: 'text-amber-400' },
              { name: 'Framer Motion', color: 'text-purple-400' },
            ].map((tech) => (
              <div
                key={tech.name}
                className="px-3.5 py-1.5 rounded-lg glass-card text-[var(--text-secondary)] border border-[var(--border-color)] flex items-center gap-2 hover:border-indigo-500/30 transition-all duration-200"
              >
                <FaCheckCircle className={`${tech.color} text-xs`} />
                <span className="text-xs sm:text-sm">{tech.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
