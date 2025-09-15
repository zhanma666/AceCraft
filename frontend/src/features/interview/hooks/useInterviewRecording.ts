import { useState, useRef, useEffect } from 'react';
import { message, Modal } from 'antd';
import { useInterviewStore, InterviewState } from '../../../store/interviewStore';

// 扩展InterviewState类型以包含录制相关的属性和方法
interface ExtendedInterviewState {
  // 录制状态相关属性
  recordingStatus: 'inactive' | 'recording' | 'paused' | 'completed';
  elapsedTime: number;
  // 录制控制方法
  startRecording: () => void;
  stopRecording: () => void;
  // 状态更新方法
  updateRecordingStatus: (status: 'inactive' | 'recording' | 'paused' | 'completed') => void;
  updateElapsedTime: (time: number) => void;
}

// 将原始InterviewState类型与扩展类型合并
type UseInterviewState = InterviewState & ExtendedInterviewState;

export const useInterviewRecording = () => {
  const interviewState = useInterviewStore() as UseInterviewState;
  
  const {
    recordingStatus,
    elapsedTime,
    updateRecordingStatus,
    updateElapsedTime,
    startRecording: storeStartRecording,
    stopRecording: storeStopRecording
  } = interviewState;

  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [recordedChunks, setRecordedChunks] = useState<Blob[]>([]);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<string>('请简单介绍一下自己以及为什么选择这个职位？');
  
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // 获取媒体流
  const getMediaStream = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });
      setMediaStream(stream);
      return stream;
    } catch (error) {
      message.error('无法访问摄像头和麦克风，请检查权限设置');
      console.error('获取媒体流失败:', error);
      throw error;
    }
  };

  // 开始录制
  const startRecording = () => {
    if (!mediaStream) return;

    try {
      const options = { mimeType: 'video/webm; codecs=vp9' };
      const recorder = new MediaRecorder(mediaStream, options);
      
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          setRecordedChunks(prev => [...prev, event.data]);
        }
      };

      recorder.onstop = () => {
        // 录制结束后可以在这里处理数据
        console.log('录制已结束');
      };

      recorder.start(1000); // 每秒生成一个数据块
      
      setMediaRecorder(recorder);
      storeStartRecording(); // 使用store中的方法
    } catch (error) {
      message.error('开始录制失败');
      console.error('录制失败:', error);
    }
  };

  // 暂停录制
  const pauseRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.pause();
      updateRecordingStatus('paused');
    }
  };

  // 恢复录制
  const resumeRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'paused') {
      mediaRecorder.resume();
      updateRecordingStatus('recording');
    }
  };

  // 停止录制
  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
      setMediaRecorder(null);
      storeStopRecording();
      updateRecordingStatus('completed');
      
      // 停止媒体流
      if (mediaStream) {
        mediaStream.getTracks().forEach(track => track.stop());
      }
    }
  };

  // 处理倒计时
  useEffect(() => {
    if (countdown === 0) {
      startRecording();
      setCountdown(null);
    } else if (countdown && countdown > 0) {
      countdownRef.current = setInterval(() => {
        setCountdown(prev => {
          if (prev === null || prev <= 1) {
            if (countdownRef.current) clearInterval(countdownRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
      }
    };
  }, [countdown]);

  // 更新计时器
  useEffect(() => {
    if (recordingStatus === 'recording') {
      timerRef.current = setInterval(() => {
        updateElapsedTime(elapsedTime + 1);
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [recordingStatus, elapsedTime]);

  // 切换到下一题
  const handleNextQuestion = () => {
    Modal.confirm({
      title: '切换到下一题',
      content: '确定要结束当前问题并切换到下一题吗？',
      onOk: () => {
        setCurrentQuestion('请描述一个您在项目中遇到的技术挑战以及您是如何解决的？');
        message.success('已切换到下一题');
      }
    });
  };

  // 清理资源
  useEffect(() => {
    return () => {
      if (mediaStream) {
        mediaStream.getTracks().forEach(track => track.stop());
      }
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  return {
    // 状态
    mediaStream,
    mediaRecorder,
    recordedChunks,
    countdown,
    currentQuestion,
    recordingStatus,
    elapsedTime,
    
    // 方法
    getMediaStream,
    startRecording,
    pauseRecording,
    resumeRecording,
    stopRecording,
    setCountdown,
    setCurrentQuestion,
    handleNextQuestion
  };
};