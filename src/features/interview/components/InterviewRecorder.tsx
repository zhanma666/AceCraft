import React, { useRef, useEffect } from 'react';
import { useInterviewStore } from '../store/interviewStore';

// 添加图标导入
import { PlayCircleOutlined, PauseCircleOutlined, StopOutlined } from '@ant-design/icons';

const InterviewRecorder: React.FC = () => {
  const interview = useInterviewStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  
  useEffect(() => {
    // 初始化视频流
    let stream: MediaStream;
    
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then(stream => {
        mediaStreamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        // 仅在授权后开始录制
        if (interview.recordingStatus === 'inactive') {
          interview.startRecording();
        }
      })
      .catch(err => {
        console.error('无法访问摄像头和麦克风:', err);
        interview.setError('无法访问摄像头和麦克风设备');
        // 停止后续操作
        return;
      });
      
    // 清理函数
    return () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);
  
  return (
    <div className="interview-recorder">
      <video ref={videoRef} autoPlay playsInline />
      <div className="controls">
        {interview.recordingStatus === 'inactive' ? (
          <button onClick={interview.startRecording}>
            <PlayCircleOutlined /> 开始录制
          </button>
        ) : interview.recordingStatus === 'recording' ? (
          <button onClick={interview.stopRecording}>
            <StopOutlined /> 停止录制
          </button>
        ) : (
          <button onClick={interview.stopRecording}>
            <PauseCircleOutlined /> 暂停录制
          </button>
        )}
      </div>
      <div className="recording-timer">
        {interview.elapsedTime} 秒
      </div>
    </div>
  );
};