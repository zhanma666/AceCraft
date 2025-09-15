import { create } from 'zustand';

interface PaperEvaluation {
  contentScore: number;
  structureScore: number;
  expressionScore: number;
  formatScore: number;
  aiModel: string;
  feedback: {
    content: string;
    structure: string;
    expression: string;
    format: string;
  };
}

interface Paper {
  id: string;
  title: string;
  content: string;
  wordCount: number;
  status: 'draft' | 'submitted' | 'evaluated';
  createdAt: string;
  updatedAt: string;
  evaluation?: PaperEvaluation;
}

interface PaperStore {
  papers: Paper[];
  addPaper: (paper: Omit<Paper, 'id'>) => void;
  updatePaper: (id: string, paper: Partial<Paper>) => void;
  deletePaper: (id: string) => void;
  getPaperById: (id: string) => Paper | undefined;
  refreshData: () => void;
}

const usePaperStore = create<PaperStore>((set, get) => ({
  papers: [
    {
      id: '1',
      title: '信息系统项目管理中的风险控制策略研究',
      content: '本论文主要研究信息系统项目管理中的风险控制策略，分析了项目生命周期各阶段的风险类型及应对措施...',
      wordCount: 2450,
      status: 'evaluated',
      createdAt: '2025/9/14',
      updatedAt: '2025/9/20',
      evaluation: {
        contentScore: 85,
        structureScore: 78,
        expressionScore: 72,
        formatScore: 80,
        aiModel: 'GPT-4',
        feedback: {
          content: '论文内容充实，技术分析深入，案例选择恰当，能够体现系统架构师的专业能力。',
          structure: '论文结构完整，逻辑清晰，各部分衔接自然，符合学术论文规范。',
          expression: '语言表达专业，术语使用准确，论述流畅，但可适当增加过渡句提升连贯性。',
          format: '格式规范，字数达标，排版整齐，符合软考论文要求。'
        }
      }
    },
    {
      id: '2',
      title: '基于微服务的电商平台架构设计',
      content: '本文探讨了基于微服务架构的电商平台设计，分析了服务拆分原则、通信机制和部署方案...',
      wordCount: 1890,
      status: 'draft',
      createdAt: '2025/9/14',
      updatedAt: '2025/9/14'
    },
    {
      id: '3',
      title: '分布式系统中的容错机制研究',
      content: '本研究聚焦于分布式系统中的容错机制，分析了常见故障类型及相应的处理策略...',
      wordCount: 2100,
      status: 'evaluated',
      createdAt: '2025/9/13',
      updatedAt: '2025/9/13',
      evaluation: {
        contentScore: 92,
        structureScore: 85,
        expressionScore: 88,
        formatScore: 90,
        aiModel: 'GPT-4',
        feedback: {
          content: '论文选题前沿，技术深度高，理论与实践结合紧密，展现了优秀的系统架构能力。',
          structure: '论文结构严谨，层次分明，论证充分，体现了良好的逻辑思维能力。',
          expression: '语言表达精准，专业性强，论述深入，具有较强的说服力。',
          format: '格式规范，字数达标，图表清晰，符合学术论文标准。'
        }
      }
    },
    {
      id: '4',
      title: '云计算环境下的资源调度优化算法',
      content: '本文研究了云计算环境下的资源调度问题，提出了一种基于遗传算法的优化方案...',
      wordCount: 1950,
      status: 'draft',
      createdAt: '2025/9/12',
      updatedAt: '2025/9/12'
    },
    {
      id: '5',
      title: '大数据处理框架在金融领域的应用研究',
      content: '本论文探讨了大数据处理框架在金融领域的应用，分析了Hadoop和Spark在金融数据分析中的优势...',
      wordCount: 2300,
      status: 'evaluated',
      createdAt: '2025/9/11',
      updatedAt: '2025/9/11',
      evaluation: {
        contentScore: 78,
        structureScore: 75,
        expressionScore: 70,
        formatScore: 76,
        aiModel: 'GPT-4',
        feedback: {
          content: '论文内容较为全面，技术分析基本到位，但案例深度可以进一步加强。',
          structure: '论文结构完整，但部分章节之间的逻辑关系可以更紧密。',
          expression: '语言表达基本专业，但存在少量术语使用不当的情况。',
          format: '格式基本规范，但图表编号需要统一，参考文献格式需调整。'
        }
      }
    }
  ],
  addPaper: (paper) => {
    set(state => ({
      papers: [...state.papers, { ...paper, id: Date.now().toString() }]
    }));
  },
  updatePaper: (id, paper) => {
    set(state => ({
      papers: state.papers.map(p => 
        p.id === id ? { ...p, ...paper, updatedAt: new Date().toISOString().split('T')[0] } : p
      )
    }));
  },
  deletePaper: (id) => {
    set(state => ({
      papers: state.papers.filter(p => p.id !== id)
    }));
  },
  getPaperById: (id) => {
    return get().papers.find(p => p.id === id);
  },
  refreshData: () => {
    // 模拟从后端获取最新数据
    // 实际项目中这里会调用API
    console.log('Refreshing paper data...');
  }
}));

export default usePaperStore;