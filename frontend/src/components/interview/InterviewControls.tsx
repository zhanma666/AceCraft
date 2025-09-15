import React from 'react';
import { Space, Button, Tooltip } from 'antd';
import { 
  VideoCameraOutlined, 
  StopOutlined, 
  PauseOutlined, 
  CaretRightOutlined,
  ReloadOutlined
} from '@ant-design/icons';

interface InterviewControlsProps {
  recordingStatus: 'idle' | 'recording' | 'paused' | 'completed';
  onControlClick: (action: string) => void;
}

const InterviewControls: React.FC<InterviewControlsProps> = ({ 
  recordingStatus,
  onControlClick
}) => {
  return (
    <div style={{ textAlign: 'center' }}>
      <Space size="large">
        {recordingStatus === 'idle' && (
          <Tooltip title="开始录制">
            <Button 
              type="primary" 
              icon={<VideoCameraOutlined />}
              onClick={() => onControlClick('start')}
              size="large"
            >
              开始面试
            </Button>
          </Tooltip>
        )}
        
        {recordingStatus === 'recording' && (
          <Tooltip title="暂停录制">
            <Button 
              icon={<PauseOutlined />}
              onClick={() => onControlClick('pause')}
              size="large"
            >
              暂停
            </Button>
          </Tooltip>
        )}
        
        {recordingStatus === 'paused' && (
          <Tooltip title="继续录制">
            <Button 
              type="primary"
              icon={<CaretRightOutlined />}
              onClick={() => onControlClick('resume')}
              size="large"
            >
              继续
            </Button>
          </Tooltip>
        )}
        
        {(recordingStatus === 'recording' || recordingStatus === 'paused') && (
          <Tooltip title="停止录制">
            <Button 
              danger
              icon={<StopOutlined />}
              onClick={() => onControlClick('stop')}
              size="large"
            >
              结束面试
            </Button>
          </Tooltip>
        )}
        
        {recordingStatus === 'completed' && (
          <Tooltip title="重新开始">
            <Button 
              icon={<ReloadOutlined />}
              onClick={() => onControlClick('start')}
              size="large"
            >
              重新开始
            </Button>
          </Tooltip>
        )}
      </Space>
    </div>
  );
};

export default InterviewControls;