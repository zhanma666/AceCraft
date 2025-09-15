import { useEffect } from 'react';
import { useGlobalStore } from '@/store';

// 状态协调器
const useStateCoordinator = () => {
  const { interview } = useGlobalStore();
  
  // 监听面试状态变化，更新其他模块
  useEffect(() => {
    if (interview.recordingStatus === 'completed') {
      // 这里可以添加触发分析的逻辑
      // interview.updateAnalysisResult(...);
    }
  }, [interview.recordingStatus]);

  // 其他跨store协调逻辑...
};

export { useStateCoordinator };