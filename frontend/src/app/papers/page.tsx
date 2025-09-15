'use client';

import React, { useState } from 'react';
import { Card, Row, Col, Typography, Button, Space, Divider, App } from 'antd';
import { 
  FileTextOutlined, 
  PlusOutlined, 
  HistoryOutlined, 
  StarOutlined,
  ToolOutlined,
  HomeOutlined,
  UnorderedListOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { usePaperStore } from '../../store/paperStore';
import PaperList from '../../components/papers/PaperList';
import { useThemeStore } from '../../store/themeStore';

const { Title, Text } = Typography;

const PapersPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi, modal } = App.useApp();
  const router = useRouter();
  const { papers, fetchPapers, loading, deletePaper } = usePaperStore();
  const [showAllPapers, setShowAllPapers] = useState(false);

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  // 模拟数据
  const samplePapers = [
    {
      id: 1,
      userId: 1,
      examTypeId: 1,
      title: '信息系统项目管理中的风险控制策略研究',
      content: '',
      wordCount: 2450,
      status: 'evaluated' as const,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 2,
      userId: 1,
      examTypeId: 2,
      title: '基于微服务的电商平台架构设计',
      content: '',
      wordCount: 1890,
      status: 'draft' as const,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 3,
      userId: 1,
      examTypeId: 3,
      title: '大型网络规划中的安全防护体系构建',
      content: '',
      wordCount: 3120,
      status: 'submitted' as const,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  const handleCreatePaper = () => {
    router.push('/papers/create');
  };

  const handleViewPaper = (id: number) => {
    router.push(`/papers/${id}`);
  };

  const handleEditPaper = (id: number) => {
    router.push(`/papers/${id}/edit`);
  };

  const handleViewEvaluation = (id: number) => {
    router.push(`/papers/${id}/evaluation`);
  };

  // 处理删除论文
  const handleDeletePaper = async (id: number) => {
    try {
      await deletePaper(id);
      messageApi.success('论文删除成功');
    } catch (error) {
      messageApi.error('删除论文失败');
    }
  };

  return (
    <App>
      <div className="papers-home">
        <Row justify="center">
          <Col xs={24} lg={20}>
            <Card 
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor,
                borderRadius: '16px'
              }}
            >
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                    <div></div> {/* 占位符，保持按钮在右侧 */}
                    <Button 
                      icon={<HomeOutlined />} 
                      onClick={() => router.push('/')}
                    >
                      返回主界面
                    </Button>
                  </div>
                  <Title level={2} style={{ color: themeStyles.textColor }}>
                    <FileTextOutlined /> 论文写作
                  </Title>
                  <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                    在这里创建和管理您的论文，AI将为您提供专业的评估和建议
                  </Text>
                </div>

                <Row gutter={24}>
                  <Col xs={24} md={8}>
                    <Card 
                      hoverable 
                      onClick={handleCreatePaper}
                      style={{ 
                        textAlign: 'center', 
                        height: '100%',
                        backgroundColor: themeStyles.cardBackground,
                        borderColor: themeStyles.borderColor,
                        borderRadius: '12px',
                        boxShadow: darkMode 
                          ? '0 4px 6px rgba(0, 0, 0, 0.1)' 
                          : '0 4px 6px rgba(0, 0, 0, 0.05)'
                      }}
                    >
                      <PlusOutlined style={{ 
                        fontSize: 48, 
                        color: darkMode ? '#6B7280' : '#1890ff',
                        margin: '20px 0'
                      }} />
                      <Title level={4} style={{ 
                        marginTop: 16, 
                        color: themeStyles.textColor,
                        fontWeight: 600
                      }}>
                        新建论文
                      </Title>
                      <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                        创建一篇新的论文开始写作
                      </Text>
                    </Card>
                  </Col>
                  
                  <Col xs={24} md={8}>
                    <Card 
                      hoverable 
                      onClick={() => router.push('/papers/simulation')}
                      style={{ 
                        textAlign: 'center', 
                        height: '100%',
                        backgroundColor: themeStyles.cardBackground,
                        borderColor: themeStyles.borderColor,
                        borderRadius: '12px',
                        boxShadow: darkMode 
                          ? '0 4px 6px rgba(0, 0, 0, 0.1)' 
                          : '0 4px 6px rgba(0, 0, 0, 0.05)'
                      }}
                    >
                      <ToolOutlined style={{ 
                        fontSize: 48, 
                        color: darkMode ? '#8B5CF6' : '#52c41a',
                        margin: '20px 0'
                      }} />
                      <Title level={4} style={{ 
                        marginTop: 16, 
                        color: themeStyles.textColor,
                        fontWeight: 600
                      }}>
                        仿真考试
                      </Title>
                      <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                        在模拟考试环境中练习论文写作
                      </Text>
                    </Card>
                  </Col>
                  
                  <Col xs={24} md={8}>
                    <Card 
                      hoverable 
                      onClick={() => router.push('/papers/samples')}
                      style={{ 
                        textAlign: 'center', 
                        height: '100%',
                        backgroundColor: themeStyles.cardBackground,
                        borderColor: themeStyles.borderColor,
                        borderRadius: '12px',
                        boxShadow: darkMode 
                          ? '0 4px 6px rgba(0, 0, 0, 0.1)' 
                          : '0 4px 6px rgba(0, 0, 0, 0.05)'
                      }}
                    >
                      <StarOutlined style={{ 
                        fontSize: 48, 
                        color: darkMode ? '#10B981' : '#faad14',
                        margin: '20px 0'
                      }} />
                      <Title level={4} style={{ 
                        marginTop: 16, 
                        color: themeStyles.textColor,
                        fontWeight: 600
                      }}>
                        范文库
                      </Title>
                      <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                        参考高质量范文提升写作水平
                      </Text>
                    </Card>
                  </Col>
                </Row>

                <Divider style={{ borderColor: themeStyles.borderColor }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <Text strong style={{ color: themeStyles.textColor }}>
                    我的论文
                  </Text>
                  <Button 
                    icon={<UnorderedListOutlined />} 
                    onClick={() => router.push('/papers/all')}
                  >
                    全部论文
                  </Button>
                </div>

                <PaperList 
                  papers={samplePapers.slice(0, 2)}
                  onView={handleViewPaper}
                  onEdit={handleEditPaper}
                  onViewEvaluation={handleViewEvaluation}
                  onDelete={handleDeletePaper}
                />

                <Card 
                  title="功能介绍"
                  style={{ 
                    backgroundColor: themeStyles.cardBackground,
                    borderColor: themeStyles.borderColor
                  }}
                >
                  <Text style={{ color: themeStyles.secondaryText }}>
                    论文写作模块通过以下方式帮助您提升论文写作水平：
                  </Text>
                  <ul>
                    <li>
                      <Text style={{ color: themeStyles.secondaryText }}>
                        智能论文编辑器，支持实时字数统计和格式检查
                      </Text>
                    </li>
                    <li>
                      <Text style={{ color: themeStyles.secondaryText }}>
                        AI智能评估，从内容、结构、表达、格式四个维度进行全面分析
                      </Text>
                    </li>
                    <li>
                      <Text style={{ color: themeStyles.secondaryText }}>
                        版本管理，随时查看和恢复历史版本
                      </Text>
                    </li>
                    <li>
                      <Text style={{ color: themeStyles.secondaryText }}>
                        仿真考试环境，模拟真实考试场景
                      </Text>
                    </li>
                    <li>
                      <Text style={{ color: themeStyles.secondaryText }}>
                        范文库参考，学习优秀论文的写作技巧
                      </Text>
                    </li>
                  </ul>
                </Card>
              </Space>
            </Card>
          </Col>
        </Row>
      </div>
    </App>
  );
};

export default PapersPage;