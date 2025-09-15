import React, { useState } from 'react';
import { Layout, Breadcrumb } from 'antd';
import PaperList from '../../../../frontend/src/components/papers/PaperList';
import PaperEditor from '../../../../frontend/src/components/papers/PaperEditor';
import PaperEvaluationComponent from '../../../../frontend/src/components/papers/PaperEvaluation';
import usePaperStore from '../../store/paperStore';

// 定义与store中一致的Paper类型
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

interface Feedback {
  content: string;
  structure: string;
  expression: string;
  format: string;
}

interface PaperEvaluation {
  id: number;
  paperId: number;
  aiModel: string;
  contentScore: number;
  structureScore: number;
  expressionScore: number;
  formatScore: number;
  totalScore: number;
  feedback: Feedback;
  createdAt: string;
}

const { Content } = Layout;

interface PapersPageProps {
  initialPapers?: Paper[];
}

const PapersPage: React.FC<PapersPageProps> = ({ initialPapers }) => {
  const [currentView, setCurrentView] = useState<'list' | 'editor' | 'evaluation'>('list');
  const [selectedPaper, setSelectedPaper] = useState<Paper | null>(null);
  const [editingPaper, setEditingPaper] = useState<Paper | null>(null);
  const [editedContent, setEditedContent] = useState<string>('');

  const { papers, addPaper, updatePaper, deletePaper } = usePaperStore();

  const handleEdit = (id: number) => {
    const paper = papers.find(p => p.id === id.toString());
    if (paper) {
      setEditingPaper(paper);
      setEditedContent(paper.content);
      setCurrentView('editor');
    }
  };

  const handleView = (id: number) => {
    const paper = papers.find(p => p.id === id.toString());
    if (paper) {
      setSelectedPaper(paper);
      setCurrentView('evaluation');
    }
  };

  const handleDelete = (id: number) => {
    deletePaper(id.toString());
    // 刷新列表
    setCurrentView('list');
  };

  const handleSave = () => {
    if (editingPaper) {
      const paperToSave = {
        ...editingPaper,
        content: editedContent,
        updatedAt: new Date().toISOString().split('T')[0]
      };
      
      if (editingPaper.id) {
        updatePaper(editingPaper.id, paperToSave);
      } else {
        // 创建一个新的对象，排除id属性
        const { id, ...newPaper } = paperToSave as any;
        addPaper(newPaper);
      }
      
      setEditingPaper(null);
      setCurrentView('list');
    }
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedPaper(null);
    setEditingPaper(null);
    setEditedContent('');
  };

  return (
    <Layout>
      <Content style={{ padding: 24 }}>
        <Breadcrumb style={{ marginBottom: 24 }}>
          <Breadcrumb.Item>首页</Breadcrumb.Item>
          <Breadcrumb.Item>我的论文</Breadcrumb.Item>
        </Breadcrumb>
        
        {currentView === 'list' && (
          <PaperList 
            papers={papers as any}
            onEdit={handleEdit} // 使用handleEdit回调
            onView={handleView} // 使用handleView回调
            onDelete={handleDelete} // 使用handleDelete回调
          />
        )}
        
        {currentView === 'editor' && editingPaper && (
          <PaperEditor 
            value={editedContent}
            onChange={setEditedContent}
          />
        )}
        
        {currentView === 'evaluation' && selectedPaper && selectedPaper.evaluation && (
          <PaperEvaluationComponent evaluation={selectedPaper.evaluation as any} />
        )}
      </Content>
    </Layout>
  );
};

export default PapersPage;