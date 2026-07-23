import { create } from 'zustand';

export const usePortfolioStore = create((set) => ({
  activeCategory: 'All',
  selectedProject: null,
  isProjectModalOpen: false,
  contactSuccessToast: false,

  setActiveCategory: (category) => set({ activeCategory: category }),
  openProjectModal: (project) => set({ selectedProject: project, isProjectModalOpen: true }),
  closeProjectModal: () => set({ isProjectModalOpen: false, selectedProject: null }),
  triggerSuccessToast: () => {
    set({ contactSuccessToast: true });
    setTimeout(() => set({ contactSuccessToast: false }), 4000);
  },
}));
