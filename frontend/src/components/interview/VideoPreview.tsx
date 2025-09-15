import React from 'react';
import { Card, Typography } from 'antd';

const { Title, Text } = Typography;

interface VideoPreviewProps {
  videoRef: React.RefObject<HTMLVideoElement>;
  countdown: number | null;
  recordingStatus: 'idle' | 'recording' | 'paused' | 'completed';
}

const VideoPreview: React.FC<VideoPreviewProps> = ({ 
  videoRef,
  countdown,
  recordingStatus
}) => {
  const getStatusText = () => {
    switch (recordingStatus) {
      case 'recording':
        return '录制中';
      case 'paused':
        return '已暂停';
      case 'completed':
        return '录制完成';
      default:
        return '准备就绪';
    }
  };

  const getStatusColor = () => {
    switch (recordingStatus) {
      case 'recording':
        return '#ff4d4f';
      case 'paused':
        return '#faad14';
      case 'completed':
        return '#52c41a';
      default:
        return '#1890ff';
    }
  };

  return (
    <Card>
      <div style={{ position: 'relative', backgroundColor: '#000', borderRadius: 4, overflow: 'hidden' }}>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
        
        {/* 倒计时覆盖层 */}
        {countdown !== null && countdown > 0 && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            color: '#fff',
            fontSize: 48,
            fontWeight: 'bold'
          }}>
            {countdown}
          </div>
        )}
        
        {/* 状态指示器 */}
        <div style={{
          position: 'absolute',
          top: 16,
          left: 16,
          padding: '4px 8px',
          backgroundColor: getStatusColor(),
          color: '#fff',
          borderRadius: 4,
          fontSize: 12
        }}>
          {getStatusText()}
        </div>
        
        {/* 录制中红点 */}
        {recordingStatus === 'recording' && (
          <div style={{
            position: 'absolute',
            top: 16,
            right: 16,
            width: 12,
            height: 12,
            backgroundColor: '#ff4d4f',
            borderRadius: '50%',
            animation: 'blink 1s infinite'
          }} />
        )}
      </div>
      
      <div style={{ marginTop: 16, textAlign: 'center' }}>
        <Text type="secondary">
          {recordingStatus === 'idle' 
            ? '点击开始按钮进行录制' 
            : recordingStatus === 'recording'
            ? '正在录制您的面试过程'
            : recordingStatus === 'paused'
            ? '录制已暂停'
            : '面试录制已完成'}
        </Text>
      </div>
      
      <style>
        {`
        @keyframes blink {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }
        `}
      </style>
    </Card>
  );
};

export default VideoPreview;