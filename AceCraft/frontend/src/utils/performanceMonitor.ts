import { useEffect } from 'react';

/**
 * 性能监控钩子
 * @param componentName 组件名称
 */
export const usePerformanceMonitor = (componentName: string) => {
  useEffect(() => {
    // 记录组件挂载时间
    const mountTime = performance.now();
    console.log(`[Performance] ${componentName} mounted`);

    // 记录长任务
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach(entry => {
        if (entry.duration > 50) {
          console.warn(`[Performance] Long task detected: ${entry.name} took ${entry.duration}ms`);
        }
      });
    });

    observer.observe({ entryTypes: ['long-task'] });

    return () => {
      // 记录组件卸载时间
      const unmountTime = performance.now();
      const duration = unmountTime - mountTime;
      console.log(`[Performance] ${componentName} unmounted after ${duration.toFixed(2)}ms`);
      
      // 停止观察
      observer.disconnect();
    };
  }, [componentName]);
};