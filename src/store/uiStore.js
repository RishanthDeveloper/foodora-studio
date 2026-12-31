import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { safeStorage } from '../utils/storage';

const applyThemeClass = (theme) => {
  if (typeof document === 'undefined') return;
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
};

const getInitialTheme = () => {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  return 'light';
};

export const CITIES = [
  'Chennai',
  'Coimbatore',
  'Madurai',
  'Tiruchirappalli',
  'Salem',
  'Tirunelveli',
  'Erode',
  'Vellore',
  'Thanjavur',
  'Karur',
  'Tiruppur',
];

export const useUiStore = create(
  persist(
    (set, get) => ({
      theme: getInitialTheme(),
      selectedCity: 'Chennai',
      toasts: [],
      isMobileMenuOpen: false,
      compareIds: [],

      setTheme: (theme) => {
        applyThemeClass(theme);
        set({ theme });
      },

      toggleTheme: () => {
        const next = get().theme === 'dark' ? 'light' : 'dark';
        applyThemeClass(next);
        set({ theme: next });
      },

      setSelectedCity: (city) => set({ selectedCity: city }),

      setMobileMenuOpen: (isOpen) => set({ isMobileMenuOpen: isOpen }),

      addToast: ({ title, message, type = 'info', duration = 3500 }) => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        set((state) => ({
          toasts: [...state.toasts.slice(-3), { id, title, message, type }],
        }));
        if (duration > 0) {
          setTimeout(() => {
            get().removeToast(id);
          }, duration);
        }
        return id;
      },

      removeToast: (id) =>
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        })),

      toggleCompare: (restaurantId) => {
        const current = get().compareIds;
        if (current.includes(restaurantId)) {
          set({ compareIds: current.filter((id) => id !== restaurantId) });
          return { action: 'removed' };
        }
        if (current.length >= 3) {
          get().addToast({
            title: 'Comparison limit reached',
            message: 'You can compare up to 3 restaurants side by side.',
            type: 'warning',
          });
          return { action: 'limit' };
        }
        set({ compareIds: [...current, restaurantId] });
        return { action: 'added' };
      },

      clearCompare: () => set({ compareIds: [] }),
    }),
    {
      name: 'foodora-ui-storage',
      storage: createJSONStorage(() => safeStorage),
      partialize: (state) => ({
        theme: state.theme,
        selectedCity: state.selectedCity,
        compareIds: state.compareIds,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.theme) {
          applyThemeClass(state.theme);
        }
      },
    }
  )
);
