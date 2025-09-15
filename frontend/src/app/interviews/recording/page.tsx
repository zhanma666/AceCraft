'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Card,
  Button,
  Typography,
  Space,
  message,
  Modal,
  Alert
} from 'antd';
import {
  LeftOutlined,
  VideoCameraOutlined,
  AudioOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useGlobalStore } from '../../../store';
import { useStateCoordinator } from '../../../store/stateCoordinator';
import InterviewProgress from '../../../components/interview/InterviewProgress';
import VideoPreview from '../../../components/interview/VideoPreview';
import InterviewControls from '../../../components/interview/InterviewControls';
import InterviewInfoCard from '../../../components/interview/InterviewInfoCard';
import { formatTime, handleControlClick } from '../../../utils/interviewUtils';
import { RecordingState } from '../../../types/interview';
import { usePerformanceMonitor } from '../../../utils/performanceMonitor';
import { InterviewService } from '../../../services/interviewService';

const { Title, Text } = Typography;

const InterviewRecordingPage: React.FC = () => {
  const router = useRouter();
  const { interview, updateInterviewState } = useGlobalStore();
  const {
    recordingStatus,
    elapsedTime,
    updateRecordingStatus,
    updateElapsedTime
  } = interview;
  
  // 使用状态协调器
  useStateCoordinator();
  
  // 本地状态
  const [state, setState] = React.useState<RecordingState>({
    isInitialized: false,
    showConfirmation: false,
    cameraOn: true,
    micOn: true
  });
  
  // 媒体相关状态
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [recordedChunks, setRecordedChunks] = useState<Blob[]>([]);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<string>('请简单介绍一下自己以及为什么选择这个职位？');
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // 性能监控
  usePerformanceMonitor('InterviewRecordingPage');

  // 初始化
  useEffect(() => {
    const init = async () => {
      try {
        const stream = await InterviewService.getMediaStream();
        setMediaStream(stream);
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        
        setState(prev => ({ ...prev, isInitialized: true }));
      } catch (error) {
        console.error('获取媒体流失败:', error);
        setState(prev => ({ 
          ...prev, 
          error: '无法访问摄像头或麦克风，请检查设备权限设置'
        }));
        message.error('无法访问摄像头或麦克风，请检查设备权限设置');
      }
    };

    init();
  }, []);

  // 格式化时间显示
  const formatTime = (seconds: number) => {
    return InterviewService.formatTime(seconds);
  };

  // 开始录制
  const startRecording = () => {
    InterviewService.startRecording(setMediaRecorder, mediaStream);
    updateRecordingStatus('recording');
    
    // 开始倒计时动画
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
    }
    
    let countdownValue = 3;
    setCountdown(countdownValue);
    
    countdownRef.current = setInterval(() => {
      countdownValue--;
      if (countdownValue > 0) {
        setCountdown(countdownValue);
      } else {
        clearInterval(countdownRef.current!);
        setCountdown(null);
        
        // 开始计时器
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
        
        timerRef.current = setInterval(() => {
          updateElapsedTime((prev: number) => prev + 1);
        }, 1000);
      }
    }, 1000);
  };

  // 暂停录制
  const pauseRecording = () => {
    InterviewService.pauseRecording(mediaRecorder);
    updateRecordingStatus('paused');
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  // 恢复录制
  const resumeRecording = () => {
    InterviewService.resumeRecording(mediaRecorder);
    updateRecordingStatus('recording');
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    timerRef.current = setInterval(() => {
      updateElapsedTime(prev => prev + 1);
    }, 1000);
  };

  // 停止录制
  const stopRecording = () => {
    InterviewService.stopRecording(mediaRecorder);
    updateRecordingStatus('completed');
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  // 切换摄像头
  const toggleCamera = () => {
    const newCameraState = InterviewService.toggleCamera(mediaStream, state.cameraOn, videoRef);
    setState(prev => ({ ...prev, cameraOn: newCameraState }));
  };

  // 切换麦克风
  const toggleMicrophone = () => {
    const newMicState = InterviewService.toggleMicrophone(mediaStream, state.micOn);
    setState(prev => ({ ...prev, micOn: newMicState }));
  };

  // 下一问题
  const handleNextQuestion = () => {
    // 这里可以添加获取下一个问题的逻辑
    // setCurrentQuestion(nextQuestion);
  };

  // 结束面试
  const handleFinish = () => {
    setState(prev => ({ ...prev, showConfirmation: true }));
  };

  // 确认结束
  const confirmFinish = () => {
    setState(prev => ({ ...prev, showConfirmation: false }));
    stopRecording();
    
    // 更新全局状态
    updateInterviewState({
      ...interview,
      status: 'completed',
      endTime: Date.now()
    });
    
    router.push('/interviews/report');
  };

  // 取消结束
  const cancelFinish = () => {
    setState(prev => ({ ...prev, showConfirmation: false }));
  };

  return (
    <div className="interview-recording">
      <Card>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <div>
            <Button 
              icon={<LeftOutlined />} 
              onClick={() => router.push('/interviews/setup')}
              style={{ marginBottom: 16 }}
            >
              返回设置
            </Button>
            <Title level={2}>面试录制</Title>
            <Text type="secondary">录制您的面试过程并进行实时分析</Text>
          </div>

          <InterviewProgress 
            currentStep={recordingStatus === 'completed' ? 2 : recordingStatus === 'recording' || recordingStatus === 'paused' ? 1 : 0} 
            totalSteps={3}
          />

          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            <Card 
              title="面试预览" 
              style={{ flex: 1, minWidth: 300 }}
              extra={
                <Space>
                  <Button 
                    onClick={toggleCamera}
                    icon={<VideoCameraOutlined />}
                  >
                    {state.cameraOn ? '关闭摄像头' : '打开摄像头'}
                  </Button>
                  <Button 
                    onClick={toggleMicrophone}
                    icon={<AudioOutlined />}
                  >
                    {state.micOn ? '静音' : '取消静音'}
                  </Button>
                </Space>
              }
            >
              <VideoPreview 
                videoRef={videoRef}
                recordingStatus={recordingStatus}
                countdown={countdown}
                isCameraOn={state.cameraOn}
                isMicOn={state.micOn}
              />
            </Card>

            <div style={{ flex: 1, minWidth: 300 }}>
              <InterviewInfoCard
                examType={interview.settings.examType}
                position={interview.settings.position}
                difficulty={interview.settings.difficulty}
                duration={interview.settings.duration}
                elapsedTime={formatTime(elapsedTime)}
                currentQuestion={currentQuestion}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <InterviewControls 
              recordingStatus={recordingStatus}
              onControlClick={handleControlClick}
              isCameraOn={state.cameraOn}
              isMicOn={state.micOn}
            />
          </div>
        </Space>
      </Card>

      <Modal
        title="结束面试"
        open={state.showConfirmation}
        onOk={confirmFinish}
        onCancel={cancelFinish}
      >
        <p>确定要结束本次面试吗？</p>
      </Modal>

      {state.error && (
        <div className="error-message">
          <Alert 
            message="错误" 
            description={state.error} 
            type="error" 
            showIcon 
          />
        </div>
      )}
    </div>
  );
};

export default InterviewRecordingPage;