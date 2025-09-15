export interface AnalysisResult {
  overallScore: number;
  contentAnalysis: Array<{ criteria: string; score: number }>;
  expressionAnalysis: Array<{ criteria: string; score: number }>;
  visualAnalysis?: Array<{ criteria: string; score: number }>; // 可选字段
}

// 新增：面试设置类型
export interface InterviewSettings {
  examType: 'technical' | 'behavioral';
  position: string;
  difficulty: 'easy' | 'medium' | 'hard';
  duration: number;
}

// 新增：录制状态类型
export type RecordingStatus = 'inactive' | 'recording' | 'paused';