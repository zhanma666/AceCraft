'use client';

import React, { useState } from 'react';
import { 
  Card, 
  Button, 
  Typography, 
  Space,
  App,
  List,
  Tag,
  Modal
} from 'antd';
import { 
  HistoryOutlined, 
  LeftOutlined, 
  HomeOutlined,
  PlayCircleOutlined,
  VideoCameraOutlined,
  FileTextOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useThemeStore } from '../../../store/themeStore';
import { useInterviewStore } from '../../../store/interviewStore';

const { Title, Text } = Typography;

// 模拟面试录屏数据
const mockInterviewRecordings = [
  {
    id: 1,
    date: '2023-06-15',
    position: '软考高级-信息系统项目管理师',
    duration: '28分钟',
    fileName: 'interview_20230615.mp4',
    fileSize: '45.2MB',
    thumbnail: '/images/interview_thumb_1.jpg'
  },
  {
    id: 2,
    date: '2023-06-10',
    position: '软考高级-系统架构设计师',
    duration: '32分钟',
    fileName: 'interview_20230610.mp4',
    fileSize: '52.7MB',
    thumbnail: '/images/interview_thumb_2.jpg'
  },
  {
    id: 3,
    date: '2023-06-05',
    position: '项目管理类',
    duration: '25分钟',
    fileName: 'interview_20230605.mp4',
    fileSize: '38.9MB',
    thumbnail: '/images/interview_thumb_3.jpg'
  }
];

const InterviewHistoryPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi } = App.useApp();
  const router = useRouter();
  const { interviewRecords } = useInterviewStore();
  const [selectedRecording, setSelectedRecording] = useState<any>(null);

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  const handleViewRecording = (recording: any) => {
    setSelectedRecording(recording);
    messageApi.success('正在加载面试录屏...');
  };

  const handleBack = () => {
    router.push('/interviews');
  };

  const handlePlayRecording = (recording: any) => {
    if (recording) {
      Modal.info({
        title: '面试录屏播放',
        content: (
          <div>
            <p>在实际应用中，这里会播放面试录屏文件：</p>
            <p><strong>{recording.fileName}</strong></p>
            <p>时长: {recording.duration}</p>
            <p>大小: {recording.fileSize}</p>
            <div style={{ 
              marginTop: 16, 
              textAlign: 'center',
              padding: 20,
              backgroundColor: darkMode ? '#374151' : '#f0f2f5',
              borderRadius: 4
            }}>
              <VideoCameraOutlined style={{ fontSize: 48, color: '#1890ff' }} />
              <p style={{ marginTop: 12, color: themeStyles.secondaryText }}>
                面试录屏播放区域
              </p>
            </div>
          </div>
        ),
        width: 600,
        onOk() {},
      });
    }
  };

  // 渲染面试录屏列表
  const renderRecordingList = () => (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <div>
        <Title level={2} style={{ color: themeStyles.textColor }}>
          <HistoryOutlined /> 面试历史
        </Title>
        <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
          查看您的历史面试录屏
        </Text>
      </div>

      <Card 
        title="面试录屏记录"
        style={{ 
          backgroundColor: themeStyles.cardBackground,
          borderColor: themeStyles.borderColor
        }}
      >
        <List
          dataSource={mockInterviewRecordings}
          renderItem={recording => (
            <List.Item
              actions={[
                <Button 
                  type="primary" 
                  size="small"
                  icon={<PlayCircleOutlined />}
                  onClick={() => handleViewRecording(recording)}
                >
                  面试回放
                </Button>,
                <Button 
                  type="default" 
                  size="small"
                  icon={<FileTextOutlined />}
                  onClick={() => router.push('/interviews/report')}
                >
                  分析报告
                </Button>
              ]}
            >
              <List.Item.Meta
                title={
                  <Space>
                    <Text strong style={{ color: themeStyles.textColor }}>
                      {recording.position}
                    </Text>
                    <Tag color="blue">{recording.date}</Tag>
                    <Tag color="green">{recording.duration}</Tag>
                  </Space>
                }
                description={
                  <Space>
                    <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                      文件: {recording.fileName} ({recording.fileSize})
                    </Text>
                  </Space>
                }
              />
            </List.Item>
          )}
        />
      </Card>

      <Card 
        title="功能说明"
        style={{ 
          backgroundColor: themeStyles.cardBackground,
          borderColor: themeStyles.borderColor
        }}
      >
        <Text style={{ color: themeStyles.secondaryText }}>
          面试历史功能为您提供以下服务：
        </Text>
        <ul>
          <li>
            <Text style={{ color: themeStyles.secondaryText }}>
              查看和回放历史面试录屏，回顾面试表现
            </Text>
          </li>
          <li>
            <Text style={{ color: themeStyles.secondaryText }}>
              分析面试过程中的表现，发现改进点
            </Text>
          </li>
          <li>
            <Text style={{ color: themeStyles.secondaryText }}>
              对比不同面试的表现，跟踪进步情况
            </Text>
          </li>
        </ul>
      </Card>
    </Space>
  );

  return (
    <App>
      <div 
        className="interview-history"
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
                  返回分析报告
                </Button>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Title level={2} style={{ color: themeStyles.textColor }}>
                  <HistoryOutlined /> 面试历史
                </Title>
                <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                  查看您的历史面试录屏
                </Text>
              </div>
            </div>

            <Card 
              title="面试历史记录"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <List
                itemLayout="horizontal"
                dataSource={mockInterviewRecordings}
                renderItem={(recording) => (
                  <List.Item
                    actions={[
                      <Button 
                        type="primary" 
                        icon={<PlayCircleOutlined />}
                        onClick={() => handlePlayRecording(recording)}
                      >
                        播放
                      </Button>,
                      <Button 
                        type="default" 
                        icon={<FileTextOutlined />}
                        onClick={() => router.push('/interviews/report')}
                      >
                        分析报告
                      </Button>
                    ]}
                  >
                    <List.Item.Meta
                      avatar={
                        <div style={{ 
                          width: '80px', 
                          height: '60px', 
                          backgroundColor: darkMode ? '#374151' : '#f0f2f5',
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <VideoCameraOutlined style={{ fontSize: '24px', color: '#1890ff' }} />
                        </div>
                      }
                      title={
                        <span style={{ color: themeStyles.textColor }}>
                          {recording.position}
                        </span>
                      }
                      description={
                        <Space size="middle">
                          <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                            <HistoryOutlined /> {recording.date}
                          </Text>
                          <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                            ⏱️ {recording.duration}
                          </Text>
                          <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                            💾 {recording.fileSize}
                          </Text>
                        </Space>
                      }
                    />
                  </List.Item>
                )}
              />
            </Card>

            <Card 
              title="功能说明"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <Text style={{ color: themeStyles.secondaryText }}>
                面试历史功能为您提供以下服务：
              </Text>
              <ul>
                <li>
                  <Text style={{ color: themeStyles.secondaryText }}>
                    查看和回放历史面试录屏，回顾面试表现
                  </Text>
                </li>
                <li>
                  <Text style={{ color: themeStyles.secondaryText }}>
                    分析面试过程中的表现，发现改进点
                  </Text>
                </li>
                <li>
                  <Text style={{ color: themeStyles.secondaryText }}>
                    对比不同面试的表现，跟踪进步情况
                  </Text>
                </li>
              </ul>
            </Card>
          </Space>
          
          {selectedRecording && (
            <Modal
              title={`面试录屏 - ${selectedRecording.position}`}
              open={!!selectedRecording}
              onCancel={() => setSelectedRecording(null)}
              footer={[
                <Button key="back" onClick={() => setSelectedRecording(null)}>
                  返回
                </Button>,
                <Button key="play" type="primary" onClick={handlePlayRecording}>
                  播放录屏
                </Button>
              ]}
              width={600}
            >
              <div style={{ marginBottom: 16 }}>
                <img 
                  src={selectedRecording.thumbnail} 
                  alt="面试录屏缩略图" 
                  style={{ 
                    width: '100%', 
                    height: 'auto',
                    borderRadius: 4,
                    border: `1px solid ${themeStyles.borderColor}`
                  }} 
                />
              </div>
              <div>
                <p><strong>面试日期:</strong> {selectedRecording.date}</p>
                <p><strong>面试岗位:</strong> {selectedRecording.position}</p>
                <p><strong>面试时长:</strong> {selectedRecording.duration}</p>
                <p><strong>文件名:</strong> {selectedRecording.fileName}</p>
                <p><strong>文件大小:</strong> {selectedRecording.fileSize}</p>
              </div>
            </Modal>
          )}
        </Card>
      </div>
    </App>
  );
};

export default InterviewHistoryPage;