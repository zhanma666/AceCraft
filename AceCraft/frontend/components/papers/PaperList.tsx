import React, { useState } from 'react';
import { Card, List, Button, Tag, Typography } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { usePaperStore } from '../../store/paperStore';
import { Paper } from '../../types/paper';
import { PaperEvaluationComponent } from './PaperEvaluation';

const { Text } = Typography;

interface PaperListProps {
  onEdit: (paper: Paper) => void;
  onView: (paper: Paper) => void;
  onDelete: (id: string) => void;
}

const PaperList: React.FC<PaperListProps> = ({ onEdit, onView, onDelete }) => {
  const [loading, setLoading] = useState(false);
  const { papers, refreshData } = usePaperStore();

  const handleDelete = (id: string) => {
    if (window.confirm('确定要删除这篇论文吗？')) {
      onDelete(id);
    }
  };

  const handleView = (paper: Paper) => {
    onView(paper);
  };

  const handleEdit = (paper: Paper) => {
    onEdit(paper);
  };

  return (
    <div>
      <Card title="我的论文">
        <Text type="secondary">论文总数: {papers.length} 篇</Text>
        
        <List
          dataSource={papers}
          renderItem={(paper) => (
            <List.Item key={paper.id}>
              <Card 
                style={{ width: '100%' }}
                bodyStyle={{ padding: '16px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <Typography.Title level={4} style={{ margin: 0, fontSize: 16 }}>
                    {paper.title}
                  </Typography.Title>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {paper.status === 'evaluated' && (
                      <Tag color="green">已评估</Tag>
                    )}
                    {paper.status === 'submitted' && (
                      <Tag color="blue">已提交</Tag>
                    )}
                    {paper.status === 'draft' && (
                      <Tag color="gray">草稿</Tag>
                    )}
                    {paper.evaluation && (
                      <Tag color="orange">{paper.evaluation.totalScore.toFixed(1)}分</Tag>
                    )}
                  </div>
                </div>
                
                <div style={{ marginBottom: 16 }}>
                  <Text type="secondary">字数: {paper.wordCount} 字</Text>
                  <Text type="secondary" style={{ marginLeft: 16 }}>
                    更新时间: {paper.updatedAt}
                  </Text>
                  <Text type="secondary" style={{ marginLeft: 16 }}>
                    创建时间: {paper.createdAt}
                  </Text>
                </div>
                
                <div style={{ display: 'flex', gap: 8 }}>
                  {paper.status === 'draft' && (
                    <Button 
                      type="primary" 
                      icon={<EditOutlined />} 
                      onClick={() => handleEdit(paper)}
                    >
                      继续写作
                    </Button>
                  )}
                  
                  <Button 
                    icon={<EyeOutlined />} 
                    onClick={() => handleView(paper)}
                  >
                    查看
                  </Button>
                  
                  {paper.status === 'draft' && (
                    <Button 
                      danger 
                      icon={<DeleteOutlined />} 
                      onClick={() => handleDelete(paper.id)}
                    >
                      删除
                    </Button>
                  )}
                </div>
              </Card>
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
};

export default PaperList;