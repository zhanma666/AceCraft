import { create } from 'zustand';
import { persist, devtools, subscribeWithSelector } from 'zustand/middleware';
import { InterviewSettings } from '../types/interview';

// 定义面试记录类型
export interface InterviewRecord {
  id: number;
  date: string;
  position: string;
  overallScore: number;
  duration: string;
  type: string; // 添加类型字段，用于区分模拟面试和专项突击
  dimensions: InterviewDimension[];
  skills: InterviewSkill[];
  contentAnalysis: ContentAnalysis;
  expressionAnalysis: ExpressionAnalysis;
  visualAnalysis: VisualAnalysis;
  // 添加简历信息
  resume?: ResumeInfo;
}

// 定义简历信息类型
export interface ResumeInfo {
  name: string;
  size: number;
  type: string;
  lastModified: number;
  parsedContent?: string;
}

// 定义各项能力维度类型
export interface InterviewDimension {
  name: string;
  score: number;
  description: string;
}

// 定义技术技能矩阵类型
export interface InterviewSkill {
  name: string;
  score: number;
  evaluation: string;
  recommendation: string;
  reference: string;
}

// 定义内容分析类型
export interface ContentAnalysis {
  keywordMatch: string;
  logicStructure: string;
  completeness: string;
}

// 定义表达分析类型
export interface ExpressionAnalysis {
  paceFluency: string;
  tone: string;
}

// 定义视觉表现分析类型
export interface VisualAnalysis {
  microExpression: string;
  posture: string;
}

// 定义面试会话数据类型
export interface InterviewSessionData {
  position: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  jdContent?: string;
  startTime: number;
  endTime: number;
  questions: string[];
  answers: string[];
  transcript: string;
  // 添加简历信息
  resume?: ResumeInfo;
  // 添加分析结果
  analysis?: {
    video: any;
    audio: any;
    technical: any;
  };
}

// 定义状态类型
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
}

// 创建面试状态管理store
const useInterviewStore = create<InterviewState>()(
  devtools(
    persist(
      subscribeWithSelector((set, get) => ({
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
        }
      })),
      {
        name: 'interview-storage' // 存储键名
      }
    )
  )
);

export { useInterviewStore };