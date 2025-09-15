import { create } from 'zustand';
import { devtools, persist, subscribeWithSelector } from 'zustand/middleware';
import { Paper, CreatePaperDto, UpdatePaperDto, PaperEvaluation, SamplePaper } from '../types/paper';

export interface PaperState {
  // 论文状态
  papers: Paper[];
  currentPaper: Paper | null;
  paperVersions: Paper[];
  paperEvaluation: PaperEvaluation | null;
  samplePapers: SamplePaper[];
  loading: boolean;
  error: string | null;
  
  // 论文操作
  fetchPapers: () => Promise<void>;
  fetchPaperById: (id: number) => Promise<void>;
  createPaper: (paper: CreatePaperDto) => Promise<Paper>;
  updatePaper: (id: number, updates: UpdatePaperDto) => Promise<void>;
  deletePaper: (id: number) => Promise<void>;
  submitPaper: (id: number) => Promise<void>;
  fetchPaperEvaluation: (id: number) => Promise<void>;
  fetchPaperVersions: (id: number) => Promise<void>;
  
  // 范文库操作
  fetchSamplePapers: () => Promise<void>;
  
  // 状态管理
  setCurrentPaper: (paper: Paper | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  papers: [],
  currentPaper: null,
  paperVersions: [],
  paperEvaluation: null,
  samplePapers: [],
  loading: false,
  error: null
};

export const usePaperStore = create<PaperState>()(
  devtools(
    persist(
      subscribeWithSelector((set, get) => ({
        ...initialState,
        
        // 获取所有论文
        fetchPapers: async () => {
          set({ loading: true, error: null });
          try {
            // 模拟API调用
            // const papers = await paperService.getAll();
            // 暂时使用模拟数据
            const papers: Paper[] = [];
            set({ papers, loading: false });
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : '获取论文列表失败', 
              loading: false 
            });
          }
        },
        
        // 根据ID获取论文
        fetchPaperById: async (id: number) => {
          set({ loading: true, error: null });
          try {
            // 模拟API调用
            // const paper = await paperService.getById(id);
            // 暂时使用模拟数据
            const paper: Paper = {
              id,
              userId: 1,
              examTypeId: 1,
              title: '系统架构设计论文',
              content: '',
              wordCount: 0,
              status: 'draft',
              createdAt: new Date(),
              updatedAt: new Date()
            };
            set({ currentPaper: paper, loading: false });
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : '获取论文失败', 
              loading: false 
            });
          }
        },
        
        // 创建论文
        createPaper: async (paperData: CreatePaperDto) => {
          set({ loading: true, error: null });
          try {
            // 模拟API调用
            // const newPaper = await paperService.create(paperData);
            // 暂时使用模拟数据
            const newPaper: Paper = {
              id: Date.now(),
              userId: 1,
              examTypeId: paperData.examTypeId,
              title: paperData.title,
              content: paperData.content || '',
              wordCount: paperData.content?.length || 0,
              status: 'draft',
              createdAt: new Date(),
              updatedAt: new Date()
            };
            
            set(state => ({
              papers: [...state.papers, newPaper],
              currentPaper: newPaper,
              loading: false
            }));
            
            return newPaper;
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : '创建论文失败', 
              loading: false 
            });
            throw error;
          }
        },
        
