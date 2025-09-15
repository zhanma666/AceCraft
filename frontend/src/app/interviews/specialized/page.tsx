'use client';

import React, { useState, lazy, Suspense } from 'react';
import { 
  Card, 
  Button, 
  Typography, 
  Space,
  App,
  Select,
  Radio,
  Spin
} from 'antd';
import { 
  PlayCircleOutlined, 
  LeftOutlined,
  BarChartOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useThemeStore } from '../../../store/themeStore';
import { useInterviewStore } from '../../../store/interviewStore';
import { InterviewService } from '@/features/interview/services/interviewService';
import { InterviewSessionData } from '../../../store/interviewStore';

const SpecializedTrainingCard = lazy(() => import('../../../components/interview/SpecializedTrainingCard'));

const { Title, Text } = Typography;
const { Option } = Select;

const SpecializedTrainingPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi } = App.useApp();
  const router = useRouter();
  const { setCurrentSession, addInterviewRecord } = useInterviewStore();
  const [selectedPosition, setSelectedPosition] = useState('');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [loading, setLoading] = useState(false);

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  const positions = [
    { value: '软考高级-信息系统项目管理师', label: '软考高级-信息系统项目管理师' },
    { value: '软考高级-系统架构设计师', label: '软考高级-系统架构设计师' },
    { value: '软考高级-网络规划设计师', label: '软考高级-网络规划设计师' },
    { value: '项目经理', label: '项目经理' },
    { value: '技术架构师', label: '技术架构师' },
    { value: '产品经理', label: '产品经理' },
    { value: 'Java高级工程师', label: 'Java高级工程师' },
    { value: '前端高级工程师', label: '前端高级工程师' },
  ];

  const handleStartTraining = async (topic: string) => {
    setLoading(true);
    messageApi.loading('正在准备专项训练...', 0);
    
    try {
      // 设置面试会话数据
      const sessionData: InterviewSessionData = {
        position: selectedPosition || '专项突击训练',
        difficulty: difficulty,
        startTime: Date.now(),
        endTime: 0,
        questions: [],
        answers: [],
        transcript: '',
        // 添加分析结果占位符
        analysis: {
          video: null,
          audio: null,
          technical: null
        }
      };
      
      setCurrentSession(sessionData);
      
      // 添加面试记录
      addInterviewRecord({
        date: new Date().toISOString(),
        position: selectedPosition || '专项突击训练',
        overallScore: Math.floor(Math.random() * 40) + 60, // 模拟分数 60-100
        duration: `${Math.floor(Math.random() * 10) + 5}分${Math.floor(Math.random() * 60)}秒`,
        type: '专项突击', // 添加记录类型
        dimensions: [
          { name: '表达能力', score: Math.floor(Math.random() * 40) + 60, description: '语言表达清晰流畅' },
          { name: '逻辑能力', score: Math.floor(Math.random() * 40) + 60, description: '思维逻辑清晰' },
          { name: '技术深度', score: Math.floor(Math.random() * 40) + 60, description: '具备扎实的技术基础' },
          { name: '项目展现力', score: Math.floor(Math.random() * 40) + 60, description: '能够清楚地描述项目经历' },
          { name: '岗位契合度', score: Math.floor(Math.random() * 40) + 60, description: '与目标岗位要求匹配' }
        ],
        skills: [
          { name: topic, score: Math.floor(Math.random() * 40) + 60, evaluation: '具备相关技能基础', recommendation: '深入学习相关技术', reference: 'https://example.com' }
        ],
        contentAnalysis: {
          keywordMatch: '关键词匹配度较高',
          logicStructure: '回答结构清晰',
          completeness: '内容完整'
        },
        expressionAnalysis: {
          paceFluency: '语速适中，表达流畅',
          tone: '语调自然'
        },
        visualAnalysis: {
          microExpression: '表情自然',
          posture: '姿态端正'
        }
      });
      
      // 跳转到面试会话页面
      messageApi.destroy();
      router.push('/interviews/session');
    } catch (error) {
      messageApi.destroy();
      messageApi.error('启动专项训练失败');
      console.error('启动专项训练失败:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <App>
      <div 
        className="specialized-training-page"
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
                  <PlayCircleOutlined /> 专项突击
                </Title>
                <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                  针对特定技能的专项面试训练
                </Text>
              </div>
            </div>

            <Card 
              title="训练设置"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <div>
                  <Text strong style={{ color: themeStyles.textColor, display: 'block', marginBottom: 8 }}>
                    应聘职位:
                  </Text>
                  <Select
                    style={{ width: '100%' }}
                    placeholder="请选择应聘职位"
                    value={selectedPosition}
                    onChange={setSelectedPosition}
                  >
                    {positions.map((pos: { value: string; label: string }) => (
                      <Option key={pos.value} value={pos.value}>
                        <Text style={{ color: themeStyles.textColor }}>
                          {pos.label}
                        </Text>
                      </Option>
                    ))}
                  </Select>
                </div>

                <div>
                  <Text strong style={{ color: themeStyles.textColor, display: 'block', marginBottom: 8 }}>
                    训练难度:
                  </Text>
                  <Radio.Group 
                    value={difficulty} 
                    onChange={(e) => setDifficulty(e.target.value)}
                    style={{ width: '100%' }}
                  >
                    <Space direction="vertical" style={{ width: '100%' }}>
                      <Radio value="easy" style={{ color: themeStyles.textColor }}>
                        <Space>
                          <Text style={{ color: themeStyles.textColor }}>简单</Text>
                          <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                            适合初级岗位或初次面试练习
                          </Text>
                        </Space>
                      </Radio>
                      <Radio value="medium" style={{ color: themeStyles.textColor }}>
                        <Space>
                          <Text style={{ color: themeStyles.textColor }}>中等</Text>
                          <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                            适合大多数岗位，问题有一定深度
                          </Text>
                        </Space>
                      </Radio>
                      <Radio value="hard" style={{ color: themeStyles.textColor }}>
                        <Space>
                          <Text style={{ color: themeStyles.textColor }}>困难</Text>
                          <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                            适合高级岗位或深度技术考察
                          </Text>
                        </Space>
                      </Radio>
                    </Space>
                  </Radio.Group>
                </div>
                
              </Space>
            </Card>


            <Suspense fallback={<Spin size="large" />}>
              <SpecializedTrainingCard 
                themeStyles={themeStyles} 
                onStartTraining={handleStartTraining}
              />
            </Suspense>
          </Space>
        </Card>
      </div>
    </App>
  );
};

export default SpecializedTrainingPage;