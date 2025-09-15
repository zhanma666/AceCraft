'use client';

import React, { useEffect } from 'react';
import { 
  Card, 
  Button, 
  Typography, 
  Space,
  App,
  Progress,
  Tag,
  Descriptions,
  Row,
  Col,
  List,
  Divider,
  Rate
} from 'antd';
import { 
  BarChartOutlined, 
  LeftOutlined, 
  RedoOutlined,
  DownloadOutlined,
  HomeOutlined,
  AudioOutlined,
  VideoCameraOutlined,
  MessageOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useThemeStore } from '../../../store/themeStore';
import { useInterviewStore } from '../../../store/interviewStore';

const { Title, Text } = Typography;

const InterviewAnalysisPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi } = App.useApp();
  const router = useRouter();
  const { currentSession, addInterviewRecord } = useInterviewStore();

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  // 计算面试时长
  const calculateDuration = () => {
    if (!currentSession) return '0分钟';
    
    const durationMs = currentSession.endTime - currentSession.startTime;
    const durationMin = Math.floor(durationMs / 60000);
    return `${durationMin}分钟`;
  };

  // 生成模拟分析数据（实际应用中会从阿里云服务获取）
  const generateAnalysisData = () => {
    // 在实际应用中，这里应该是基于用户实际表现的AI分析结果
    const overallScore = Math.floor(Math.random() * 20) + 75; // 75-95之间的随机分数
    const technicalScore = Math.floor(Math.random() * 20) + 70; // 70-90之间的随机分数
    const communicationScore = Math.floor(Math.random() * 20) + 75; // 75-95之间的随机分数
    const problemSolvingScore = Math.floor(Math.random() * 20) + 70; // 70-90之间的随机分数
    const timeManagementScore = Math.floor(Math.random() * 20) + 70; // 70-90之间的随机分数
    const expressionScore = Math.floor(Math.random() * 20) + 75; // 75-95之间的随机分数
    const visualScore = Math.floor(Math.random() * 20) + 70; // 70-90之间的随机分数
    
    return {
      overallScore,
      technicalScore,
      communicationScore,
      problemSolvingScore,
      timeManagementScore,
      expressionScore,
      visualScore,
      strengths: [
        '技术基础扎实，具备丰富的项目经验',
        '表达清晰流畅，逻辑性强',
        '问题分析能力突出，能抓住关键点'
      ],
      improvements: [
        '可以更详细地描述技术细节',
        '建议增加具体的数据支撑',
        '时间分配可以更均衡'
      ],
      recommendations: [
        '加强对系统设计原理的理解',
        '准备更多关于团队协作的案例',
        '练习在有限时间内完整回答问题'
      ],
      // 内容分析
      contentAnalysis: [
        { criteria: '切题度', score: technicalScore, feedback: '回答紧扣问题核心，展示出对领域的深入理解' },
        { criteria: '论据支撑', score: problemSolvingScore, feedback: '能结合具体项目经验进行论证，具有说服力' },
        { criteria: '逻辑性', score: communicationScore, feedback: '回答结构清晰，层次分明' }
      ],
      // 表达分析
      expressionAnalysis: [
        { criteria: '语速控制', score: expressionScore, feedback: '语速适中，表达清晰' },
        { criteria: '流畅度', score: communicationScore, feedback: '语言流畅，较少出现停顿和重复' },
        { criteria: '专业术语', score: technicalScore, feedback: '专业术语使用准确恰当' }
      ],
      // 视觉表现分析
      visualAnalysis: [
        { criteria: '眼神交流', score: visualScore, feedback: '保持良好的眼神交流，显得自信' },
        { criteria: '肢体语言', score: expressionScore, feedback: '适当的肢体语言增强了表达效果' },
        { criteria: '面部表情', score: visualScore, feedback: '表情自然，与内容相匹配' }
      ]
    };
  };

  const analysisData = generateAnalysisData();

  // 在页面加载时保存面试记录
  useEffect(() => {
    if (currentSession) {
      // 保存面试记录到历史记录中
      addInterviewRecord({
        date: new Date().toISOString().split('T')[0],
        position: currentSession.position,
        overallScore: analysisData.overallScore,
        duration: calculateDuration(),
        // 以下数据在实际应用中应该是基于AI分析生成的
        dimensions: [
          { name: '表达能力', score: analysisData.communicationScore, description: '语言表达清晰流畅，逻辑性强' },
          { name: '逻辑能力', score: analysisData.problemSolvingScore, description: '思维逻辑清晰，分析问题有条理' },
          { name: '技术深度', score: analysisData.technicalScore, description: '具备扎实的技术基础，但在某些领域还需深入' },
          { name: '项目展现力', score: analysisData.problemSolvingScore, description: '能结合实际项目经验，但案例描述可更具体' },
          { name: '岗位契合度', score: analysisData.timeManagementScore, description: '展现的能力与岗位要求较为匹配' }
        ]
      });
    }
  }, [currentSession]);

  const handleRestart = () => {
    router.push('/interviews/session');
  };

  const handleDownloadReport = () => {
    messageApi.success('报告下载功能即将上线');
  };

  return (
    <App>
      <div 
        className="interview-analysis"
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
                {/* 根据界面导航与按钮设计规范，只保留一个返回按钮 */}
              </div>
              <Title level={2} style={{ color: themeStyles.textColor }}>
                <BarChartOutlined /> 面试分析报告
              </Title>
              <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                面试表现分析和改进建议
              </Text>
            </div>

            <Card 
              title="综合评分"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <Row gutter={24}>
                <Col xs={24} lg={8}>
                  <div style={{ textAlign: 'center' }}>
                    <Progress 
                      type="circle" 
                      percent={analysisData.overallScore} 
                      width={120}
                      strokeColor={
                        analysisData.overallScore >= 85 ? '#52c41a' : 
                        analysisData.overallScore >= 70 ? '#1890ff' : '#faad14'
                      }
                    />
                    <Title level={4} style={{ marginTop: 16, color: themeStyles.textColor }}>
                      综合得分
                    </Title>
                  </div>
                </Col>
                <Col xs={24} lg={16}>
                  <Descriptions 
                    column={1} 
                    layout="horizontal"
                    labelStyle={{ color: themeStyles.secondaryText }}
                    contentStyle={{ color: themeStyles.textColor }}
                  >
                    <Descriptions.Item label="面试岗位">
                      {currentSession?.position || '未指定'}
                    </Descriptions.Item>
                    <Descriptions.Item label="面试时长">
                      {calculateDuration()}
                    </Descriptions.Item>
                    <Descriptions.Item label="面试日期">
                      {new Date().toLocaleDateString('zh-CN')}
                    </Descriptions.Item>
                  </Descriptions>
                </Col>
              </Row>
            </Card>

            <Row gutter={24}>
              <Col xs={24} md={8}>
                <Card 
                  title={
                    <span>
                      <AudioOutlined /> 表达能力
                    </span>
                  }
                  style={{ 
                    backgroundColor: themeStyles.cardBackground,
                    borderColor: themeStyles.borderColor,
                    height: '100%'
                  }}
                >
                  <div style={{ textAlign: 'center' }}>
                    <Progress 
                      type="circle" 
                      percent={analysisData.expressionScore} 
                      width={100}
                      strokeColor={
                        analysisData.expressionScore >= 85 ? '#52c41a' : 
                        analysisData.expressionScore >= 70 ? '#1890ff' : '#faad14'
                      }
                    />
                    <Text style={{ display: 'block', marginTop: 12, color: themeStyles.textColor }}>
                      语言表达与沟通
                    </Text>
                  </div>
                </Card>
              </Col>
              <Col xs={24} md={8}>
                <Card 
                  title={
                    <span>
                      <MessageOutlined /> 技术深度
                    </span>
                  }
                  style={{ 
                    backgroundColor: themeStyles.cardBackground,
                    borderColor: themeStyles.borderColor,
                    height: '100%'
                  }}
                >
                  <div style={{ textAlign: 'center' }}>
                    <Progress 
                      type="circle" 
                      percent={analysisData.technicalScore} 
                      width={100}
                      strokeColor={
                        analysisData.technicalScore >= 85 ? '#52c41a' : 
                        analysisData.technicalScore >= 70 ? '#1890ff' : '#faad14'
                      }
                    />
                    <Text style={{ display: 'block', marginTop: 12, color: themeStyles.textColor }}>
                      技术知识与应用
                    </Text>
                  </div>
                </Card>
              </Col>
              <Col xs={24} md={8}>
                <Card 
                  title={
                    <span>
                      <VideoCameraOutlined /> 视觉表现
                    </span>
                  }
                  style={{ 
                    backgroundColor: themeStyles.cardBackground,
                    borderColor: themeStyles.borderColor,
                    height: '100%'
                  }}
                >
                  <div style={{ textAlign: 'center' }}>
                    <Progress 
                      type="circle" 
                      percent={analysisData.visualScore} 
                      width={100}
                      strokeColor={
                        analysisData.visualScore >= 85 ? '#52c41a' : 
                        analysisData.visualScore >= 70 ? '#1890ff' : '#faad14'
                      }
                    />
                    <Text style={{ display: 'block', marginTop: 12, color: themeStyles.textColor }}>
                      仪态与表现力
                    </Text>
                  </div>
                </Card>
              </Col>
            </Row>

            <Card 
              title="详细分析"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <Row gutter={24}>
                <Col xs={24} md={8}>
                  <Card 
                    title="内容分析" 
                    size="small"
                    style={{ 
                      backgroundColor: themeStyles.cardBackground,
                      borderColor: themeStyles.borderColor
                    }}
                  >
                    <Space direction="vertical" style={{ width: '100%' }}>
                      {analysisData.contentAnalysis.map((item, index) => (
                        <div key={index}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                            <Text style={{ color: themeStyles.textColor }}>{item.criteria}</Text>
                            <Text strong style={{ color: themeStyles.textColor }}>{item.score}分</Text>
                          </div>
                          <Progress 
                            percent={item.score} 
                            size="small" 
                            strokeColor={
                              item.score >= 85 ? '#52c41a' : 
                              item.score >= 70 ? '#1890ff' : '#faad14'
                            }
                          />
                          <Text type="secondary" style={{ fontSize: '12px', color: themeStyles.secondaryText }}>
                            {item.feedback}
                          </Text>
                        </div>
                      ))}
                    </Space>
                  </Card>
                </Col>
                <Col xs={24} md={8}>
                  <Card 
                    title="表达分析" 
                    size="small"
                    style={{ 
                      backgroundColor: themeStyles.cardBackground,
                      borderColor: themeStyles.borderColor
                    }}
                  >
                    <Space direction="vertical" style={{ width: '100%' }}>
                      {analysisData.expressionAnalysis.map((item, index) => (
                        <div key={index}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                            <Text style={{ color: themeStyles.textColor }}>{item.criteria}</Text>
                            <Text strong style={{ color: themeStyles.textColor }}>{item.score}分</Text>
                          </div>
                          <Progress 
                            percent={item.score} 
                            size="small" 
                            strokeColor={
                              item.score >= 85 ? '#52c41a' : 
                              item.score >= 70 ? '#1890ff' : '#faad14'
                            }
                          />
                          <Text type="secondary" style={{ fontSize: '12px', color: themeStyles.secondaryText }}>
                            {item.feedback}
                          </Text>
                        </div>
                      ))}
                    </Space>
                  </Card>
                </Col>
                <Col xs={24} md={8}>
                  <Card 
                    title="视觉表现分析" 
                    size="small"
                    style={{ 
                      backgroundColor: themeStyles.cardBackground,
                      borderColor: themeStyles.borderColor
                    }}
                  >
                    <Space direction="vertical" style={{ width: '100%' }}>
                      {analysisData.visualAnalysis.map((item, index) => (
                        <div key={index}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                            <Text style={{ color: themeStyles.textColor }}>{item.criteria}</Text>
                            <Text strong style={{ color: themeStyles.textColor }}>{item.score}分</Text>
                          </div>
                          <Progress 
                            percent={item.score} 
                            size="small" 
                            strokeColor={
                              item.score >= 85 ? '#52c41a' : 
                              item.score >= 70 ? '#1890ff' : '#faad14'
                            }
                          />
                          <Text type="secondary" style={{ fontSize: '12px', color: themeStyles.secondaryText }}>
                            {item.feedback}
                          </Text>
                        </div>
                      ))}
                    </Space>
                  </Card>
                </Col>
              </Row>
            </Card>

            <Card 
              title="评价与建议"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <Row gutter={24}>
                <Col xs={24} md={12}>
                  <Title level={5} style={{ color: themeStyles.textColor }}>优势亮点</Title>
                  <List
                    dataSource={analysisData.strengths}
                    renderItem={(item, index) => (
                      <List.Item style={{ 
                        backgroundColor: themeStyles.cardBackground,
                        border: 'none',
                        padding: '4px 0'
                      }}>
                        <Text style={{ color: themeStyles.textColor }}>• {item}</Text>
                      </List.Item>
                    )}
                  />
                </Col>
                <Col xs={24} md={12}>
                  <Title level={5} style={{ color: themeStyles.textColor }}>改进建议</Title>
                  <List
                    dataSource={analysisData.improvements}
                    renderItem={(item, index) => (
                      <List.Item style={{ 
                        backgroundColor: themeStyles.cardBackground,
                        border: 'none',
                        padding: '4px 0'
                      }}>
                        <Text style={{ color: themeStyles.textColor }}>• {item}</Text>
                      </List.Item>
                    )}
                  />
                </Col>
              </Row>
              
              <Divider style={{ borderColor: themeStyles.borderColor }} />
              
              <Title level={5} style={{ color: themeStyles.textColor }}>后续学习建议</Title>
              <List
                dataSource={analysisData.recommendations}
                renderItem={(item, index) => (
                  <List.Item style={{ 
                    backgroundColor: themeStyles.cardBackground,
                    border: 'none',
                    padding: '4px 0'
                  }}>
                    <Text style={{ color: themeStyles.textColor }}>• {item}</Text>
                  </List.Item>
                )}
              />
            </Card>

            <div style={{ textAlign: 'center' }}>
              <Space size="large">
                <Button 
                  icon={<RedoOutlined />} 
                  onClick={handleRestart}
                  size="large"
                >
                  重新面试
                </Button>
                <Button 
                  icon={<DownloadOutlined />} 
                  onClick={handleDownloadReport}
                  size="large"
                  type="primary"
                >
                  下载报告
                </Button>
              </Space>
            </div>
          </Space>
        </Card>
      </div>
    </App>
  );
};

export default InterviewAnalysisPage;