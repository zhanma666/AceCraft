'use client';

import { useEffect } from 'react';

/**
 * 性能监控Hook
 * 用于监控页面加载性能和用户交互性能
 */
export const usePerformanceMonitor = (componentName: string) => {
  useEffect(() => {
    // 页面性能监控
    const sendPerformanceData = () => {
      if ('performance' in window) {
        const perfData = performance.getEntriesByType('navigation')[0];
        if (perfData && (perfData as PerformanceNavigationTiming).loadEventEnd) {
          const navigationTiming = perfData as PerformanceNavigationTiming;
          const perfMetrics = {
            componentName,
            pageLoadTime: navigationTiming.loadEventEnd - navigationTiming.loadEventStart,
            domContentLoadedTime: navigationTiming.domContentLoadedEventEnd - navigationTiming.fetchStart,
            requestCount: performance.getEntriesByType('resource').length,
            timestamp: Date.now()
          };
          
          // 在实际应用中，这里可以将性能数据发送到监控服务
          console.log('Performance metrics:', perfMetrics);
        }
      }
    };

    // 首次加载完成后发送性能数据
    if (document.readyState === 'complete') {
      sendPerformanceData();
    } else {
      window.addEventListener('load', sendPerformanceData);
    }

    // 清理事件监听器
    return () => {
      window.removeEventListener('load', sendPerformanceData);
    };
  }, [componentName]);

  // 记录组件渲染时间
  useEffect(() => {
    const renderStart = performance.now();
    
    return () => {
      const renderEnd = performance.now();
      const renderTime = renderEnd - renderStart;
      
      // 在实际应用中，这里可以将渲染时间发送到监控服务
      console.log(`${componentName} render time: ${renderTime}ms`);
    };
  }, [componentName]);
};