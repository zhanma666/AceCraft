import React from 'react';
import { List, Button, Space, Tag, Typography, Popconfirm, Card } from 'antd';
import { EditOutlined, EyeOutlined, DeleteOutlined, FileTextOutlined } from '@ant-design/icons';
import { Paper } from '../../types/paper';
import { useThemeStore } from '../../store/themeStore';

const { Text, Title } = Typography;

interface PaperListProps {
  papers: Paper[];
  onView: (id: number) => void;
  onEdit: (id: number) => void;
  onViewEvaluation?: (id: number) => void;
  onDelete?: (id: number) => void; // 添加删除回调
}

const PaperList: React.FC<PaperListProps> = ({ 
  papers, 
  onView, 
  onEdit,
  onViewEvaluation,
  onDelete
}) => {
  const { darkMode } = useThemeStore();
  
  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'default';
      case 'submitted': return 'processing';
      case 'evaluated': return 'success';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'draft': return '草稿';
      case 'submitted': return '已提交';
      case 'evaluated': return '已评估';
      default: return status;
    }
  };

  return (
    <List
      grid={{ gutter: 16, xs: 1, sm: 1, md: 1, lg: 1, xl: 1, xxl: 1 }}
      dataSource={papers}
      renderItem={paper => {
        // 模拟分数数据，确保在服务端和客户端生成相同的值
        // 使用paper.id和固定因子来生成确定性的分数
        const score = paper.status === 'evaluated' ? 70 + (paper.id % 15) : null;
        
        return (
          <List.Item>
            <Card 
              hoverable
              style={{ 
                borderRadius: '8px',
                boxShadow: darkMode 
                  ? '0 2px 8px rgba(0, 0, 0, 0.3)' 
                  : '0 2px 8px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s',
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = darkMode 
                  ? '0 4px 12px rgba(0, 0, 0, 0.5)' 
                  : '0 4px 12px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = darkMode 
                  ? '0 2px 8px rgba(0, 0, 0, 0.3)' 
                  : '0 2px 8px rgba(0, 0, 0, 0.1)';
              }}
            >
              <List.Item.Meta
                avatar={<FileTextOutlined style={{ fontSize: '24px', color: darkMode ? '#1890ff' : '#1890ff' }} />}
                title={
                  <Space>
                    <Title level={5} style={{ margin: 0, color: themeStyles.textColor }}>{paper.title}</Title>
                    <Tag color={getStatusColor(paper.status)}>{getStatusText(paper.status)}</Tag>
                    {score !== null && <Tag color="gold">{score}分</Tag>}
                  </Space>
                }
                description={
                  <Space direction="vertical" size="small" style={{ width: '100%', marginTop: '8px' }}>
                    <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                      字数: {paper.wordCount || paper.content?.length || 0} 字
                    </Text>
                    <Space size="middle">
                      <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                        更新时间: {paper.updatedAt instanceof Date 
                          ? paper.updatedAt.toLocaleDateString() 
                          : new Date(paper.updatedAt).toLocaleDateString()}
                      </Text>
                      <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                        创建时间: {paper.createdAt instanceof Date 
                          ? paper.createdAt.toLocaleDateString() 
                          : new Date(paper.createdAt).toLocaleDateString()}
                      </Text>
                    </Space>
                  </Space>
                }
              />
              <div style={{ marginTop: '16px' }}>
                <Space>
                  {/* 只有草稿状态的论文才显示"继续写作"按钮 */}
                  {paper.status === 'draft' ? (
                    <Button 
                      type="primary" 
                      icon={<EditOutlined />} 
                      onClick={() => onEdit(paper.id)}
                    >
                      继续写作
                    </Button>
                  ) : null}
                  {paper.status === 'evaluated' && onViewEvaluation ? (
                    <Button 
                      icon={<EyeOutlined />} 
                      onClick={() => onViewEvaluation(paper.id)}
                    >
                      查看评估
                    </Button>
                  ) : (
                    <Button 
                      icon={<EyeOutlined />} 
                      onClick={() => onView(paper.id)}
                    >
                      查看
                    </Button>
                  )}
                  {/* 添加删除按钮（仅对草稿状态的论文） */}
                  {onDelete && paper.status === 'draft' ? (
                    <Popconfirm
                      title="确定要删除这篇论文吗？"
                      description="删除后将无法恢复"
                      onConfirm={() => onDelete(paper.id)}
                      okText="确定"
                      cancelText="取消"
                    >
                      <Button 
                        icon={<DeleteOutlined />} 
                        danger
                      >
                        删除
                      </Button>
                    </Popconfirm>
                  ) : null}
                </Space>
              </div>
            </Card>
          </List.Item>
        );
      }}
    />
  );
};

export default PaperList;