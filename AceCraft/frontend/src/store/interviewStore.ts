export interface InterviewState {
  // 面试设置
  settings: InterviewSettings;
  // 面试记录列表
  interviewRecords: InterviewRecord[];
  // 当前面试会话数据
  currentSession: InterviewSessionData | null;
  // 录制状态
  recordingStatus: 'inactive' | 'recording' | 'paused' | 'completed';
  // 经过时间
  elapsedTime: number;
  // 添加新的面试记录
  addInterviewRecord: (record: Omit<InterviewRecord, 'id'>) => void;
  // 设置面试设置
  setSettings: (settings: InterviewSettings) => void;
  // 设置当前面试会话数据
  setCurrentSession: (session: InterviewSessionData | null) => void;
  // 清除当前面试会话数据
  clearCurrentSession: () => void;
  // 更新当前会话的简历信息
  updateCurrentSessionResume: (resume: ResumeInfo) => void;
  // 更新录制状态
  updateRecordingStatus: (status: 'inactive' | 'recording' | 'paused' | 'completed') => void;
  // 更新经过时间
  updateElapsedTime: (time: number) => void;
  // 新增开始录制方法
  startRecording: () => void;
  // 新增停止录制方法
  stopRecording: () => void;
}

// 创建面试状态管理store
const useInterviewStore = create<InterviewState>()(
  devtools(
    persist(
      (set, get) => ({
        // 初始化面试设置
        settings: {
          examType: '软考高级-信息系统项目管理师',
          position: '',
          difficulty: 'medium',
          duration: 15
        },
        interviewRecords: [],
        currentSession: null,
        recordingStatus: 'inactive',
        elapsedTime: 0,
        
        addInterviewRecord: (record) => {
          const newRecord: InterviewRecord = {
            ...record,
            id: Date.now() // 使用时间戳作为唯一ID
          };
          
          set((state) => ({
            interviewRecords: [...state.interviewRecords, newRecord]
          }));
        },
        
        setSettings: (settings) => {
          set({ settings });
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
        },
        
        updateRecordingStatus: (status) => {
          set({ recordingStatus: status });
        },
        
        updateElapsedTime: (time) => {
          set({ elapsedTime: time });
        },
        // 实现开始录制方法
        startRecording: () => {
          set({ recordingStatus: 'recording' });
        },
        // 实现停止录制方法
        stopRecording: () => {
          set({ recordingStatus: 'completed' });
        }
      }),
      {
        name: 'interview-storage', // 存储键名
      }
    ),
    { name: 'InterviewStore' }
  )
);

export { useInterviewStore };