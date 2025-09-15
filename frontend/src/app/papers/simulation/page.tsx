'use client';

import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Button, 
  Typography, 
  Space,
  App
} from 'antd';
import { 
  LeftOutlined, 
  PlayCircleOutlined,
  PauseOutlined,
  StopOutlined,
  ReloadOutlined,
  FileTextOutlined,
  ClockCircleOutlined,
  HomeOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useThemeStore } from '../../../store/themeStore';

const { Title, Text } = Typography;

const SimulationExamPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi, modal } = App.useApp();
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState<number>(120 * 60); // 120分钟
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [wordCount, setWordCount] = useState<number>(0);
  const [content, setContent] = useState<string>('');

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  // 格式化时间显示
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // 倒计时逻辑
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      setIsFinished(true);
      messageApi.warning('考试时间已结束');
    }
    
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isRunning, timeLeft]);

  const handleStart = () => {
    setIsRunning(true);
    messageApi.info('考试开始');
  };

  const handlePause = () => {
    setIsRunning(false);
    messageApi.info('考试已暂停');
  };

  const handleStop = () => {
    modal.confirm({
      title: '结束考试',
      content: '确定要结束本次仿真考试吗？',
      onOk: () => {
        setIsRunning(false);
        setIsFinished(true);
        messageApi.success('考试已结束');
      }
    });
  };

  const handleRestart = () => {
    modal.confirm({
      title: '重新开始',
      content: '确定要重新开始考试吗？当前内容将被清空。',
      onOk: () => {
        setTimeLeft(120 * 60);
        setIsRunning(false);
        setIsFinished(false);
        setWordCount(0);
        setContent('');
        messageApi.success('考试已重新开始');
      }
    });
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setContent(value);
    setWordCount(value.length);
  };

  const handleSubmit = () => {
    modal.confirm({
      title: '提交试卷',
      content: '确定要提交试卷吗？提交后将无法继续编辑。',
      onOk: () => {
        messageApi.success('试卷提交成功');
        router.push('/papers');
      }
    });
  };

  return (
    <App>
      <div 
        className="simulation-exam"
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
                    <FileTextOutlined /> 仿真考试
                  </Title>
                  <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                    模拟真实考试环境进行论文写作练习
                  </Text>
                </div>
                <div>
                  <Space>
                    {!isFinished ? (
                      <>
                        <Button 
                          type="primary" 
                          icon={<PlayCircleOutlined />} 
                          onClick={handleStart}
                          disabled={isRunning}
                        >
                          开始考试
                        </Button>
                        <Button 
                          icon={<PauseOutlined />} 
                          onClick={handlePause}
                          disabled={!isRunning}
                        >
                          暂停
                        </Button>
                        <Button 
                          icon={<StopOutlined />} 
                          onClick={handleStop}
                        >
                          结束考试
                        </Button>
                      </>
                    ) : (
                      <Button 
                        type="primary" 
                        icon={<ReloadOutlined />} 
                        onClick={handleRestart}
                      >
                        重新开始
                      </Button>
                    )}
                  </Space>
                </div>
              </div>
            </div>

            <Card 
              size="small"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                <Space>
                  <Text type="warning" style={{ fontWeight: 'bold', color: darkMode ? '#faad14' : '#fa8c16' }}>
                    <ClockCircleOutlined /> 剩余时间: {formatTime(timeLeft)}
                  </Text>
                  <Text style={{ color: themeStyles.textColor }}>
                    字数统计: <Text strong style={{ color: themeStyles.textColor }}>{wordCount}</Text> 字
                  </Text>
                </Space>
                {isFinished && (
                  <Button type="primary" onClick={handleSubmit}>
                    提交试卷
                  </Button>
                )}
              </div>
            </Card>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <Card 
                title="考试要求"
                style={{ 
                  backgroundColor: themeStyles.cardBackground,
                  borderColor: themeStyles.borderColor
                }}
              >
                <ul>
                  <li>
                    <Text style={{ color: themeStyles.secondaryText }}>考试时间: 120分钟</Text>
                  </li>
                  <li>
                    <Text style={{ color: themeStyles.secondaryText }}>字数要求: 2500-3000字</Text>
                  </li>
                  <li>
                    <Text style={{ color: themeStyles.secondaryText }}>题目: 基于您在实际工作中的项目经验，论述信息系统项目管理中的风险识别、分析和应对策略</Text>
                  </li>
                  <li>
                    <Text style={{ color: themeStyles.secondaryText }}>要求: 包含引言、主体和结论三个部分，结构清晰，论据充分</Text>
                  </li>
                </ul>
              </Card>

              <Card 
                title="论文写作区"
                style={{ 
                  backgroundColor: themeStyles.cardBackground,
                  borderColor: themeStyles.borderColor
                }}
              >
                <textarea
                  value={content}
                  onChange={handleContentChange}
                  placeholder="在此处撰写您的论文..."
                  disabled={isFinished}
                  style={{
                    width: '100%',
                    minHeight: 400,
                    padding: 12,
                    border: `1px solid ${themeStyles.borderColor}`,
                    borderRadius: 4,
                    resize: 'vertical',
                    fontSize: 14,
                    fontFamily: 'monospace',
                    backgroundColor: darkMode ? '#1F2937' : '#FFFFFF',
                    color: themeStyles.textColor
                  }}
                />
              </Card>
            </div>

            <Card 
              size="small"
              style={{ 
                backgroundColor: themeStyles.cardBackground,
                borderColor: themeStyles.borderColor
              }}
            >
              <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                仿真考试提示：请在规定时间内完成论文写作，系统会自动计时。考试过程中请专注于写作，
                不要切换到其他应用程序。考试结束后可提交试卷进行AI评估。
              </Text>
            </Card>
          </Space>
        </Card>
      </div>
    </App>
  );
};

export default SimulationExamPage;