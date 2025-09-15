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
  BarChartOutlined,
  RadarChartOutlined,
  CommentOutlined,
  BulbOutlined
} from '@ant-design/icons';
import { useRouter, useParams } from 'next/navigation';
import { useThemeStore } from '../../../../store/themeStore';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer
} from 'recharts';

const { Title, Text } = Typography;

// 模拟面试记录数据
const mockInterviewData = {
  id: 1,
  date: '2023-06-15 14:30',
  position: '软考高级-信息系统项目管理师',
  duration: '28分钟',
  score: 85,
  type: '模拟面试'
};

const InterviewAnalysisPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi } = App.useApp();
  const router = useRouter();
  const params = useParams();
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
        className="interview-analysis-page"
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
                  <BarChartOutlined /> 面试分析报告
                </Title>
                <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                  {interviewData.position} - {interviewData.date}
                </Text>
              </div>
            </div>

            {/* 上面三分之二的部分 */}
            <Row gutter={24}>
              {/* 左侧：雷达图和能力分析小结 */}
              <Col xs={24} lg={12}>
                <Card 
                  title={<span><RadarChartOutlined /> 能力分析概览</span>}
                  style={{ 
                    backgroundColor: themeStyles.cardBackground,
                    borderColor: themeStyles.borderColor,
                    height: '100%'
                  }}
                >
                  <Space direction="vertical" size="large" style={{ width: '100%' }}>
                    <div style={{ 
                      width: '100%', 
                      height: '300px', 
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {/* 雷达图显示区域 */}
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={[
                          { subject: '表达能力', A: 85, fullMark: 100 },
                          { subject: '逻辑能力', A: 90, fullMark: 100 },
                          { subject: '技术深度', A: 75, fullMark: 100 },
                          { subject: '项目展现力', A: 80, fullMark: 100 },
                          { subject: '岗位契合度', A: 88, fullMark: 100 },
                        ]}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="subject" />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} />
                          <Radar name="能力评分" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                    
                    <div>
                      <Title level={4} style={{ color: themeStyles.textColor }}>
                        能力分析小结
                      </Title>
                      <div style={{ 
                        padding: '12px',
                        backgroundColor: darkMode ? '#111827' : '#f9f9f9',
                        borderRadius: '4px'
                      }}>
                        <Text style={{ color: themeStyles.textColor }}>
                          本次面试整体表现良好，在逻辑思维和岗位契合度方面表现突出，但在技术深度方面还有提升空间。
                          建议加强相关技术领域的深入学习，提升解决复杂技术问题的能力。
                        </Text>
                      </div>
                    </div>
                  </Space>
                </Card>
              </Col>
              
              {/* 右侧：五个指标的评分、评价和建议 */}
              <Col xs={24} lg={12}>
                <Card 
                  title={<span><CommentOutlined /> 详细能力评估</span>}
                  style={{ 
                    backgroundColor: themeStyles.cardBackground,
                    borderColor: themeStyles.borderColor,
                    height: '100%'
                  }}
                >
                  <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                    {[
                      { 
                        name: '表达能力', 
                        score: 85, 
                        evaluation: '语言表达清晰流畅，能够准确传达自己的观点',
                        suggestion: '建议进一步提升表达的逻辑性和结构性'
                      },
                      { 
                        name: '逻辑能力', 
                        score: 90, 
                        evaluation: '思维逻辑清晰，能够有条理地分析和解决问题',
                        suggestion: '继续保持并优化逻辑推理能力'
                      },
                      { 
                        name: '技术深度', 
                        score: 75, 
                        evaluation: '具备扎实的技术基础，但在某些领域深度不够',
                        suggestion: '建议深入学习核心技术原理和最佳实践'
                      },
                      { 
                        name: '项目展现力', 
                        score: 80, 
                        evaluation: '能够清楚地描述项目经历和贡献',
                        suggestion: '建议使用更具体的量化数据来展现项目成果'
                      },
                      { 
                        name: '岗位契合度', 
                        score: 88, 
                        evaluation: '与目标岗位的要求高度匹配',
                        suggestion: '建议进一步了解岗位相关的最新技术趋势'
                      }
                    ].map((item, index) => (
                      <Card 
                        key={index}
                        size="small"
                        style={{ 
                          backgroundColor: darkMode ? '#111827' : '#f9f9f9',
                          borderColor: themeStyles.borderColor
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Text strong style={{ color: themeStyles.textColor }}>{item.name}</Text>
                          <Text strong style={{ color: themeStyles.textColor }}>{item.score}分</Text>
                        </div>
                        <div style={{ marginTop: '8px' }}>
                          <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                            评价: {item.evaluation}
                          </Text>
                        </div>
                        <div style={{ marginTop: '8px' }}>
                          <Text style={{ color: '#faad14' }}>
                            <BulbOutlined /> 建议: {item.suggestion}
                          </Text>
                        </div>
                      </Card>
                    ))}
                  </Space>
                </Card>
              </Col>
            </Row>
            
            {/* 下面三分之一：技术技能矩阵 */}
            <Card 
              title={<span><BulbOutlined /> 技术技能矩阵</span>}
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <div>
                  <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                    展示该岗位的核心技术技能和您的相应技能评分、评价和建议
                  </Text>
                </div>
                
                {/* 技能矩阵容器，添加横向滚动 */}
                <div style={{ 
                  overflowX: 'auto',
                  whiteSpace: 'nowrap',
                  padding: '10px 0'
                }}>
                  <div style={{ display: 'inline-flex', gap: '16px' }}>
                    {[
                      { skill: 'Java编程', score: 85, evaluation: '熟练掌握Java核心特性，具备良好的编码习惯', suggestion: '建议深入学习JVM原理和性能调优' },
                      { skill: 'Spring框架', score: 80, evaluation: '熟悉Spring核心概念和常用模块', suggestion: '建议学习Spring Cloud微服务架构' },
                      { skill: '数据库设计', score: 75, evaluation: '具备基本的数据库设计和优化能力', suggestion: '建议深入学习分库分表和读写分离' },
                      { skill: '系统架构', score: 70, evaluation: '了解常见的系统架构模式', suggestion: '建议学习高并发系统设计和分布式架构' },
                      { skill: '项目管理', score: 82, evaluation: '具备良好的项目管理意识和实践经验', suggestion: '建议学习敏捷开发方法和团队协作技巧' },
                      { skill: '需求分析', score: 78, evaluation: '能够准确理解并分析用户需求', suggestion: '建议学习用户研究和产品设计方法' },
                      { skill: '测试管理', score: 73, evaluation: '了解软件测试流程和方法', suggestion: '建议深入学习自动化测试和持续集成' }
                    ].map((skill, index) => (
                      <Card 
                        key={index}
                        size="small"
                        style={{ 
                          backgroundColor: darkMode ? '#111827' : '#f9f9f9',
                          borderColor: themeStyles.borderColor,
                          minWidth: '280px',
                          maxWidth: '280px'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Text strong style={{ color: themeStyles.textColor }}>{skill.skill}</Text>
                          <Text strong style={{ color: themeStyles.textColor }}>{skill.score}分</Text>
                        </div>
                        <div style={{ marginTop: '8px' }}>
                          <Text type="secondary" style={{ color: themeStyles.secondaryText, fontSize: '12px' }}>
                            评价: {skill.evaluation}
                          </Text>
                        </div>
                        <div style={{ marginTop: '8px' }}>
                          <Text style={{ color: '#faad14', fontSize: '12px' }}>
                            <BulbOutlined /> 建议: {skill.suggestion}
                          </Text>
                        </div>
                        <div style={{ marginTop: '8px' }}>
                          <Button size="small" type="link">
                            练习题库
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </Space>
            </Card>
          </Space>
        </Card>
      </div>
    </App>
  );
};

export default InterviewAnalysisPage;