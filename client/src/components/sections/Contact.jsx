import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { submitContactMessage } from '../../services/api';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaSpinner, FaCheckCircle, FaCalendarCheck } from 'react-icons/fa';

export const Contact = () => {
  const { triggerSuccessToast } = usePortfolioStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setStatusMessage(null);
    try {
      const res = await submitContactMessage(data);
      if (res.success) {
        triggerSuccessToast();
        setStatusMessage({ type: 'success', text: res.message || 'Message delivered successfully!' });
        reset();
      } else {
        setStatusMessage({ type: 'error', text: res.message || 'Failed to dispatch message.' });
      }
    } catch (err) {
      setStatusMessage({ type: 'error', text: 'Network connection issue. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold">
            Let's Build Something Great Together
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2 mb-4 gradient-text">
            Get In Touch
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)]">
            Interested in hiring me for a Software Engineering Internship, full-time junior role, or open-source collaboration? Send me a message!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          {/* Left Column: Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="p-8 rounded-2xl glass-card border border-[var(--border-color)] flex flex-col gap-6">
              <h3 className="text-2xl font-bold text-[var(--text-primary)]">Contact Information</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                I am currently seeking Software Engineering Internships and Entry-Level Full-Stack opportunities.
              </p>

              <div className="flex flex-col gap-5 pt-2">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-lg">
                    <FaEnvelope />
                  </div>
                  <div>
                    <span className="text-xs text-[var(--text-muted)] font-mono uppercase block">Direct Email</span>
                    <a
                      href="mailto:contact@developerportfolio.com"
                      className="text-base font-semibold text-[var(--text-primary)] hover:text-indigo-400 transition-colors"
                    >
                      contact@developerportfolio.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-lg">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <span className="text-xs text-[var(--text-muted)] font-mono uppercase block">Location</span>
                    <span className="text-base font-semibold text-[var(--text-primary)]">
                      San Francisco, CA / Remote Worldwide
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-lg">
                    <FaCalendarCheck />
                  </div>
                  <div>
                    <span className="text-xs text-[var(--text-muted)] font-mono uppercase block">Response Window</span>
                    <span className="text-base font-semibold text-emerald-400">
                      Within 12 Hours guaranteed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: React Hook Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 p-8 rounded-2xl glass-card border border-[var(--border-color)]"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono text-[var(--text-secondary)] uppercase">
                    Your Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Jane Doe"
                    {...register('name', { required: 'Name is required' })}
                    className="px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-primary)] focus:outline-none focus:border-indigo-500 transition-colors text-sm"
                  />
                  {errors.name && <span className="text-xs text-rose-400">{errors.name.message}</span>}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono text-[var(--text-secondary)] uppercase">
                    Your Email <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="jane@company.com"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' },
                    })}
                    className="px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-primary)] focus:outline-none focus:border-indigo-500 transition-colors text-sm"
                  />
                  {errors.email && <span className="text-xs text-rose-400">{errors.email.message}</span>}
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono text-[var(--text-secondary)] uppercase">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="System Architecture / Staff Role Engagement"
                  {...register('subject')}
                  className="px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-primary)] focus:outline-none focus:border-indigo-500 transition-colors text-sm"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono text-[var(--text-secondary)] uppercase">
                  Project Details / Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  rows={5}
                  placeholder="Outline your project scope, engineering objectives, or hiring timeline..."
                  {...register('message', { required: 'Message cannot be empty' })}
                  className="px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-primary)] focus:outline-none focus:border-indigo-500 transition-colors text-sm resize-none"
                />
                {errors.message && <span className="text-xs text-rose-400">{errors.message.message}</span>}
              </div>

              {/* Status Alert Message */}
              {statusMessage && (
                <div
                  className={`p-4 rounded-xl text-sm font-medium flex items-center gap-3 ${
                    statusMessage.type === 'success'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  }`}
                >
                  <FaCheckCircle />
                  <span>{statusMessage.text}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-600 to-indigo-700 text-white font-semibold text-base shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <FaSpinner className="animate-spin text-lg" />
                    <span>Transmitting Payload...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <FaPaperPlane className="text-sm" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
