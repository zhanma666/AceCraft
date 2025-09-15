'use client';

import React, { useEffect } from 'react';
import { Card, Row, Col, Typography, Button, Switch, Space, App } from 'antd';
import { useRouter } from 'next/navigation';
import { 
  FileTextOutlined,
  VideoCameraOutlined,
  ReadOutlined,
  MoonOutlined,
  SunOutlined
} from '@ant-design/icons';
import { useThemeStore } from '../store/themeStore';

const { Title, Text } = Typography;

const HomePage: React.FC = () => {
  const router = useRouter();
  const { darkMode, setDarkMode, toggleTheme } = useThemeStore();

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
        className="home-page"
        style={{ 
          minHeight: '100vh', 
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '20px',
          backgroundColor: themeStyles.background
        }}
      >
        <Row justify="center" style={{ flex: '0 1 auto' }}>
          <Col xs={24} lg={20}>
            <Card 
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor,
                borderRadius: '16px'
              }}
            >
              <div style={{ textAlign: 'center', marginBottom: 40, marginTop: 30 }}>
                <Title 
                  level={1} 
                  style={{ 
                    color: themeStyles.textColor, 
                    textAlign: 'center',
                    fontWeight: 800,
                    fontSize: '2.5rem',
                    marginBottom: 20
                  }}
                >
                  AceCraft智考工坊
                </Title>
                <Text style={{ 
                  display: 'block', 
                  textAlign: 'center', 
                  marginBottom: 40,
                  color: themeStyles.secondaryText,
                  fontSize: '1.1rem',
                  maxWidth: 800,
                  margin: '0 auto 40px'
                }}>
                  一站式AI智能考试辅助平台，全面提升您的考试准备效率。
                </Text>
                
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 30 }}>
                  <Space>
                    <SunOutlined style={{ color: themeStyles.secondaryText }} />
                    <Switch 
                      checked={darkMode}
                      onChange={toggleTheme}
                      checkedChildren={<MoonOutlined />}
                      unCheckedChildren={<SunOutlined />}
                    />
                    <MoonOutlined style={{ color: themeStyles.secondaryText }} />
                  </Space>
                  <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                    {darkMode ? '深色模式' : '浅色模式'}
                  </Text>
                </div>
              </div>
              
              <Row gutter={[32, 32]} justify="center">
                <Col xs={24} sm={12} lg={8}>
                  <Card 
                    hoverable 
                    onClick={() => router.push('/papers')}
                    style={{ 
                      textAlign: 'center', 
                      height: '100%',
                      backgroundColor: themeStyles.cardBackground,
                      borderColor: themeStyles.borderColor,
                      borderRadius: '16px',
                      boxShadow: darkMode 
                        ? '0 8px 16px rgba(0, 0, 0, 0.2)' 
                        : '0 8px 16px rgba(0, 0, 0, 0.1)',
                      padding: '30px 20px',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                    }}
                    styles={{ body: { padding: 0 } }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-8px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}

                  >
                    <FileTextOutlined style={{ 
                      fontSize: 64, 
                      color: darkMode ? '#6B7280' : '#1890ff',
                      margin: '10px 0 20px'
                    }} />
                    <Title level={3} style={{ 
                      marginTop: 16, 
                      color: themeStyles.textColor,
                      fontWeight: 700,
                      marginBottom: 16
                    }}>
                      论文写作
                    </Title>
                    <Text type="secondary" style={{ 
                      color: themeStyles.secondaryText,
                      fontSize: '1rem',
                      lineHeight: 1.6
                    }}>
                      AI辅助论文写作与智能分析，提供从选题到润色的全流程支持
                    </Text>
                  </Card>
                </Col>
                
                <Col xs={24} sm={12} lg={8}>
                  <Card 
                    hoverable 
                    onClick={() => router.push('/interviews')}
                    style={{ 
                      textAlign: 'center', 
                      height: '100%',
                      backgroundColor: themeStyles.cardBackground,
                      borderColor: themeStyles.borderColor,
                      borderRadius: '16px',
                      boxShadow: darkMode 
                        ? '0 8px 16px rgba(0, 0, 0, 0.2)' 
                        : '0 8px 16px rgba(0, 0, 0, 0.1)',
                      padding: '30px 20px',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                    }}
                    styles={{ body: { padding: 0 } }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-8px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <VideoCameraOutlined style={{ 
                      fontSize: 64, 
                      color: darkMode ? '#8B5CF6' : '#52c41a',
                      margin: '10px 0 20px'
                    }} />
                    <Title level={3} style={{ 
                      marginTop: 16, 
                      color: themeStyles.textColor,
                      fontWeight: 700,
                      marginBottom: 16
                    }}>
                      AI面试
                    </Title>
                    <Text type="secondary" style={{ 
                      color: themeStyles.secondaryText,
                      fontSize: '1rem',
                      lineHeight: 1.6
                    }}>
                      智能模拟真实面试场景，提供专业行为分析和个性化改进建议
                    </Text>
                  </Card>
                </Col>
                
                <Col xs={24} sm={12} lg={8}>
                  <Card 
                    hoverable 
                    onClick={() => router.push('/documents')}
                    style={{ 
                      textAlign: 'center', 
                      height: '100%',
                      backgroundColor: themeStyles.cardBackground,
                      borderColor: themeStyles.borderColor,
                      borderRadius: '16px',
                      boxShadow: darkMode 
                        ? '0 8px 16px rgba(0, 0, 0, 0.2)' 
                        : '0 8px 16px rgba(0, 0, 0, 0.1)',
                      padding: '30px 20px',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                    }}
                    styles={{ body: { padding: 0 } }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-8px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <ReadOutlined style={{ 
                      fontSize: 64, 
                      color: darkMode ? '#10B981' : '#faad14',
                      margin: '10px 0 20px'
                    }} />
                    <Title level={3} style={{ 
                      marginTop: 16, 
                      color: themeStyles.textColor,
                      fontWeight: 700,
                      marginBottom: 16
                    }}>
                      文献速读
                    </Title>
                    <Text type="secondary" style={{ 
                      color: themeStyles.secondaryText,
                      fontSize: '1rem',
                      lineHeight: 1.6
                    }}>
                      快速分析和总结学术文献，提取核心要点并构建知识图谱
                    </Text>
                  </Card>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
        
        <style jsx global>{`
          .dark-mode {
            background-color: #000000;
          }
          .dark-mode .ant-card {
            background-color: #1F2937;
            border-color: #374151;
            color: #F9FAFB;
          }
          .dark-mode .ant-typography {
            color: #F9FAFB;
          }
          .dark-mode .ant-typography-secondary {
            color: #9CA3AF;
          }
        `}</style>
      </div>
    </App>
  );
};

export default HomePage;