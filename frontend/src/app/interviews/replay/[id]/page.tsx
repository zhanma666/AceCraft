'use client';

import React, { useState } from 'react';
import { 
  Card, 
  Button, 
  Typography, 
  Space,
  App,
  Row,
  Col
} from 'antd';
import { 
  LeftOutlined,
  VideoCameraOutlined,
  HistoryOutlined
} from '@ant-design/icons';
import { useRouter, useParams } from 'next/navigation';
import { useThemeStore } from '../../../../store/themeStore';
import { useInterviewStore } from '../../../../store/interviewStore';

const { Title, Text } = Typography;

// 模拟面试记录数据
const mockInterviewData = {
  id: 1,
  date: '2023-06-15 14:30',
  position: '软考高级-信息系统项目管理师',
  duration: '28分钟',
  score: 85,
  type: '模拟面试',
  questions: [
    "请介绍一下您在项目管理方面的经验。",
    "如何处理项目中的风险和变更管理？",
    "在团队协作中，您如何解决冲突？",
    "请描述一个您成功领导的项目案例。",
    "您如何评估项目的成功与否？"
  ],
  answers: [
    "我有超过5年的项目管理经验，曾负责多个大型IT项目。",
    "我会定期进行风险评估，并制定相应的应对策略。",
    "我倾向于通过开放沟通和寻求共同点来解决冲突。",
    "我曾领导一个ERP系统实施项目，成功按时交付并节省了15%的成本。",
    "我会从时间、成本、质量以及客户满意度等多个维度评估项目。"
  ]
};

const InterviewReplayPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi } = App.useApp();
  const router = useRouter();
  const params = useParams();
  const { currentSession } = useInterviewStore();
  const [interviewData] = useState(mockInterviewData);

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  return (
    <App>
      <div 
        className="interview-replay-page"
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
                  onClick={() => router.push('/interviews/report')}
                >
                  返回报告列表
                </Button>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Title level={2} style={{ color: themeStyles.textColor }}>
                  <VideoCameraOutlined /> 面试回放
                </Title>
                <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                  {interviewData.position} - {interviewData.date}
                </Text>
              </div>
            </div>

            <Row gutter={24}>
              <Col xs={24} lg={16}>
                <Card 
                  title="面试视频回放"
                  style={{ 
                    backgroundColor: themeStyles.cardBackground,
                    borderColor: themeStyles.borderColor
                  }}
                >
                  <div style={{ 
                    width: '100%', 
                    height: '400px', 
                    backgroundColor: darkMode ? '#111827' : '#f0f2f5',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <VideoCameraOutlined style={{ fontSize: '48px', color: themeStyles.secondaryText }} />
                    <Text style={{ color: themeStyles.secondaryText, marginLeft: '16px' }}>
                      面试视频回放区域
                    </Text>
                  </div>
                </Card>
              </Col>
              
              <Col xs={24} lg={8}>
                <Card 
                  title="面试信息"
                  style={{ 
                    backgroundColor: themeStyles.cardBackground,
                    borderColor: themeStyles.borderColor,
                    height: '100%'
                  }}
                >
                  <Space direction="vertical">
                    <div>
                      <Text strong style={{ color: themeStyles.textColor }}>职位:</Text>
                      <Text style={{ color: themeStyles.secondaryText, marginLeft: '8px' }}>{interviewData.position}</Text>
                    </div>
                    <div>
                      <Text strong style={{ color: themeStyles.textColor }}>日期:</Text>
                      <Text style={{ color: themeStyles.secondaryText, marginLeft: '8px' }}>
                        <HistoryOutlined /> {interviewData.date}
                      </Text>
                    </div>
                    <div>
                      <Text strong style={{ color: themeStyles.textColor }}>时长:</Text>
                      <Text style={{ color: themeStyles.secondaryText, marginLeft: '8px' }}>{interviewData.duration}</Text>
                    </div>
                    <div>
                      <Text strong style={{ color: themeStyles.textColor }}>得分:</Text>
                      <Text strong style={{ color: themeStyles.textColor, marginLeft: '8px' }}>{interviewData.score}分</Text>
                    </div>
                    <div>
                      <Text strong style={{ color: themeStyles.textColor }}>类型:</Text>
                      <Text style={{ color: themeStyles.secondaryText, marginLeft: '8px' }}>{interviewData.type}</Text>
                    </div>
                  </Space>
                </Card>
              </Col>
            </Row>

            <Card 
              title="面试问题与回答"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                {interviewData.questions.map((question, index) => (
                  <Card 
                    key={index}
                    size="small"
                    style={{ 
                      backgroundColor: darkMode ? '#111827' : '#f9f9f9',
                      borderColor: themeStyles.borderColor
                    }}
                  >
                    <div>
                      <Text strong style={{ color: themeStyles.textColor }}>
                        Q{index + 1}: {question}
                      </Text>
                    </div>
                    <div style={{ marginTop: '8px' }}>
                      <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                        A: {interviewData.answers[index]}
                      </Text>
                    </div>
                  </Card>
                ))}
              </Space>
            </Card>
          </Space>
        </Card>
      </div>
    </App>
  );
};

export default InterviewReplayPage;