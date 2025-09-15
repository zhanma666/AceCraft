'use client';

import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Button, 
  Typography, 
  Space,
  App,
  List,
  Tag
} from 'antd';
import { 
  BarChartOutlined, 
  LeftOutlined,
  HistoryOutlined,
  PlayCircleOutlined,
  FileTextOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useThemeStore } from '../../../store/themeStore';
import { useInterviewStore } from '../../../store/interviewStore';

const { Title, Text } = Typography;

const InterviewReportPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi } = App.useApp();
  const router = useRouter();
  const { interviewRecords } = useInterviewStore();
  const [reportMode, setReportMode] = useState('simulated'); // simulated or specialized
  const [filteredRecords, setFilteredRecords] = useState<any[]>([]);

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  // 根据模式筛选记录
  useEffect(() => {
    const filtered = interviewRecords.filter(record => {
      if (reportMode === 'simulated') {
        return record.type === '模拟面试' || record.type === 'Simulated Interview';
      } else {
        return record.type === '专项突击' || record.type === 'Specialized Training';
      }
    });
    setFilteredRecords(filtered);
  }, [reportMode, interviewRecords]);

  return (
    <App>
      <div 
        className="interview-report-page"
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
                  <BarChartOutlined /> 面试分析报告
                </Title>
                <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                  查看您的历史面试记录
                </Text>
              </div>
            </div>

            {/* 添加模拟面试和专项突击选项 */}
            <div style={{ textAlign: 'center' }}>
              <Space size="large">
                <Button 
                  type={reportMode === 'simulated' ? 'primary' : 'default'}
                  size="large"
                  onClick={() => setReportMode('simulated')}
                >
                  模拟面试记录
                </Button>
                <Button 
                  type={reportMode === 'specialized' ? 'primary' : 'default'}
                  size="large"
                  onClick={() => setReportMode('specialized')}
                >
                  专项突击记录
                </Button>
              </Space>
            </div>

            {/* 面试历史记录列表 */}
            <Card 
              title={<span><HistoryOutlined /> 面试历史记录</span>}
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              {filteredRecords.length > 0 ? (
                <List
                  itemLayout="horizontal"
                  dataSource={filteredRecords}
                  renderItem={(item: any) => (
                    <List.Item
                      actions={[
                        <Button 
                          type="primary" 
                          size="small"
                          icon={<PlayCircleOutlined />}
                          onClick={() => router.push(`/interviews/replay/${item.id}`)}
                        >
                          面试回放
                        </Button>,
                        <Button 
                          type="default" 
                          size="small"
                          icon={<FileTextOutlined />}
                          onClick={() => router.push(`/interviews/analysis/${item.id}`)}
                        >
                          分析报告
                        </Button>
                      ]}
                    >
                      <List.Item.Meta
                        title={
                          <span style={{ color: themeStyles.textColor }}>
                            {item.position}
                            <Tag style={{ marginLeft: '10px' }} color={item.type === '模拟面试' || item.type === 'Simulated Interview' ? 'blue' : 'green'}>
                              {item.type === '模拟面试' || item.type === 'Simulated Interview' ? '模拟面试' : '专项突击'}
                            </Tag>
                          </span>
                        }
                        description={
                          <Space size="middle">
                            <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                              <HistoryOutlined /> {new Date(item.date).toLocaleString()}
                            </Text>
                            <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                              ⏱️ {item.duration}
                            </Text>
                            <Text strong style={{ color: themeStyles.textColor }}>
                              📊 得分: {item.overallScore || item.score}
                            </Text>
                          </Space>
                        }
                      />
                    </List.Item>
                  )}
                />
              ) : (
                <div style={{ 
                  textAlign: 'center', 
                  padding: '40px',
                  backgroundColor: darkMode ? '#111827' : '#f9f9f9',
                  borderRadius: '8px'
                }}>
                  <HistoryOutlined style={{ fontSize: '48px', color: themeStyles.secondaryText }} />
                  <Title level={4} style={{ color: themeStyles.textColor, marginTop: '16px' }}>
                    暂无{reportMode === 'simulated' ? '模拟面试' : '专项突击'}记录
                  </Title>
                  <Text style={{ color: themeStyles.secondaryText }}>
                    {reportMode === 'simulated' 
                      ? '完成一次模拟面试后，记录将显示在这里' 
                      : '完成一次专项突击训练后，记录将显示在这里'}
                  </Text>
                  <div style={{ marginTop: '16px' }}>
                    <Button 
                      type="primary"
                      onClick={() => router.push(reportMode === 'simulated' ? '/interviews/simulated' : '/interviews/specialized')}
                    >
                      去{reportMode === 'simulated' ? '模拟面试' : '专项突击'}
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </Space>
        </Card>
      </div>
    </App>
  );
};

export default InterviewReportPage;