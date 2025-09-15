import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

// 定义InterviewState接口保持不变
export interface InterviewState {
  // 设置状态
  examType: string;
  position: string;
  difficulty: string;
  duration: number;

  // 录制状态
  currentQuestion: string;
  questions: string[];
  recordingStatus: 'inactive' | 'recording' | 'paused';
  elapsedTime: number;

  // 分析状态
  analysisResult: {
    overallScore: number;
    contentAnalysis: Array<{ criteria: string; score: number }>;
    expressionAnalysis: Array<{ criteria: string; score: number }>;
    visualAnalysis: Array<{ criteria: string; score: number }>;
  };

  // 新增会话状态
  currentSession: {
    id: number;
    resume: string;
  } | null;

  // 新增面试记录
  interviewRecords: InterviewRecord[];

  loading: boolean;
  error: string | null;

  // 更新方法
  updateSettings: (settings: Partial<InterviewState>) => void;
  updateRecordingStatus: (status: InterviewState['recordingStatus']) => void;
  updateAnalysisResult: (result: InterviewState['analysisResult']) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  resetState: () => void;

  // 新增录制控制方法
  startRecording: () => void;
  stopRecording: () => void;
  
  // 新增状态更新方法
  addInterviewRecord: (record: Omit<InterviewRecord, 'id'>) => void;
  setCurrentSession: (session: { id: number; resume: string } | null) => void;
  clearCurrentSession: () => void;
  updateCurrentSessionResume: (resume: string) => void;
}

// 定义InterviewRecord类型
export interface InterviewRecord {
  id: number;
  examType: string;
  position: string;
  difficulty: string;
  duration: number;
  resume: string;
}

// 初始状态
const initialInterviewState: InterviewState = {
  examType: '',
  position: '',
  difficulty: '',
  duration: 0,
  currentQuestion: '',
  questions: [],
  recordingStatus: 'inactive',
  elapsedTime: 0,
  analysisResult: {
    overallScore: 0,
    contentAnalysis: [],
    expressionAnalysis: [],
    visualAnalysis: []
  },
  currentSession: null,
  interviewRecords: [],
  loading: false,
  error: null,
  // 初始化所有方法为占位函数，实际实现由store提供
  updateSettings: () => {},
  updateRecordingStatus: () => {},
  updateAnalysisResult: () => {},
  setLoading: () => {},
  setError: () => {},
  resetState: () => {},
  startRecording: () => {},
  stopRecording: () => {},
  addInterviewRecord: () => {},
  setCurrentSession: () => {},
  clearCurrentSession: () => {},
  updateCurrentSessionResume: () => {}
};

// 创建store
const useInterviewStore = create<InterviewState>()(
  devtools(
    persist(
      (set) => ({
        ...initialInterviewState,
        updateSettings: (settings) => set((state) => ({ ...state, ...settings })),
        updateRecordingStatus: (status) => set({ recordingStatus: status }),
        updateAnalysisResult: (result) => set({ analysisResult: result }),
        setLoading: (loading) => set({ loading }),
        setError: (error) => set({ error }),
        resetState: () => set({
          examType: '',
          position: '',
          difficulty: '',
          duration: 0,
          currentQuestion: '',
          questions: [],
          recordingStatus: 'inactive',
          elapsedTime: 0,
          analysisResult: {
            overallScore: 0,
            contentAnalysis: [],
            expressionAnalysis: [],
            visualAnalysis: []
          },
          error: null
        }),
        // 实现录制控制方法
        startRecording: () => {
          set({ 
            recordingStatus: 'recording',
            elapsedTime: 0 
          });
        },
        stopRecording: () => {
          set({ recordingStatus: 'inactive' });
          // 这里可以添加触发分析的逻辑
        },
        // 实现新增的状态更新方法
        addInterviewRecord: (record) => {
          const newRecord: InterviewRecord = {
            ...record,
            id: Date.now(), // 使用时间戳作为唯一ID
            // 修复类型不兼容问题，确保所有InterviewRecord类型都包含resume属性
            resume: record.resume || ''
          };
          
          set((state) => ({
            interviewRecords: [...state.interviewRecords, newRecord]
          }));
        },
        
        setCurrentSession: (session) => {
          set({ currentSession: session });
        },
        
        clearCurrentSession: () => {
          set({ currentSession: null });
        },
        
        updateCurrentSessionResume: (resume) => {
          set((state) => ({
            currentSession: state.currentSession 
              ? { ...state.currentSession, resume }
              : null
          }));
        }
      }),
      {
        name: 'interview-storage',
      }
    ),
    { name: 'InterviewStore' }
  )
);

export { useInterviewStore };

