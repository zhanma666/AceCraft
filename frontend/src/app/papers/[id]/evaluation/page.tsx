'use client';

import React, { useEffect, useState } from 'react';
import { 
  Card, 
  Button, 
  Typography, 
  Space,
  App
} from 'antd';
import { 
  LeftOutlined, 
  RedoOutlined, 
  DownloadOutlined,
  FileTextOutlined,
  HomeOutlined
} from '@ant-design/icons';
import { useRouter, useParams } from 'next/navigation';
import { usePaperStore } from '../../../../store/paperStore';
import PaperEvaluation from '../../../../components/papers/PaperEvaluation';
import { useThemeStore } from '../../../../store/themeStore';

const { Title, Text } = Typography;

// 模拟评估数据
const mockEvaluationData = {
  id: 1,
  paperId: 1,
  aiModel: 'qwen-plus',
  contentScore: 85,
  structureScore: 78,
  expressionScore: 92,
  formatScore: 88,
  totalScore: 86,
  feedback: {
    content: '论文内容完整，论点清晰，但在某些技术细节上可以更加深入。建议增加更多实际案例来支撑论点。',
    structure: '整体结构合理，但部分段落之间的逻辑连接可以加强。建议在段落之间增加过渡语句。',
    expression: '语言表达流畅，专业术语使用准确。继续保持。',
    format: '格式基本符合要求，但需要注意标点符号的使用，特别是中英文标点混用的问题。'
  },
  createdAt: new Date()
};

const EvaluationPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi } = App.useApp();
  const router = useRouter();
  const { id } = useParams();
  const paperId = parseInt(id as string);
  
  const { 
    currentPaper, 
    paperEvaluation,
    fetchPaperById, 
    fetchPaperEvaluation,
    loading
  } = usePaperStore();
  
  const [evaluationData, setEvaluationData] = useState<any>(null);

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  useEffect(() => {
    if (paperId) {
      fetchPaperById(paperId);
      // 模拟获取评估数据
      setEvaluationData(mockEvaluationData);
    }
  }, [paperId, fetchPaperById]);

  const getColorByScore = (score: number) => {
    if (score >= 85) return '#52c41a'; // green
    if (score >= 70) return '#faad14'; // orange
    return '#ff4d4f'; // red
  };

  const handleRetry = () => {
    messageApi.info('重新评估功能即将上线');
  };

  const handleDownload = () => {
    messageApi.info('下载报告功能即将上线');
  };

  const handleEdit = () => {
    router.push(`/papers/${paperId}/edit`);
  };

  if (loading) {
    return (
      <App>
        <div 
          className="paper-evaluation"
          style={{ 
            minHeight: '100vh', 
            padding: '20px',
            backgroundColor: themeStyles.background
          }}
        >
          <Card
            style={{ 
              backgroundColor: themeStyles.cardBackground,
              borderColor: themeStyles.borderColor,
              borderRadius: '16px'
            }}
          >
            <Space direction="vertical" size="large" style={{ width: '100%', textAlign: 'center' }}>
              <Title level={3} style={{ color: themeStyles.textColor }}>
                正在生成评估报告...
              </Title>
              <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                AI正在对您的论文进行深度分析，请稍候
              </Text>
            </Space>
          </Card>
        </div>
      </App>
    );
  }

  if (!evaluationData) {
    return (
      <App>
        <div 
          className="paper-evaluation"
          style={{ 
            minHeight: '100vh', 
            padding: '20px',
            backgroundColor: themeStyles.background
          }}
        >
          <Card
            style={{ 
              backgroundColor: themeStyles.cardBackground,
              borderColor: themeStyles.borderColor,
              borderRadius: '16px'
            }}
          >
            <Space direction="vertical" size="large" style={{ width: '100%', textAlign: 'center' }}>
              <Title level={3} style={{ color: themeStyles.textColor }}>
                暂无论文评估数据
              </Title>
              <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                未找到论文评估数据
              </Text>
              <Button 
                type="primary" 
                onClick={() => router.push(`/papers/${paperId}/edit`)}
              >
                返回论文编辑
              </Button>
            </Space>
          </Card>
        </div>
      </App>
    );
  }

  return (
    <App>
      <div 
        className="paper-evaluation"
        style={{ 
          minHeight: '100vh', 
          padding: '20px',
          backgroundColor: themeStyles.background
        }}
      >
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
                <Button 
                  icon={<LeftOutlined />} 
                  onClick={() => router.push('/papers')}
                >
                  返回论文首页
                </Button>
                <Button 
                  icon={<HomeOutlined />} 
                  onClick={() => router.push('/')}
                >
                  返回主界面
                </Button>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                <div>
                  <Title level={2} style={{ margin: 0, color: themeStyles.textColor }}>
                    <FileTextOutlined /> 论文评估报告
                  </Title>
                  <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                    {currentPaper?.title}
                  </Text>
                </div>
                <div>
                  <Space>
                    <Button 
                      icon={<RedoOutlined />}
                      onClick={handleRetry}
                    >
                      重新评估
                    </Button>
                    <Button 
                      type="primary"
                      icon={<DownloadOutlined />}
                      onClick={handleDownload}
                    >
                      下载报告
                    </Button>
                  </Space>
                </div>
              </div>
            </div>

            <PaperEvaluation evaluation={evaluationData} />

            {/* 操作按钮 */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
              <Button 
                size="large" 
                icon={<RedoOutlined />}
                onClick={handleEdit}
              >
                继续编辑
              </Button>
              <Button 
                type="primary" 
                size="large" 
                icon={<DownloadOutlined />}
                onClick={handleDownload}
              >
                下载报告
              </Button>
            </div>
          </Space>
        </Card>
      </div>
    </App>
  );
};

export default EvaluationPage;