        // 更新论文
        updatePaper: async (id: number, updates: UpdatePaperDto) => {
          set({ loading: true, error: null });
          try {
            // 模拟API调用
            // await paperService.update(id, updates);
            
            set(state => ({
              papers: state.papers.map(paper => 
                paper.id === id ? { ...paper, ...updates, updatedAt: new Date() } : paper
              ),
              currentPaper: state.currentPaper && state.currentPaper.id === id 
                ? { ...state.currentPaper, ...updates, updatedAt: new Date() } 
                : state.currentPaper,
              loading: false
            }));
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : '更新论文失败', 
              loading: false 
            });
            throw error; // 重新抛出错误，以便调用者可以处理
          }
        },
        
        // 删除论文
        deletePaper: async (id: number) => {
          set({ loading: true, error: null });
          try {
            // 模拟API调用
            // await paperService.delete(id);
            
            set(state => ({
              papers: state.papers.filter(paper => paper.id !== id),
              currentPaper: state.currentPaper && state.currentPaper.id === id 
                ? null 
                : state.currentPaper,
              loading: false
            }));
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : '删除论文失败', 
              loading: false 
            });
          }
        },
        
        // 提交论文
        submitPaper: async (id: number) => {
          set({ loading: true, error: null });
          try {
            // 模拟API调用
            // await paperService.submit(id);
            
            set(state => ({
              papers: state.papers.map(paper => 
                paper.id === id ? { ...paper, status: 'submitted', updatedAt: new Date() } : paper
              ),
              currentPaper: state.currentPaper && state.currentPaper.id === id 
                ? { ...state.currentPaper, status: 'submitted', updatedAt: new Date() } 
                : state.currentPaper,
              loading: false
            }));
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : '提交论文失败', 
              loading: false 
            });
            throw error; // 重新抛出错误，以便调用者可以处理
          }
        },
        
        // 获取论文评估
        fetchPaperEvaluation: async (id: number) => {
          set({ loading: true, error: null });
          try {
            // 模拟API调用
            // const evaluation = await paperService.getEvaluation(id);
            // 暂时使用模拟数据
            const evaluation: PaperEvaluation = {
              id: Date.now(),
              paperId: id,
              aiModel: 'qwen-plus',
              contentScore: 85,
              structureScore: 78,
              expressionScore: 92,
              formatScore: 88,
              totalScore: 86,
              feedback: {
                content: '论文内容完整，论点清晰，但在某些技术细节上可以更加深入。',
                structure: '整体结构合理，但部分段落之间的逻辑连接可以加强。',
                expression: '语言表达流畅，专业术语使用准确。',
                format: '格式基本符合要求，但需要注意标点符号的使用。'
              },
              createdAt: new Date()
            };
            
            set({ paperEvaluation: evaluation, loading: false });
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : '获取论文评估失败', 
              loading: false 
            });
          }
        },
        
        // 获取论文版本
        fetchPaperVersions: async (id: number) => {
          set({ loading: true, error: null });
          try {
            // 模拟API调用
            // const versions = await paperService.getVersions(id);
            // 暂时使用模拟数据
            const versions: Paper[] = [];
            
            set({ paperVersions: versions, loading: false });
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : '获取论文版本失败', 
              loading: false 
            });
          }
        },
        
        // 获取范文库
        fetchSamplePapers: async () => {
          set({ loading: true, error: null });
          try {
            // 模拟API调用
            // const samples = await paperService.getSamplePapers();
            // 暂时使用模拟数据
            const samples: SamplePaper[] = [
              {
                id: 1,
                title: '基于微服务的电商平台架构设计与实现',
                examTypeId: 1,
                content: '范文内容...',
                abstract: '本文以某大型电商平台为例，详细阐述了基于微服务架构的系统设计与实现过程...',
                score: 92,
                wordCount: 2850,
                tags: ['微服务', '电商', '架构设计'],
                author: '张三',
                date: '2023-05-15',
                views: 1250,
                downloads: 340
              }
            ];
            
            set({ samplePapers: samples, loading: false });
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : '获取范文失败', 
              loading: false 
            });
          }
        },
        
        // 设置当前论文
        setCurrentPaper: (paper) => set({ currentPaper: paper }),
        
        // 设置加载状态
        setLoading: (loading) => set({ loading }),
        
        // 设置错误信息
        setError: (error) => set({ error }),
        
        // 重置状态
        reset: () => set(initialState)
      })),
      {
        name: 'paper-storage',
        partialize: (state) => 
          Object.fromEntries(
            Object.entries(state).filter(([key]) => 
              !['loading', 'error'].includes(key)
            )
          ) as Partial<PaperState>
      }
    ),
    { name: 'PaperStore' }
  )
);