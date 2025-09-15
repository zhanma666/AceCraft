import { useInterviewStore } from './interviewStore';
import { Interview } from '@/types/interview';
import { useThemeStore } from './themeStore';
import { ThemeStoreProvider } from './themeStoreProvider';

// 定义全局状态类型
interface GlobalState {
  // 面试模块状态
  interview: ReturnType<typeof useInterviewStore>;
  // 论文模块状态
  // paper: ReturnType<typeof usePaperStore>;
  // ...其他模块状态
}

export interface GlobalStore {
  interview: Interview;
  updateInterviewState: (interview: Interview) => void;
  updateRecordingStatus: (status: 'inactive' | 'recording' | 'paused' | 'completed') => void;
  updateElapsedTime: (time: number) => void;
}

// 创建全局状态
const useGlobalStore = () => {
  const interviewStore = useInterviewStore();
  
  return {
    interview: interviewStore,
    updateInterviewState: (interview: Interview) => {
      // 更新面试状态的实现
      // 根据当前代码结构，这部分状态可能在interviewStore中管理
      console.warn('updateInterviewState not fully implemented');
    },
    updateRecordingStatus: (status: 'inactive' | 'recording' | 'paused' | 'completed') => {
      interviewStore.updateRecordingStatus(status);
    },
    updateElapsedTime: (time: number) => {
      interviewStore.updateElapsedTime(time);
    }
  };
};

export { useGlobalStore, ThemeStoreProvider, useThemeStore };