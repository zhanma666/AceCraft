// 考试类型
export interface ExamType {
  id: number;
  name: string;
  code: string;
  description?: string;
  requirements?: Record<string, any>;
  duration?: number; // 考试时长（分钟）
}

// 论文类型
export interface Paper {
  id: number;
  userId: number;
  examTypeId: number;
  examType?: ExamType;
  title: string;
  content: string;
  wordCount: number;
  status: 'draft' | 'submitted' | 'evaluated';
  createdAt: Date;
  updatedAt: Date;
}

// 范文类型
export interface SamplePaper {
  id: number;
  title: string;
  examTypeId: number;
  examType?: ExamType;
  content: string;
  abstract: string;
  score: number;
  wordCount: number;
  tags: string[];
  author: string;
  date: string;
  views: number;
  downloads: number;
}

// 论文评估类型
export interface PaperEvaluation {
  id: number;
  paperId: number;
  aiModel: string;
  contentScore: number;
  structureScore: number;
  expressionScore: number;
  formatScore: number;
  totalScore: number;
  feedback: {
    content: string;
    structure: string;
    expression: string;
    format: string;
  };
  createdAt: Date;
}

// 论文版本类型
export interface PaperVersion {
  id: number;
  paperId: number;
  title: string;
  content: string;
  wordCount: number;
  createdAt: Date;
}

// 创建论文DTO类型
export interface CreatePaperDto {
  examTypeId: number;
  title: string;
  content: string;
}

// 更新论文DTO类型
export interface UpdatePaperDto {
  title?: string;
  content?: string;
  status?: 'draft' | 'submitted' | 'evaluated';
}