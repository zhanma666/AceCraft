'use client';

import React, { useState, lazy, Suspense } from 'react';
import { 
  Card, 
  Button, 
  Typography, 
  Space,
  App,
  Spin
} from 'antd';
import { 
  FileSearchOutlined, 
  LeftOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useThemeStore } from '../../../store/themeStore';
import { useInterviewStore } from '../../../store/interviewStore';

const InterviewForecastCard = lazy(() => import('../../../components/interview/InterviewForecastCard'));

const { Title, Text } = Typography;

const InterviewForecastPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi } = App.useApp();
  const router = useRouter();
  const { setCurrentSession } = useInterviewStore();

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  // 处理面试押题开始
  const handleStartForecast = async (position: string, jdContent: string, resumeFile: File | null, questions?: string[]) => {
    try {
      // 设置当前会话数据
      const sessionData: any = {
        position,
        jdContent,
        startTime: Date.now(),
        endTime: 0,
        questions: questions || [],
        answers: [],
        transcript: ''
      };
      
      // 如果有简历文件，添加到会话数据中
      if (resumeFile) {
        sessionData.resume = {
          name: resumeFile.name,
          url: URL.createObjectURL(resumeFile)
        };
      }
      
      setCurrentSession(sessionData);
      
      messageApi.success(`开始押题面试: ${position}`);
      router.push('/interviews/session');
    } catch (error) {
      messageApi.error('启动面试失败，请重试');
      console.error('Error starting forecast:', error);
    }
  };

  return (
    <App>
      <div 
        className="interview-forecast-page"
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
                  onClick={() => router.push('/interviews')}
                >
                  返回面试首页
                </Button>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Title level={2} style={{ color: themeStyles.textColor }}>
                  <FileSearchOutlined /> 面试押题
                </Title>
                <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                  基于大数据的热门题目预测
                </Text>
              </div>
            </div>

            <Suspense fallback={<Spin size="large" />}>
              <InterviewForecastCard 
                themeStyles={themeStyles}
                onStartForecast={handleStartForecast}
                darkMode={darkMode}
              />
            </Suspense>
          </Space>
        </Card>
      </div>
    </App>
  );
};

export default InterviewForecastPage;