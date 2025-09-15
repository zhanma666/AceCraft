"use client";

import React, { useEffect } from "react";
import { ConfigProvider, App, theme } from "antd";
import zhCN from 'antd/locale/zh_CN';
import { useThemeStore } from '../store/themeStore';

const { darkAlgorithm, defaultAlgorithm } = theme;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { darkMode } = useThemeStore();

  return (
    <ConfigProvider 
      locale={zhCN}
      theme={{
        cssVar: true,
        algorithm: darkMode ? darkAlgorithm : defaultAlgorithm,
      }}
    >
      <App>
        <div 
          className={darkMode ? 'dark' : 'light'}
          style={{ 
            minHeight: '100vh',
            backgroundColor: darkMode ? '#000000' : '#f0f2f5'
          }}
        >
          {children}
        </div>
      </App>
    </ConfigProvider>
  );
}