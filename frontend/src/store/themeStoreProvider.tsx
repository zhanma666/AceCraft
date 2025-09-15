'use client';

import { ReactNode, createContext, useContext, useEffect } from 'react';
import { useThemeStore } from './themeStore';

// 创建上下文
const ThemeContext = createContext<ReturnType<typeof useThemeStore> | null>(null);

// 创建Provider组件
export const ThemeStoreProvider = ({ children }: { children: ReactNode }) => {
  const themeStore = useThemeStore();
  
  // 监听主题变化并应用到DOM
  useEffect(() => {
    if (themeStore.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [themeStore.darkMode]);

  return (
    <ThemeContext.Provider value={themeStore}>
      {children}
    </ThemeContext.Provider>
  );
};

// 自定义hook用于访问主题状态
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeStoreProvider');
  }
  return context;
};