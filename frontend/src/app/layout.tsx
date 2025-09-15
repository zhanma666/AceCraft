import React from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ConfigProvider, App as AntApp } from 'antd';
import { ThemeStoreProvider } from '../store';
import zhCN from 'antd/locale/zh_CN';
import '../styles/global.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AceCraft - AI驱动的面试与笔试平台',
  description: '基于AI技术的智能面试和笔试系统，提升求职成功率',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh">
      <body className={inter.className}>
        <ThemeStoreProvider>
          <ConfigProvider 
            locale={zhCN}
            theme={{
              components: {
                Button: {
                  colorPrimary: '#1677ff',
                  algorithm: true,
                },
                Card: {
                  colorBgContainer: '#ffffff',
                  colorBorder: '#f0f0f0',
                },
              },
            }}
          >
            <AntApp>
              {children}
            </AntApp>
          </ConfigProvider>
        </ThemeStoreProvider>
      </body>
    </html>
  );
}