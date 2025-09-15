// 面试设置类型
export interface InterviewSettings {
  examType: string;
  position: string;
  difficulty: 'easy' | 'medium' | 'hard';
  duration: number;
}

// 面试问题类型
export interface InterviewQuestion {
  id: number;
  content: string;
  order: number;
}

// 面试类型
export interface Interview {
  id: number;
  userId: number;
  settings: InterviewSettings;
  questions: InterviewQuestion[];
  startTime?: Date;
  endTime?: Date;
}

// 录制状态类型
export interface RecordingState {
  isInitialized: boolean;
  showConfirmation: boolean;
  cameraOn: boolean;
  micOn: boolean;
  error?: string;
}

// 分析项类型
export interface AnalysisItem {
  criteria: string;
  score: number;
  feedback: string;
}

// 面试分析结果类型
export interface InterviewAnalysis {
  overallScore: number;
  contentScore: number;
  expressionScore: number;
  visualScore: number;
  contentAnalysis: AnalysisItem[];
  expressionAnalysis: AnalysisItem[];
  visualAnalysis: AnalysisItem[];
  suggestions: string[];
}

// 原有的AnalysisResult类型保持向后兼容
export interface AnalysisResult {
  overallScore: number;
  contentAnalysis: Array<{ criteria: string; score: number }>;
  expressionAnalysis: Array<{ criteria: string; score: number }>;
  visualAnalysis?: Array<{ criteria: string; score: number }>; // 视觉分析改为可选
}