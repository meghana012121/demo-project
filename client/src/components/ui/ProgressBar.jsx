import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--accent-primary)] via-purple-500 to-cyan-400 origin-left z-50 shadow-md shadow-[var(--glow-color)]"
      style={{ scaleX }}
    />
  );
};
