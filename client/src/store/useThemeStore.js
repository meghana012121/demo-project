import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const accentPresets = {
  indigo: { primary: '#6366f1', hover: '#4f46e5', glow: 'rgba(99, 102, 241, 0.25)', name: 'Hyper Indigo' },
  cyan: { primary: '#06b6d4', hover: '#0891b2', glow: 'rgba(6, 182, 212, 0.25)', name: 'Cyber Cyan' },
  emerald: { primary: '#10b981', hover: '#059669', glow: 'rgba(16, 185, 129, 0.25)', name: 'Electric Emerald' },
  violet: { primary: '#8b5cf6', hover: '#7c3aed', glow: 'rgba(139, 92, 246, 0.25)', name: 'Cosmic Violet' },
  rose: { primary: '#f43f5e', hover: '#e11d48', glow: 'rgba(244, 63, 94, 0.25)', name: 'Neon Rose' },
  amber: { primary: '#f59e0b', hover: '#d97706', glow: 'rgba(245, 158, 11, 0.25)', name: 'Solar Amber' },
};

const applyCssTokens = (theme, accentKey) => {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;

  // Apply theme class
  if (theme === 'dark') {
    root.classList.add('dark');
    root.classList.remove('light');
  } else {
    root.classList.add('light');
    root.classList.remove('dark');
  }

  // Apply accent variables
  const accent = accentPresets[accentKey] || accentPresets.indigo;
  root.style.setProperty('--accent-primary', accent.primary);
  root.style.setProperty('--accent-hover', accent.hover);
  root.style.setProperty('--glow-color', accent.glow);
};

export const useThemeStore = create(
  persist(
    (set, get) => ({
      theme: 'dark',
      accent: 'indigo',

      toggleTheme: () =>
        set((state) => {
          const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
          applyCssTokens(nextTheme, state.accent);
          return { theme: nextTheme };
        }),

      setTheme: (newTheme) =>
        set((state) => {
          applyCssTokens(newTheme, state.accent);
          return { theme: newTheme };
        }),

      setAccent: (accentKey) =>
        set((state) => {
          applyCssTokens(state.theme, accentKey);
          return { accent: accentKey };
        }),
    }),
    {
      name: 'portfolio-theme-storage-v2',
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyCssTokens(state.theme, state.accent);
        }
      },
    }
  )
);
