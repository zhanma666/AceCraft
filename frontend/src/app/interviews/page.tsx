'use client';

import React, { useState, lazy, Suspense } from 'react';
import { 
  Card, 
  Button, 
  Typography, 
  Space,
  App,
  Row,
  Col,
  Divider,
  Skeleton,
  Select
} from 'antd';
import { 
  VideoCameraOutlined, 
  LeftOutlined, 
  PlayCircleOutlined,
  HistoryOutlined,
  BarChartOutlined,
  AimOutlined,
  FileSearchOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useThemeStore } from '../../store/themeStore';
import { useInterviewStore } from '../../store/interviewStore';
import { usePerformanceMonitor } from '../../hooks/usePerformanceMonitor';

// 动态导入组件以实现代码分割
const FeatureIntroCard = lazy(() => import('../../components/interview/FeatureIntroCard'));
const PreparationTipsCard = lazy(() => import('../../components/interview/PreparationTipsCard'));

const { Title, Text } = Typography;
const { Option } = Select;

const InterviewsPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi } = App.useApp();
  const router = useRouter();
  const { setCurrentSession } = useInterviewStore();

  // 性能监控
  usePerformanceMonitor('InterviewsPage');

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  const handleViewHistory = () => {
    // 跳转到面试历史页面查看录屏记录
    router.push('/interviews/history');
  };

  const handleViewReport = () => {
    // 跳转到面试报告页面
    router.push('/interviews/report');
  };

  // 处理功能卡片点击事件
  const handleFunctionClick = (functionType: string) => {
    switch (functionType) {
      case 'simulated':
        router.push('/interviews/simulated');
        break;
      case 'specialized':
        router.push('/interviews/specialized');
        break;
      case 'forecast':
        router.push('/interviews/forecast');
        break;
      default:
        messageApi.warning('功能即将上线');
    }
  };

  return (
    <App>
      <div 
        className="interviews-page"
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
                  onClick={() => router.push('/')}
                >
                  返回主界面
                </Button>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Title level={2} style={{ color: themeStyles.textColor }}>
                  <VideoCameraOutlined /> AI智能面试系统
                </Title>
                <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                  基于AI技术的智能面试练习系统，助您提升面试技巧和通过率
                </Text>
              </div>
            </div>


            <Row gutter={24}>
              <Col xs={24} md={6}>
                <Suspense fallback={<Skeleton active />}>
                  <Card 
                    hoverable
                    onClick={() => handleFunctionClick('simulated')}
                    style={{ 
                      textAlign: 'center', 
                      backgroundColor: themeStyles.cardBackground,
                      borderColor: themeStyles.borderColor,
                      cursor: 'pointer',
                      height: '100%'
                    }}
                  >
                    <div style={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      height: '100%',
                      padding: '20px 0'
                    }}>
                      <VideoCameraOutlined style={{ fontSize: '48px', color: '#1890ff', marginBottom: 16 }} />
                      <Title level={4} style={{ color: themeStyles.textColor, marginBottom: 8 }}>
                        模拟面试
                      </Title>
                      <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                        基于简历和岗位的智能模拟面试
                      </Text>
                    </div>
                  </Card>
                </Suspense>
              </Col>
              <Col xs={24} md={6}>
                <Suspense fallback={<Skeleton active />}>
                  <Card 
                    hoverable
                    onClick={() => handleFunctionClick('specialized')}
                    style={{ 
                      textAlign: 'center', 
                      backgroundColor: themeStyles.cardBackground,
                      borderColor: themeStyles.borderColor,
                      cursor: 'pointer',
                      height: '100%'
                    }}
                  >
                    <div style={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      height: '100%',
                      padding: '20px 0'
                    }}>
                      <PlayCircleOutlined style={{ fontSize: '48px', color: '#52c41a', marginBottom: 16 }} />
                      <Title level={4} style={{ color: themeStyles.textColor, marginBottom: 8 }}>
                        专项突击
                      </Title>
                      <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                        针对特定技能的强化训练
                      </Text>
                    </div>
                  </Card>
                </Suspense>
              </Col>
              <Col xs={24} md={6}>
                <Suspense fallback={<Skeleton active />}>
                  <Card 
                    hoverable
                    onClick={() => handleFunctionClick('forecast')}
                    style={{ 
                      textAlign: 'center', 
                      backgroundColor: themeStyles.cardBackground,
                      borderColor: themeStyles.borderColor,
                      cursor: 'pointer',
                      height: '100%'
                    }}
                  >
                    <div style={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      height: '100%',
                      padding: '20px 0'
                    }}>
                      <FileSearchOutlined style={{ fontSize: '48px', color: '#faad14', marginBottom: 16 }} />
                      <Title level={4} style={{ color: themeStyles.textColor, marginBottom: 8 }}>
                        面试押题
                      </Title>
                      <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                        基于大数据的热门题目预测
                      </Text>
                    </div>
                  </Card>
                </Suspense>
              </Col>
              <Col xs={24} md={6}>
                <Suspense fallback={<Skeleton active />}>
                  <Card 
                    hoverable
                    onClick={() => router.push('/interviews/report')}
                    style={{ 
                      textAlign: 'center', 
                      backgroundColor: themeStyles.cardBackground,
                      borderColor: themeStyles.borderColor,
                      cursor: 'pointer',
                      height: '100%'
                    }}
                  >
                    <div style={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      height: '100%',
                      padding: '20px 0'
                    }}>
                      <BarChartOutlined style={{ fontSize: '48px', color: '#722ed1', marginBottom: 16 }} />
                      <Title level={4} style={{ color: themeStyles.textColor, marginBottom: 8 }}>
                        分析报告
                      </Title>
                      <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                        查看面试表现分析和改进建议
                      </Text>
                    </div>
                  </Card>
                </Suspense>
              </Col>
            </Row>

            <Divider style={{ borderColor: themeStyles.borderColor }} />

            <Divider style={{ borderColor: themeStyles.borderColor }} />

            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Suspense fallback={<Skeleton active />}>
                  <FeatureIntroCard themeStyles={themeStyles} />
                </Suspense>
              </Col>
              <Col xs={24} md={12}>
                <Suspense fallback={<Skeleton active />}>
                  <PreparationTipsCard themeStyles={themeStyles} />
                </Suspense>
              </Col>
            </Row>

            <Divider style={{ borderColor: themeStyles.borderColor }} />

          </Space>
        </Card>
      </div>
    </App>
  );
};

export default InterviewsPage;