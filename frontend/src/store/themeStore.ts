import { create } from 'zustand';
import { persist, subscribeWithSelector } from 'zustand/middleware';

interface ThemeState {
  darkMode: boolean;
  toggleTheme: () => void;
  setDarkMode: (isDark: boolean) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    subscribeWithSelector((set, get) => ({
      darkMode: false,
      toggleTheme: () => set({ darkMode: !get().darkMode }),
      setDarkMode: (isDark: boolean) => set({ darkMode: isDark }),
    })),
    {
      name: 'acecraft-theme-storage',
    }
  )
);