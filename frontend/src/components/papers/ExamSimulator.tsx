import React, { useState, useEffect, useRef } from 'react';
import { Card, Button, Space, Typography, Modal } from 'antd';
import { 
  PlayCircleOutlined, 
  PauseOutlined, 
  StopOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined
} from '@ant-design/icons';
import PaperEditor from './PaperEditor';

const { Text, Title } = Typography;

interface ExamSimulatorProps {
  paperId: number;
  title: string;
  examType: string;
  duration: number; // 考试时长（分钟）
  onExit: () => void;
  onSubmit: (content: string) => void;
}

const ExamSimulator: React.FC<ExamSimulatorProps> = ({ 
  paperId,
  title,
  examType,
  duration,
  onExit,
  onSubmit
}) => {
  const [content, setContent] = useState('');
  const [timeLeft, setTimeLeft] = useState(duration * 60); // 剩余时间（秒）
  const [isRunning, setIsRunning] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const editorRef = useRef<HTMLDivElement>(null);

  // 倒计时逻辑
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            // 时间到，自动提交
            handleAutoSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft]);

  const handleAutoSubmit = () => {
    setIsRunning(false);
    Modal.confirm({
      title: '考试时间结束',
      content: '考试时间已到，系统将自动提交您的论文。',
      okText: '确认提交',
      cancelText: '取消',
      onOk: () => {
        onSubmit(content);
      },
      onCancel: () => {
        onExit();
      }
    });
  };

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleStop = () => {
    setIsRunning(false);
    setShowConfirmModal(true);
  };

  const handleConfirmSubmit = () => {
    setShowConfirmModal(false);
    onSubmit(content);
  };

  const handleCancelSubmit = () => {
    setShowConfirmModal(false);
  };

  const handleFullscreen = () => {
    if (!isFullscreen && editorRef.current) {
      if (editorRef.current.requestFullscreen) {
        editorRef.current.requestFullscreen();
      }
      setIsFullscreen(true);
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const wordCount = content.length;

  return (
    <div ref={editorRef} style={{ height: '100%' }}>
      <Card 
        title={
          <Space size="large">
            <Title level={4} style={{ margin: 0 }}>{title}</Title>
            <Text type="secondary">{examType}</Text>
          </Space>
        }
        extra={
          <Space>
            <Text strong>剩余时间: {formatTime(timeLeft)}</Text>
            <Text strong>字数: {wordCount}</Text>
          </Space>
        }
      >
        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Space>
              {!isRunning ? (
                <Button 
                  type="primary" 
                  icon={<PlayCircleOutlined />} 
                  onClick={handleStart}
                >
                  开始考试
                </Button>
              ) : (
                <Button 
                  icon={<PauseOutlined />} 
                  onClick={handlePause}
                >
                  暂停
                </Button>
              )}
              <Button 
                icon={<StopOutlined />} 
                onClick={handleStop}
              >
                结束并提交
              </Button>
            </Space>
            
            <Button 
              icon={isFullscreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />} 
              onClick={handleFullscreen}
            >
              {isFullscreen ? '退出全屏' : '全屏'}
            </Button>
          </div>

          <PaperEditor 
            value={content}
            onChange={(value) => setContent(value || '')}
            height="calc(100vh - 250px)"
          />

          <div style={{ textAlign: 'center' }}>
            <Text type="secondary">
              仿真考试模式：请在规定时间内完成论文写作，系统将自动提交。
            </Text>
          </div>
        </Space>
      </Card>

      <Modal
        title="确认提交"
        open={showConfirmModal}
        onOk={handleConfirmSubmit}
        onCancel={handleCancelSubmit}
        okText="提交"
        cancelText="取消"
      >
        <p>确定要提交论文吗？提交后将无法继续编辑。</p>
      </Modal>
    </div>
  );
};

export default ExamSimulator;