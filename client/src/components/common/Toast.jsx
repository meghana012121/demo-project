import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { FaCheckCircle, FaTimes } from 'react-icons/fa';

export const Toast = () => {
  const { contactSuccessToast } = usePortfolioStore();

  return (
    <AnimatePresence>
      {contactSuccessToast && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-8 right-8 z-50 p-4 rounded-2xl glass-card border border-emerald-500/30 text-emerald-400 shadow-2xl flex items-center gap-3 backdrop-blur-xl bg-emerald-950/40"
        >
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
            <FaCheckCircle className="text-lg" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Payload Received!</h4>
            <p className="text-xs text-emerald-300">Your message has been safely transmitted.</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
